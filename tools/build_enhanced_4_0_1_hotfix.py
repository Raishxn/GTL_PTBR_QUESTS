"""Rebuild all five verified release archives. Never overwrites originals."""
import argparse,hashlib,zipfile,json,pathlib,stat
HERE=pathlib.Path(__file__).resolve().parent
OLD='configuration-forge-3.1.1-1.20.1.jar';NEW='configuration-forge-1.20.1-2.2.1.jar'
SOURCES={
'publicado-pt_br.mrpack':('709c6207d1f42cdeee100ed59eae960ef3fec56d591e9ed56edc2fac6da1dcc6','pt_br',False),
'publicado-en_us.mrpack':('c3b7ed00d773977627d3a7dbf0811aae1b2b32f3be0cb949ff082ed52b66d56b','en_us',False),
'publicado-zh_cn.mrpack':('14e1069252b779835408b6141b0cc86ef3995d7e766d3809e1d233ce40979eea','zh_cn',False),
'publicado-server-pt_br.zip':('1b9565259586735d459221ab1cc5f4fe5aed6e68f88fb1d2480698c9dcc9dbeb','pt_br',True),
'publicado-server-en_us.zip':('ee961084e2d68ce72cf504d6552d89f3e20015b62d354e67d1f591399b8da4fb','en_us',True)}
def sha(p):
 with p.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
def jbytes(j):return (json.dumps(j,ensure_ascii=False,indent=2)+'\n').encode()
def metadata(old,server,lang,tested):
 j=json.loads(old)
 j['pack_version']='GregTech-Leisure-Enhanced-4.0.1'
 j['updated_mods']=[NEW if x==OLD else x for x in j['updated_mods']]
 j['game_launch_tested']=bool(server and lang=='pt_br' and tested)
 j['hotfix']={'status':'candidate','base_release':'gtl-enhanced-4.0','configuration':'2.2.1','reason':'HK3GTL requires incompatible 2.x callback and methods absent in 3.x','configuration_source':'https://www.curseforge.com/minecraft/mc-mods/configuration/files/4710266','configuration_sha256':'689b9f7a06928ac6a8da2b6976acf8ad3a52487eb55869101daa3dd8ee6fada8','tested_scope':'dedicated PT-BR only' if server and lang=='pt_br' and tested else 'archive and static parity; no direct game boot for this variant'}
 return jbytes(j)
def build(src,dest,lang,server,tested,jar):
 assert not dest.exists()
 with zipfile.ZipFile(src) as a:
  assert a.testzip() is None
  assert len(a.namelist())==len(set(a.namelist()))
  for e in a.infolist():
   q=pathlib.PurePosixPath(e.filename);assert not q.is_absolute() and '..' not in q.parts and not stat.S_ISLNK(e.external_attr>>16)
  old=[p for p in a.namelist() if pathlib.PurePosixPath(p).name==OLD];assert len(old)==1
  old=old[0];new=str(pathlib.PurePosixPath(old).with_name(NEW))
  assert hashlib.sha256(a.read(old)).hexdigest()=='319317ef16f9d2110217eea9be36b44630c7735b52a4b264aa7f076f1a8fb39b'
  meta='gtl-release.json' if server else 'overrides/gtl-release.json'
  changes={meta:metadata(a.read(meta),server,lang,tested)}
  if not server:
   j=json.loads(a.read('modrinth.index.json'));j['versionId']=f'4.0.1-{lang}';j['name']=j['name'].replace('Enhanced 4.0 +','Enhanced 4.0.1 +',1)
   changes['modrinth.index.json']=jbytes(j)
  with zipfile.ZipFile(dest,'x') as b:
   for e in a.infolist():
    if e.filename==old:
     i=zipfile.ZipInfo(new,e.date_time);i.compress_type=e.compress_type;i.external_attr=e.external_attr;b.writestr(i,jar)
    else:b.writestr(e,changes.get(e.filename,a.read(e)))
 with zipfile.ZipFile(src) as a,zipfile.ZipFile(dest) as b:
  assert b.testzip() is None
  assert set(b.namelist())==set(a.namelist())-{old}|{new}
  unchanged=[n for n in a.namelist() if n!=old and n not in changes]
  assert all(a.read(n)==b.read(n) for n in unchanged)
  assert b.read(new)==jar
  if not server:
   ca=json.loads(a.read('modrinth.index.json'));cb=json.loads(b.read('modrinth.index.json'))
   assert ca['files']==cb['files'] and ca['dependencies']==cb['dependencies']
 assert sha(src)==SOURCES[src.name][0]
 return {'source':src.name,'source_sha256':sha(src),'file':dest.name,'sha256':sha(dest),'bytes':dest.stat().st_size,'untouched_entries':len(unchanged),'replaced_jar':new,'metadata_updated':sorted(changes),'game_launch_tested':bool(server and lang=='pt_br' and tested),'archive_integrity':'passed'}
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--source-dir',type=pathlib.Path,default=HERE);p.add_argument('--out',type=pathlib.Path,default=HERE/'release-4.0.1-candidate');p.add_argument('--jar',type=pathlib.Path,default=HERE/'configuration-2.2.1.jar');p.add_argument('--server-ptbr-validated',action='store_true',help='Only set after verifying clean server startup, save, reopen, and normal world.');a=p.parse_args()
 jar=a.jar.read_bytes();assert hashlib.sha256(jar).hexdigest()=='689b9f7a06928ac6a8da2b6976acf8ad3a52487eb55869101daa3dd8ee6fada8'
 a.out.mkdir(exist_ok=False,parents=True);records=[]
 for name,(h,lang,server) in SOURCES.items():
  src=a.source_dir/name;assert sha(src)==h
  nm='GregTech-Leisure-Enhanced-4.0.1-'+('Server-' if server else '')+lang+('.zip' if server else '.mrpack')
  rec=build(src,a.out/nm,lang,server,a.server_ptbr_validated,jar);records.append(rec);print(rec,flush=True)
 (a.out/'validation.json').write_bytes(jbytes({'version':'GregTech-Leisure-Enhanced-4.0.1','status':'candidate','base_tag':'gtl-enhanced-4.0','minecraft':'1.20.1','forge':'47.4.16','changed_mods':{NEW:'689b9f7a06928ac6a8da2b6976acf8ad3a52487eb55869101daa3dd8ee6fada8'},'variants':records}))
 (a.out/'SHA256SUMS.txt').write_text(''.join(f"{x['sha256']}  {x['file']}\n" for x in records))
