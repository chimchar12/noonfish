// Groups the per-station tide files into tide/t*.json, 12 stations each, and records the group in socal.json
// Run after raw2/tides3.js and raw2/socal.js
const fs=require('fs'),path=require('path'),site=path.join(__dirname,'..'),src=path.join(__dirname,'tides-by-station');
const sc=JSON.parse(fs.readFileSync(site+'/socal.json')),so=t=>t[2]=='CA'&&t[3]<34.6?0:1;
sc.tides.sort((a,b)=>so(a)-so(b)||(a[4]<-114?0:1)-(b[4]<-114?0:1)||a[4]-b[4]);
fs.mkdirSync(site+'/tide',{recursive:true});
for(let i=0;i<sc.tides.length;i+=12){const o={};sc.tides.slice(i,i+12).forEach(t=>{o[t[0]]=JSON.parse(fs.readFileSync(`${src}/${t[0]}.json`));t[5]=i/12});fs.writeFileSync(`${site}/tide/t${i/12}.json`,JSON.stringify(o))}
fs.writeFileSync(site+'/socal.json',JSON.stringify(sc));
