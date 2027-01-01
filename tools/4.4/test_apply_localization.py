import importlib.util,tempfile,unittest,zipfile
from pathlib import Path
spec=importlib.util.spec_from_file_location('apply',Path(__file__).with_name('apply_localization.py'))
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class TestPrivateApply(unittest.TestCase):
    def test_zip_preserves_unchanged_members(self):
        with tempfile.TemporaryDirectory() as t:
            a=Path(t)/'a.zip'; b=Path(t)/'b.zip'
            with zipfile.ZipFile(a,'w') as z:z.writestr('a.txt',b'A');z.writestr('b.txt',b'B');z.writestr('remove',b'X')
            m.zipcopy(a,b,{'b.txt':b'new','c.txt':b'C'},('remove',))
            with zipfile.ZipFile(b) as z:self.assertEqual({x:z.read(x) for x in z.namelist()},{'a.txt':b'A','b.txt':b'new','c.txt':b'C'})
    def test_reject_traversal(self):
        with tempfile.TemporaryDirectory() as t:
            p=Path(t)/'z.zip'
            with zipfile.ZipFile(p,'w') as z:z.writestr('../bad',b'X')
            with zipfile.ZipFile(p) as z:
                with self.assertRaises(ValueError):m.index(z)
    def test_validate_input_hash(self):
        with tempfile.TemporaryDirectory() as t:
            p=Path(t)/'z';p.write_bytes(b'input')
            m.check_input(p,m.sha(p))
            with self.assertRaises(ValueError):m.check_input(p,'0'*64)
    def test_reject_overwrite(self):
        with tempfile.TemporaryDirectory() as t:
            a=Path(t)/'a.zip';b=Path(t)/'b.zip'
            with zipfile.ZipFile(a,'w') as z:z.writestr('a',b'A')
            b.write_bytes(b'original')
            with self.assertRaises(FileExistsError):m.zipcopy(a,b,{})
            self.assertEqual(b.read_bytes(),b'original')
if __name__=='__main__':unittest.main()
