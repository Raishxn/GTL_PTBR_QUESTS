"""Assemble a private GTLE 4.4 client MRPACK from the user's exact original ZIP/JARs.
No binaries, original pack, network requests, or code execution are included here."""
from __future__ import annotations
import argparse,copy,hashlib,io,json,os,shutil,tempfile,zipfile
from pathlib import Path,PurePosixPath
HERE=Path(__file__).resolve().parent
REPO=HERE.parent.parent
ADDONS={'gtlel':'GTL-EL-0.2.13.jar','hk3':'hk3gtl-1.4.17-fix1.jar'}
def sha(p):
    with Path(p).open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
def check_input(p,expected):
    actual=sha(p)
    if actual!=expected:raise ValueError(f'Unexpected source SHA-256 for {Path(p).name}: {actual}; expected {expected}')
def index(z):
    result={}
    for i in z.infolist():
        n=i.filename;q=PurePosixPath(n)
        if q.is_absolute() or '..' in q.parts or '\\' in n or not q.parts:raise ValueError(f'Unsafe ZIP path: {n}')
        if n in result:raise ValueError(f'Duplicate ZIP path: {n}')
        mode=(i.external_attr>>16)&0o170000
        if mode==0o120000:raise ValueError(f'Symbolic link in ZIP: {n}')
        result[n]=i
    return result
def zipcopy(source,dest,replacements,removed=()):
    """Rewrite with unique entries; original file bytes verified by ZIP CRC.
    The new ZIP uses stored entries to avoid expensive recompression."""
    with zipfile.ZipFile(source) as a,zipfile.ZipFile(dest,'x',compression=zipfile.ZIP_STORED,allowZip64=True) as b:
        old=index(a);removed=set(removed)
        if not removed<=old.keys():raise ValueError('Requested remove path absent')
        for n,i in old.items():
            if n in replacements or n in removed:continue
            j=copy.copy(i);j.compress_type=zipfile.ZIP_STORED
            if i.is_dir():b.writestr(j,b'')
            else:
                with a.open(i) as f,b.open(j,'w',force_zip64=i.file_size>=2**31) as w:shutil.copyfileobj(f,w,1024*1024)
        for n,v in sorted(replacements.items()):
            if isinstance(v,bytes):b.writestr(n,v)
            else:b.write(v,n)
    with zipfile.ZipFile(dest) as b:
        idx=index(b)
        assert idx.keys()==((old.keys()-removed)|replacements.keys())
        assert all((old[n].CRC,old[n].file_size)==(idx[n].CRC,idx[n].file_size) for n in old.keys()-removed-replacements.keys())
        if b.testzip() is not None:raise ValueError('Output ZIP CRC mismatch')
def resourcepack(locale,work):
    root=HERE/'resourcepack-src'/locale
    dst=work/f'GTLE-4.4-{locale}-Localization.zip'
    with zipfile.ZipFile(dst,'x',zipfile.ZIP_DEFLATED,compresslevel=3) as z:
        for f in sorted(root.rglob('*')):
            if f.is_file():z.write(f,f.relative_to(root).as_posix())
    return dst
def assemble(pack,inputs,locale,out,verify_only=False):
    inv=json.loads((HERE/'source-inventory.json').read_text())
    check_input(pack,inv['source_sha256'])
    for typ,filename in ADDONS.items():check_input(inputs[typ],inv['addons'][filename]['sha256'])
    with zipfile.ZipFile(pack) as z:
        names=index(z);m=json.loads(z.read('modrinth.index.json'));assert m['dependencies']=={'minecraft':'1.20.1','forge':'47.4.16'} and m['versionId']=='4.4'
        opts=z.read('overrides/options.txt').decode().splitlines()
        assert not any(n.startswith('overrides/mods/') and Path(n).name in ADDONS.values() for n in names)
    if verify_only:return {'source_hashes':'PASS','minecraft':'1.20.1','forge':'47.4.16','locale':locale,'manifest_entries':len(m['files'])}
    out=Path(out).absolute()
    if out.exists() or not out.parent.is_dir():raise ValueError('Output must be a new file in an existing directory')
    with tempfile.TemporaryDirectory(prefix='gtle44-local-',dir=out.parent) as tmp:
        work=Path(tmp);repl={}
        for typ,n in ADDONS.items():
            j=inputs[typ]
            if locale!='zh_cn':
                root=HERE/'addon-quest-templates'/locale/typ
                files={f.relative_to(root).as_posix():f for f in root.rglob('*.snbt')}
                with zipfile.ZipFile(j) as z:
                    names=index(z)
                    if not files or not files.keys()<=names.keys():raise ValueError(f'Addon templates do not match exact input: {n}')
                    if any(x.upper().endswith(('.SF','.RSA','.DSA','.EC')) and x.startswith('META-INF/') for x in names):raise ValueError('Signed JAR cannot be modified')
                dest=work/n;zipcopy(j,dest,files);j=dest
            repl['overrides/mods/'+n]=j
        if locale!='zh_cn':
            root=(REPO if locale=='pt_br' else REPO/'en_us')/'GregTech-Leisure-Enhanced-4.4/config/ftbquests/quests'
            for f in root.rglob('*.snbt'):
                repl['overrides/config/ftbquests/quests/'+f.relative_to(root).as_posix()]=f
            rp=resourcepack(locale,work);repl['overrides/resourcepacks/'+rp.name]=rp
        for i,line in enumerate(opts):
            if line.startswith('lang:'):opts[i]='lang:'+locale
            if line.startswith('resourcePacks:') and locale!='zh_cn':
                vals=json.loads(line.split(':',1)[1]);vals.append('file/'+rp.name)
                opts[i]='resourcePacks:'+json.dumps(vals,ensure_ascii=False,separators=(',',':'))
        repl['overrides/options.txt']=('\n'.join(opts)+'\n').encode()
        m['name']+=' ['+locale+' PRIVATE RC1]';m['versionId']='4.4-'+locale+'-PRIVATE-RC1'
        repl['modrinth.index.json']=json.dumps(m,ensure_ascii=False,indent=2).encode()
        repl['overrides/gtl-release.json']=json.dumps({'pack_version':'4.4','language':locale,'status':'private candidate; static QA only','addons':list(ADDONS.values()),'private_only':True},ensure_ascii=False,indent=2).encode()
        dst=work/'output.mrpack'
        zipcopy(pack,dst,repl,('overrides/config/GTL-Enhancedcore/changelog_seen.txt',))
        with zipfile.ZipFile(dst) as z:
            mm=json.loads(z.read('modrinth.index.json'));assert mm['files']==m['files'] and mm['dependencies']==m['dependencies']
        # Atomic no-replace delivery, source inputs left untouched.
        os.link(dst,out)  # Same filesystem: output appears only after all checks pass; never overwrites.
        return {'output':out.name,'sha256':sha(out),'bytes':out.stat().st_size,'locale':locale,'static_crc':'PASS'}
def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--pack',required=True,type=Path)
    p.add_argument('--gtlel',required=True,type=Path)
    p.add_argument('--hk3gtl',required=True,type=Path)
    p.add_argument('--locale',choices=('pt_br','en_us','zh_cn'),required=True)
    p.add_argument('--output',type=Path)
    p.add_argument('--verify-inputs',action='store_true')
    a=p.parse_args()
    if not a.verify_inputs and (a.output is None or a.output.suffix!='.mrpack'):p.error('--output must name a new .mrpack')
    print(json.dumps(assemble(a.pack,{'gtlel':a.gtlel,'hk3':a.hk3gtl},a.locale,a.output,a.verify_inputs),ensure_ascii=False))
if __name__=='__main__':main()
