const fs=require('fs');
const pages={
 'projects/olist-etl.html':'OLIST ETL Pipeline',
 'projects/hospital.html':'Hospital Performance Analysis',
 'projects/mt5-ea.html':'MA Emperor MT5 EA',
 'projects/solana-launcher.html':'Pump.fun / Solana Launcher'
};
for(const f in pages){
  const title=pages[f];
  const html='<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/><title>'+title+' - Case Study</title></head><body style="font-family:Inter,sans-serif;max-width:760px;margin:40px auto;padding:0 24px;line-height:1.7"><p><a href="../index.html">Back to portfolio</a></p><h1>'+title+'</h1><p>Case study in progress. This page will document the problem, approach, architecture, results and lessons learned.</p></body></html>';
  fs.writeFileSync(f,html);
}
console.log('done');
