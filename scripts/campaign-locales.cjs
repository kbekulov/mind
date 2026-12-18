const fs=require('fs'),assert=require('assert/strict'),window={};
require('vm').runInNewContext(fs.readFileSync('data/campaigns.js','utf8'),{window});
const {words,actors,rows,places}=window.Campaigns;
const source=new Set(require('../locales/source.json'));
const nav=words.nav.split('|');
const corpus=[...Object.values(words),...actors,...rows.map(r=>r[4]),nav.map(x=>x.toLowerCase().replaceAll(' ','-')).join('|'),nav.map(x=>x+' — Mind castle').join('|')];
for(const r of rows){assert(actors[r[2]]&&r[5].startsWith('https://'));for(const p of r[3].split('/'))assert(places[p],p)}
for(const [i,l] of ['en','fr','ja','ru'].entries()){
 const path='locales/'+l+'.json',dict=JSON.parse(fs.readFileSync(path));
 for(const unit of corpus){
  const values=unit.split('|');assert(values.length===4&&values.every(x=>x.trim()));
  const key=values[0];if(!source.has(key)||!dict[key]||nav.includes(key)||key.startsWith('campaign-atlas'))dict[key]=values[i];
  source.add(key);
 }
 fs.writeFileSync(path,JSON.stringify(dict,null,2)+'\n');
}
fs.writeFileSync('locales/source.json',JSON.stringify([...source].sort(),null,2)+'\n');
