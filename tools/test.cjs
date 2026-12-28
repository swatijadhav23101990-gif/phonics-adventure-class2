const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
process.chdir(path.resolve(__dirname,'..'));
const els=new Map(),el=s=>{if(!els.has(s))els.set(s,{innerHTML:'',textContent:'',value:'',classList:{toggle(){},add(){},remove(){}},setAttribute(){},addEventListener(){},focus(){},showModal(){},close(){}});return els.get(s)};
const ctx=vm.createContext({console,document:{querySelector:el,querySelectorAll:()=>[],addEventListener(){},createElement(){return{click(){}}}},localStorage:{getItem:()=>null,setItem(){}},window:{scrollTo(){}},setTimeout:()=>0,clearTimeout(){},confirm:()=>true,Date,Math,Blob,URL});
const src=['content.js','expansion.js','audio-index.js','audio-engine.js','app.js','studio.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n');
vm.runInContext(src+`
state.sound=false;state.audioAuto=false;
const problems=[];
const requiredText=[...ALL_WORDS.map(w=>w.word),...RHYMES.flat(),...FIRST_SOUNDS.flatMap(r=>[r[0],...r.slice(2)]),...SYLLABLES.map(r=>r[0]),...SENTENCES.flatMap(r=>[r[0].replace('___','blank'),r[0].replace('___',r[1]),...r.slice(1)]),...STORIES.flatMap(s=>[s.text,...s.highlight]),...LEVELS.map(l=>l.rule)];
for(const t of requiredText)if(!PhonicsAudio.hasClip(t))problems.push('No audio: '+t);
for(const l of LEVELS){
 if(l.words.length!==new Set(l.words.map(x=>x.word)).size)problems.push('Duplicate within '+l.id);
 for(const w of l.words){if(w.chunks.join('')!==w.word||!w.word.includes(w.focus)||!w.group)problems.push('Word schema '+w.word)}
 for(const w of sample(l.words,25))for(const m of ['listen','picture','build','missing','pattern','dictation','blend']){
  const q=makeQuestion(m,w,l.words);
  if(q.options&&(!q.options.includes(q.answer)||new Set(q.options).size!==q.options.length||q.options.length<2))problems.push('Bad options '+m+' '+w.word);
  if(m==='pattern'&&q.options.filter(x=>x.includes(w.focus)).length!==1)problems.push('Pattern ambiguity '+w.word)
 }
 state.roundSize=20;start('mixed',l.id,'home');while(!session.complete){answer(question().answer);nextQuestion()}if(levelStatus(l.id).best!==3||session.questions.length!==20)problems.push('Bad level run '+l.id)
 studioLevel=l.id;studioGroup='';studioIndex=0;renderStudio();if(!view.innerHTML.includes('Sound Studio'))problems.push('Missing studio');
 for(const g of studioGroupList()){studioGroup=g;studioIndex=0;renderStudio();if(!studioWords().length)problems.push('Empty group '+g)}
}
for(const n of [10,20,30])for(const g of GAMES){state.roundSize=n;start(g.id,0,'games');if(session.questions.length!==n)problems.push('Round length '+g.id+' '+n);while(!session.complete){answer(question().answer);nextQuestion()}}
for(let i=0;i<STORIES.length;i++){startStory(i);for(let j=0;j<STORIES[i].questions.length;j++)storyAnswer(j,storyAnswers[j].options.indexOf(STORIES[i].questions[j][1]));if(!state.stories[i])problems.push('Story '+i)}
show('progress');show('home');renderLesson();renderGames();
summary={examples:ALL_WORDS.length,distinct:new Set(ALL_WORDS.map(w=>w.word)).size,clips:Object.keys(AUDIO_INDEX).length,levels:LEVELS.length,games:GAMES.length,problems,solved:state.answers};
`,ctx);
console.log(ctx.summary);
assert.deepEqual(Array.from(ctx.summary.problems),[]);
