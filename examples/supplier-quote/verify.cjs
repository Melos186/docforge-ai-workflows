// Execute only from a trusted checkout. This runs the workflow's own JavaScript.
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const read = f=>JSON.parse(fs.readFileSync(path.resolve(__dirname,f),'utf8'));
const flow=read('../../n8n-workflows/04_check_supplier_quote_totals.json');
const data=read('extracted-tables.json');
const code=flow.nodes.filter(n=>n.type==='n8n-nodes-base.code').map(n=>n.parameters.jsCode);
assert.equal(code.length,3);
assert.deepEqual(JSON.parse(flow.nodes.find(n=>n.type==='n8n-nodes-base.set').parameters.jsonOutput),data);
function check(quotes) {
  let items=[{json:{quotes:structuredClone(quotes)}}];
  for(const snippet of code) {
    items=vm.runInNewContext('(function(){\n'+snippet+'\n})()',{$input:{all:()=>items}},{timeout:2000});
  }
  return structuredClone(items.map(row=>row.json));
}
const sample=()=>structuredClone(data.quotes[0]);
const all=check(data.quotes);
const flagged=rows=>rows.filter(r=>r.Check==='Review');
const sum=col=>all.reduce((tot,row)=>tot+Math.round(100*row[col]),0);
assert.equal(all.length,16);
assert.equal(sum('Quoted USD'),383345);
assert.equal(sum('Calculated USD'),382445);
assert.equal(sum('Difference USD'),900);
assert.equal(flagged(all).length,1);
assert.deepEqual(flagged(all).map(r=>[r.Page,r.Line,r.SKU,r.Qty,r['Unit USD'],r['Difference USD']]),[[2,13,'00704',12,18.5,9]]);
assert.deepEqual(all,check(data.quotes));
const fixed=sample();
fixed.source='quote-B.pdf';
fixed.document.tables[1].matrix[5][5]='222.00';
fixed.expectedTotal='3,824.45';
assert.equal(flagged(check([fixed])).length,0);
const batch=check([sample(),fixed]);
assert.equal(batch.length,32);
assert.equal(flagged(batch).length,1);
assert.equal(batch[28].SKU,'00704');
assert.equal(batch[28].Source,'quote-B.pdf');
const shuffled=sample();
shuffled.document.tables.reverse();
assert.deepEqual(check([shuffled]),all);
const negative=sample();
negative.document.tables[1].matrix[5][5]='221.99';
negative.expectedTotal='3824.44';
assert.equal(flagged(check([negative]))[0]['Difference USD'],-0.01);
const small=sample();
small.document.tables[0].matrix[1][4]='0.00';
assert.equal(check([small])[0]['Calculated USD'],0);
const errors=[
  [q=>q.source=['demo.pdf'],/filename/],
  [q=>q.document.tables[0]=null,/page numbers/],
  [q=>q.document.tables[0].matrix[1][0]=[1],/skipped/],
  [q=>q.document.tables[0].matrix[1][3]=[2],/quantity/],
  [q=>q.expectedTotal=['3833.45'],/amount/],
  [q=>q.document.status='failed',/successful PDF/],
  [q=>q.document.isScannedSuspected=true,/text layer/],
  [q=>q.document.tables.pop(),/one extracted table/],
  [q=>q.document.tables[1].page=1,/missing or repeated/],
  [q=>q.document.extractedPageCount=1,/Page count/],
  [q=>q.document.tables[1].matrix.shift(),/headings/],
  [q=>q.document.tables[1].matrix[1][0]='8',/skipped/],
  [q=>q.document.tables[1].matrix.pop(),/Line count/],
  [q=>q.document.tables[1].matrix[1][1]=512,/SKU/],
  [q=>q.document.tables[1].matrix[1][2]='=1+1',/description/],
  [q=>q.document.tables[1].matrix[1][3]='0',/quantity/],
  [q=>q.document.tables[1].matrix[1][4]='',/unit price/],
  [q=>q.document.tables[1].matrix[1][4]='4.999',/unit price/],
  [q=>q.document.tables[1].matrix[1][4]='3,25',/unit price/],
  [q=>q.expectedTotal='0',/control subtotal/],
  [q=>q.source='../demo.pdf',/filename/]
];
for (const [change,pattern] of errors) {
  const item=sample();change(item);
  assert.throws(()=>check([item]),pattern);
}
assert.throws(()=>check([sample(),sample()]),/Duplicate source/);
assert.equal(check([{...sample(),source:'供应商 甲.pdf'}])[0].Source,'供应商 甲.pdf');
const incomplete=sample();
incomplete.source='incomplete.pdf';incomplete.expectedLines=17;
assert.throws(()=>check([fixed,incomplete]),/Line count/);
assert.throws(()=>check([]),/at least one quote/);
for (const missing of [null,undefined,{},'']) assert.throws(()=>check(missing),/at least one quote/);
for (const invalid of [null,[],'text',0]) assert.throws(()=>check([sample(),invalid]),/Quote 2 must be an object/);
console.log('Passed. 16 rows, 1 discrepancy, USD +9.00. Corrected, multi-file, repeat and invalid inputs checked.');
