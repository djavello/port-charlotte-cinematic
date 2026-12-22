"""Restaura una selección de paquetes sin sobrescribir el trabajo local."""
from pathlib import Path
import argparse, hashlib, subprocess, zipfile, shutil, os
root=Path(__file__).resolve().parent.parent
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('grupo',choices=['montaje','pruebas','originales','audio','todo'])
p.add_argument('--local',type=Path,help='Carpeta con PAQUETES.txt y ZIP ya descargados')
p.add_argument('--repo',default='djavello/port-charlotte-cinematic-media')
a=p.parse_args()
cache=a.local or root/'.paquetes'
cache.mkdir(exist_ok=True)
def get(name):
 dest=cache/name
 if not dest.exists() and not a.local:
  subprocess.run(['gh','release','download','v1.0.0','-R',a.repo,'--pattern',name,'--dir',str(cache)],check=True)
 return dest
def digest(file):
 with file.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
count=0
for line in get('PAQUETES.txt').read_text(encoding='utf-8-sig').splitlines():
 checksum,name=line.split()
 if Path(name).name!=name or not name.endswith('.zip'):raise ValueError(name)
 if a.grupo!='todo' and not name.startswith(a.grupo+'-'):continue
 archive=get(name)
 if digest(archive)!=checksum:raise ValueError('SHA-256 incorrecto en '+name)
 with zipfile.ZipFile(archive) as z:
  for info in z.infolist():
   if not (info.filename.startswith(('public/','photos/','Audio_v2/')) or info.filename in ('Cinematic_Pilot_V1.mp4','Cinematic_Pilot_V2.mp4','Comparison.mp4','TourDraft.mp4')) or '..' in info.filename or '\\' in info.filename or ':' in info.filename:raise ValueError(info.filename)
   dest=(root/info.filename).resolve()
   if not dest.is_relative_to(root) or '.git' in dest.parts or dest.suffix.lower() not in {'.mp4','.jpg','.png','.mp3','.wav','.json','.webp'}:raise ValueError(info.filename)
   if dest.exists():
    with z.open(info) as f:
     if hashlib.file_digest(f,'sha256').hexdigest()!=digest(dest):raise FileExistsError(str(dest))
    continue
   dest.parent.mkdir(parents=True,exist_ok=True)
   with z.open(info) as f,dest.open('xb') as o:shutil.copyfileobj(f,o)
  print(name,'verificado')
  count+=1
if not count:raise SystemExit('No se encontraron paquetes')
for path in ['temp']:(root/path).mkdir(parents=True,exist_ok=True)

