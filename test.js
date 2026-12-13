const {parse,verdict}=require('./parse.js');const assert=require('assert');
const healthy=`ID# ATTRIBUTE_NAME          FLAG     VALUE WORST THRESH TYPE      UPDATED  WHEN_FAILED RAW_VALUE
  1 Raw_Read_Error_Rate     0x000f   100   100   016    Pre-fail  Always       -       0
  5 Reallocated_Sector_Ct   0x0033   100   100   010    Pre-fail  Always       -       0
187 Reported_Uncorrect      0x0032   100   100   000    Old_age   Always       -       0
188 Command_Timeout         0x0032   100   100   000    Old_age   Always       -       0
197 Current_Pending_Sector  0x0032   100   100   000    Old_age   Always       -       0
198 Offline_Uncorrectable   0x0030   100   100   000    Old_age   Offline      -       0`;
let v=verdict(parse(healthy));assert.equal(v.rows,6);assert.equal(v.hits.length,0);assert.equal(v.missing.length,0);
const bad=healthy.replace(/(197 Current_Pending_Sector.*-\s+)0/,'$18').replace(/(  5 Reallocated_Sector_Ct.*-\s+)0/,'$1120 (0 0)');
v=verdict(parse(bad));assert.deepEqual(v.hits.map(h=>h.id).sort(),[197,5].sort());assert.equal(v.hits.find(h=>h.id===5).raw,120);assert.equal(v.hits.find(h=>h.id===197).raw,8);
const thr=healthy.replace(/(  1 Raw_Read_Error_Rate\s+0x000f\s+)100   100/,'$1015   015');
v=verdict(parse(thr));assert.equal(v.hits.length,1);assert.equal(v.hits[0].id,1);
assert.equal(verdict(parse('garbage')).rows,0);
console.log('OK 4 cas');
