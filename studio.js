/* Sound Studio: guided repeat-after-me practice, grouped by spelling pattern. */
let studioLevel=1,studioGroup='',studioIndex=0,studioHidden=false,studioOrder=null,studioOrderKey='';
let studioStatus='Tap a speaker to listen.';
function studioWords(){
 const l=levelData(studioLevel);
 const key=studioLevel+':'+studioGroup;
 if(studioOrderKey!==key){studioOrder=null;studioOrderKey=key}
 const words=l.words.filter(w=>!studioGroup||(w.group||w.focus)===studioGroup);
 return studioOrder||words;
}
function studioGroupList(){return unique(levelData(studioLevel).words.map(w=>w.group||w.focus))}
function studioSetStatus(text){studioStatus=text;const p=$('#studioStatus');if(p)p.textContent=text}
function studioCount(){return Object.keys(state.listenedWords||{}).length}
function markListened(w){state.listenedWords ||= {};state.listenedWords[w.word]=true;save();const el=$('#studioCount');if(el)el.textContent=studioCount().toLocaleString()}
function highlightWord(w){const at=w.word.indexOf(w.focus);if(at<0)return esc(w.word);return esc(w.word.slice(0,at))+'<span class="studio-highlight">'+esc(w.focus)+'</span>'+esc(w.word.slice(at+w.focus.length))}
function renderStudio(){
 const l=levelData(studioLevel),words=studioWords();studioIndex=Math.max(0,Math.min(studioIndex,words.length-1));const w=words[studioIndex];
 const groups=studioGroupList();
 view.innerHTML='<section class="page-title studio-title"><div><h1>🎧 Sound Studio</h1><p>Listen, say it back, then read it yourself.</p></div><div class="studio-stat"><strong id="studioCount">'+studioCount().toLocaleString()+'</strong><span>words heard</span></div></section><section class="lesson-card studio-card"><div class="studio-filters"><div><label for="studioLevel">Choose a level</label><select id="studioLevel">'+LEVELS.map(x=>'<option value="'+x.id+'" '+(x.id===studioLevel?'selected':'')+'>Level '+x.id+' · '+esc(x.title)+' ('+x.words.length+')</option>').join('')+'</select></div><div><label for="studioGroup">Choose a pattern</label><select id="studioGroup"><option value="">All '+l.words.length+' examples</option>'+groups.map(x=>'<option value="'+esc(x)+'" '+(studioGroup===x?'selected':'')+'>'+esc(x)+' ('+l.words.filter(w=>(w.group||w.focus)===x).length+')</option>').join('')+'</select></div></div><div class="studio-meta"><span>'+esc(w.group||w.focus)+'</span><strong>Word '+(studioIndex+1)+' of '+words.length+'</strong><button class="secondary compact-btn" data-studio-action="shuffle">🔀 Shuffle</button></div>'+bar((studioIndex+1)/words.length*100)+'<div class="studio-flash"><div class="studio-picture">'+esc(w.pic||'🎧')+'</div><span class="studio-word '+(studioHidden?'studio-hidden':'')+'">'+(studioHidden?'? ? ?':highlightWord(w))+'</span><div class="studio-parts">'+(studioHidden?'Listen first. Can you spell the word?':w.chunks.map(x=>'<span>'+esc(x)+'</span>').join(''))+'</div><p class="small muted">'+(studioHidden?'Tap Show spelling to check.':'Highlighted letters show the spelling pattern.')+'</p><div class="studio-audio-actions"><button class="primary" data-studio-action="hear">🔊 Hear word</button><button class="secondary" data-studio-action="slow">🐢 Slow sound</button><button class="secondary" data-studio-action="repeat">🔁 Hear twice</button></div><button class="link-button" data-studio-action="hide">'+(studioHidden?'👀 Show spelling':'🙈 Hide spelling')+'</button></div><p id="studioStatus" class="studio-status" role="status">'+esc(studioStatus)+'</p><div class="studio-navigation"><button class="secondary" data-studio-action="prev" '+(studioIndex===0?'disabled':'')+'>Previous</button><button class="secondary" data-studio-action="stop" '+(!studioPlaying?'disabled':'')+'>⏹ Stop</button><button class="primary" data-studio-action="next" '+(studioIndex===words.length-1?'disabled':'')+'>Next word ▶</button></div><div class="studio-playlist"><div><h3>Listen and repeat together</h3><p>Hear the next '+Math.min(10,words.length-studioIndex)+' words, with time to repeat.</p></div><button class="primary" data-studio-action="playlist">▶ Play set</button></div></section><section class="lesson-card studio-list"><div class="section-heading"><div><h2>Choose any example</h2><p>Jump straight to a word in this pattern.</p></div><span class="count">'+words.length+' words</span></div><div class="studio-mini-grid">'+words.slice(Math.floor(studioIndex/24)*24,Math.floor(studioIndex/24)*24+24).map((x,i)=>{const ix=Math.floor(studioIndex/24)*24+i;return '<button class="studio-mini '+(ix===studioIndex?'selected':'')+'" data-studio-word="'+ix+'">'+esc(studioHidden?'Word '+(ix+1):x.word)+' 🔊</button>'}).join('')+'</div><div class="game-controls"><button class="secondary" data-studio-action="page-prev" '+(studioIndex<24?'disabled':'')+'>Previous set</button><span class="muted small">Set '+(Math.floor(studioIndex/24)+1)+' of '+Math.ceil(words.length/24)+'</span><button class="secondary" data-studio-action="page-next" '+(Math.floor(studioIndex/24)>=Math.ceil(words.length/24)-1?'disabled':'')+'>More examples</button></div></section>';
 $('#studioLevel').addEventListener('change',e=>{stopSpeak();studioLevel=Number(e.target.value);studioGroup='';studioIndex=0;studioOrder=null;studioStatus='Tap Hear word to start.';renderStudio()});
 $('#studioGroup').addEventListener('change',e=>{stopSpeak();studioGroup=e.target.value;studioIndex=0;studioOrder=null;studioStatus='Tap Hear word to start.';renderStudio()})
}
function studioPause(ms,token){return new Promise(r=>setTimeout(()=>r(token===studioRun&&current==='studio'),ms))}
async function studioSpeak(times=1,rate=state.rate){
 if(!state.sound){toast('Sound is off. Turn it on using the speaker button at the top.');return}
 stopSpeak();const token=studioRun;const w=studioWords()[studioIndex];studioPlaying=true;
 studioSetStatus('Listening… repeat the word after the voice.');const stop=$('[data-studio-action="stop"]');if(stop)stop.disabled=false;
 for(let i=0;i<times;i++){if(token!==studioRun||current!=='studio')return;const ok=await speak(w.word,rate);if(token!==studioRun||current!=='studio')return;if(!ok){studioPlaying=false;studioSetStatus('Audio unavailable. Tap Hear word to try again.');return}markListened(w);if(i+1<times)await studioPause(900,token)}
 if(token!==studioRun||current!=='studio')return;studioPlaying=false;studioSetStatus('Your turn! Say the word aloud.');if(stop)stop.disabled=true
}
async function studioPlaylist(){
 if(!state.sound){toast('Turn sound on first.');return}stopSpeak();const token=studioRun;studioPlaying=true;
 const end=Math.min(studioWords().length,studioIndex+10);
 for(let i=studioIndex;i<end;i++){
  if(token!==studioRun||current!=='studio')return;
  studioIndex=i;studioStatus='Listen, then repeat during the pause.';renderStudio();
  const w=studioWords()[i];
  const ok=await speak(w.word,state.rate);
  if(token!==studioRun||current!=='studio')return;
  if(!ok){studioPlaying=false;studioSetStatus('Audio could not play. Tap Hear word to try again.');return}
  markListened(w);studioSetStatus('Now say it aloud!');
  await studioPause(1400,token);
 }
 if(token!==studioRun||current!=='studio')return;studioPlaying=false;studioStatus='Wonderful practice! Try the next set.';renderStudio();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-studio-action],[data-studio-word]');if(!b||current!=='studio')return;
 const action=b.dataset.studioAction;
 if(b.dataset.studioWord!==undefined){stopSpeak();studioIndex=Number(b.dataset.studioWord);studioStatus='Listen and repeat.';renderStudio();studioSpeak();return}
 if(action==='hear'){studioSpeak();return}
 if(action==='slow'){studioSpeak(1,.72);return}
 if(action==='repeat'){studioSpeak(2);return}
 if(action==='playlist'){studioPlaylist();return}
 stopSpeak();const words=studioWords();
 if(action==='next')studioIndex=Math.min(words.length-1,studioIndex+1);
 if(action==='prev')studioIndex=Math.max(0,studioIndex-1);
 if(action==='shuffle'){studioOrder=shuffle(words);studioIndex=0}
 if(action==='hide')studioHidden=!studioHidden;
 if(action==='page-prev')studioIndex=Math.max(0,(Math.floor(studioIndex/24)-1)*24);
 if(action==='page-next')studioIndex=Math.min(words.length-1,(Math.floor(studioIndex/24)+1)*24);
 studioStatus=action==='stop'?'Audio stopped.':'Tap Hear word to listen.';renderStudio();
 if(action==='next'||action==='prev')studioSpeak()
});
