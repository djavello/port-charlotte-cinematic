const assert = require('node:assert/strict');
const fs = require('node:fs');
const cfg = require('../property.json');
const shots = require('../edit60.json');
const catalog = require('../catalog.json');
const plan = require('../plan.json');
assert.equal(new Set(catalog.map(c=>c.id)).size,50);
assert.equal(new Set(cfg.photos.files).size,28);
assert.equal(plan.mix,cfg.mix);
assert.equal(new URL(cfg.url).pathname.split('/').at(-2),'2074413911_zpid');
let frame = 0;
const files = new Set([cfg.mix,'public/Becy-and-Nathalia-Mato.jpg','public/mato-realty-logo4.webp']);
for (const s of shots) {
  assert.equal(s.start,frame);
  assert(Number.isInteger(s.end) && s.end>s.start && s.ratio>0);
  frame = s.end;
  for(const id of [s.photo,s.wide]){
    assert(cfg.photos.files.includes(id) && catalog.some(c=>c.id===id));
    files.add('public/'+id+'.webp');
  }
  for(const k of [0,1]) files.add('public/tour'+s.photo+'-'+k+'.png');
}
assert.equal(frame,1800);
assert.equal(frame,cfg.duration*plan.fps);
if(process.argv.includes('--medios')) for(const f of files) assert(fs.existsSync(f) && fs.statSync(f).size>0,f);
console.log(cfg.address,shots.length,'planos',frame,'fotogramas');
