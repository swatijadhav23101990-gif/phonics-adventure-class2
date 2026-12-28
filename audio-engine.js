/* Plays bundled speech (Web Audio) with a native speech-synthesis fallback.
   Audio is local to the site: no microphone, account or third-party API. */
const PhonicsAudio = (() => {
 let ctx, source, serial=0, currentUtterance, settle=null, cache=new Map();
 const normalise=text=>String(text).trim().toLowerCase();
 const getContext=()=>{const C=window.AudioContext||window.webkitAudioContext;if(!C)throw Error('Web Audio unavailable');return ctx ||= new C()};
 function stop(){
  ++serial;
  if(settle){settle(false);settle=null}
  if(source){try{source.onended=null;source.stop()}catch{}source=null}
  if(currentUtterance){currentUtterance=null;try{window.speechSynthesis?.cancel()}catch{}}
 }
 async function clipBuffer(file,context){
  if(cache.has(file)){const v=cache.get(file);cache.delete(file);cache.set(file,v);return v;}
  const p=fetch('./audio/'+file+'?v=3').then(r=>{if(!r.ok)throw Error('Audio file unavailable');return r.arrayBuffer()}).then(b=>context.decodeAudioData(b));
  cache.set(file,p);
  p.catch(()=>cache.delete(file));
  // Keep the most recent bundles only, especially on a phone.
  while(cache.size>5)cache.delete(cache.keys().next().value);
  return p;
 }
 function native(text,rate,token){
  return new Promise((resolve,reject)=>{
   if(token!==serial){resolve(false);return}
   if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){reject(Error('Device voice unavailable'));return}
   try{
    const u=new SpeechSynthesisUtterance(text);
    const voices=speechSynthesis.getVoices();
    const selected=voices.find(v=>v.lang==='en-IN')||voices.find(v=>v.lang==='en-GB')||voices.find(v=>/^en/i.test(v.lang));
    if(voices.length&&!selected){reject(Error('No English voice'));return}
    if(selected)u.voice=selected;
    settle=resolve;u.lang=selected?.lang||'en-GB';u.rate=rate;currentUtterance=u;
    u.onend=()=>{if(currentUtterance===u)currentUtterance=null;settle=null;resolve(token===serial)};
    u.onerror=()=>{if(currentUtterance===u)currentUtterance=null;settle=null;token===serial?reject(Error('Device speech failed')):resolve(false)};
    speechSynthesis.speak(u);
   }catch(e){reject(e)}
  });
 }
 async function play(text,rate=.85,preferNative=false){
  stop();const token=serial,key=normalise(text);rate=Math.max(.65,Math.min(1.15,Number(rate)||.85));
  const clip=typeof AUDIO_INDEX!=='undefined'&&Object.hasOwn(AUDIO_INDEX,key)?AUDIO_INDEX[key]:null;
  // Resume synchronously from the click event before doing asynchronous fetching.
  let context=null,resume=null;
  if(clip)try{context=getContext();resume=context.resume();resume.catch(()=>{})}catch{}
  async function bundled(){
   if(!clip||!context)throw Error('Bundled clip unavailable');
   await resume;const buf=await clipBuffer(clip[0],context);
   if(token!==serial)return false;
   return new Promise((resolve,reject)=>{
    try{const node=context.createBufferSource();source=node;settle=resolve;node.buffer=buf;node.playbackRate.value=rate;node.connect(context.destination);
     node.onended=()=>{if(source===node)source=null;settle=null;resolve(token===serial)};
     node.start(0,clip[1],Math.min(clip[2],buf.duration-clip[1]));
    }catch(e){reject(e)}
   });
  }
  if(preferNative){try{return await native(text,rate,token)}catch{if(token!==serial)return false;return bundled()}}
  try{return await bundled()}catch{if(token!==serial)return false;return native(text,rate,token)}
 }
 return {play,stop,normalise,hasClip:text=>typeof AUDIO_INDEX!=='undefined'&&Object.hasOwn(AUDIO_INDEX,normalise(text))};
})();
