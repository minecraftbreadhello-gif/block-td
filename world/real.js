/* The 151 smaller recorded sounds. Needs pack.json and the three mp3 files beside it. Tested in the version of 27 December. */
const PLAY={};
/* loads one mp3, finds the marker click (decoders add different delays) and cuts the parts out */
async function cutPack(item,bytes){const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,c=(()=>{try{return new O(1,8,item.sr)}catch(e){return new O(1,8,44100)}})(),b=await new Promise((y,n)=>{const p=c.decodeAudioData(bytes,y,n);p&&p.then&&p.then(y,n)}),a=b.getChannelData(0),sr=b.sampleRate;let m=0,at=0;for(let i=0;i<.16*sr;i++){const v=Math.abs(a[i]);if(v>m){m=v;at=i}}const off=at/sr-item.mark;
 return item.t.map(t=>({...t,sr,a:a.slice(Math.max(0,Math.round((t.s+off)*sr)),Math.round((t.s+t.d+off)*sr))}))}
/* get(name) gives the bytes of one mp3. put(tuple) is the function that already receives finished sounds from the worker.
   clear(kind, name) empties the list of a drum or effect before its first recording arrives ("dr", "fx" or "loop").
   only = list of groups to load now. Each instrument changes over in one step, when all of its parts are there. */
async function loadReal(meta,get,sound,put,clear,only){for(const item of meta.items){const n=item.f;if(only&&!only.includes(n))continue;const parts=await cutPack(item,await get(n)),fresh={};
 for(const t of parts){const[k,name,i]=t.k;if(k!=='in'&&!fresh[name]){fresh[name]=1;clear(k,name)}put([k,name,i,t.sr,t.a,{ls:t.ls,le:t.le,at:t.at}])}
 if(meta.ins[n]){Object.assign(sound.INS[n],{at:.001},PLAY[n],{r:meta.ins[n].r,v:meta.ins[n].v});put(['ok',n])}await new Promise(r=>setTimeout(r))}}
