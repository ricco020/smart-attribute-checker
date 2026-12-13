// Parse la sortie de `smartctl -A` (ATA). Les 5 attributs suivis par Backblaze pour la prediction de panne.
const WATCH = {5:'Reallocated Sectors Count',187:'Reported Uncorrectable Errors',188:'Command Timeout',197:'Current Pending Sector Count',198:'Uncorrectable Sector Count'};
function parse(text){
  const rows=[];
  for(const line of String(text).split(/\r?\n/)){
    const m=line.match(/^\s*(\d{1,3})\s+([A-Za-z0-9_\-]+)\s+(0x[0-9a-fA-F]+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\S+)\s+(\S+)\s+(\S+)\s+(.+?)\s*$/);
    if(!m) continue;
    const rawStr=m[10]; const rawNum=parseInt(rawStr.match(/^\d+/)?.[0]??'NaN',10);
    rows.push({id:+m[1],name:m[2],value:+m[4],worst:+m[5],thresh:+m[6],raw:rawStr,rawNum});
  }
  return rows;
}
function verdict(rows){
  const hits=[];const seen=new Set(rows.map(r=>r.id));
  for(const r of rows){
    if(WATCH[r.id] && Number.isFinite(r.rawNum) && r.rawNum>0) hits.push({id:r.id,label:WATCH[r.id],raw:r.rawNum});
    if(r.thresh>0 && r.value<=r.thresh) hits.push({id:r.id,label:r.name+' (valeur normalisee <= seuil)',raw:r.value});
  }
  const missing=Object.keys(WATCH).filter(k=>!seen.has(+k)).map(Number);
  return {hits,missing,rows:rows.length};
}
if(typeof module!=='undefined') module.exports={parse,verdict,WATCH};
