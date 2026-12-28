#!/usr/bin/env python3
"""Generate original synthetic speech sprites from a JSON list of text clips.
Requires Debian's libflite1 (SLT US English voice) and ffmpeg.
Run: python tools/make-audio.py /path/to/clip-texts.json
"""
import ctypes, json, subprocess, tempfile, pathlib, sys, wave, unicodedata, re
ROOT=pathlib.Path(__file__).resolve().parent.parent
SAMPLE=16000
MAX_SAMPLES=40*SAMPLE
flite=ctypes.CDLL('libflite.so.1', mode=ctypes.RTLD_GLOBAL)
flite.flite_init()
lib=ctypes.CDLL('libflite_cmu_us_slt.so.1', mode=ctypes.RTLD_GLOBAL)
lib.register_cmu_us_slt.argtypes=[ctypes.c_char_p]
lib.register_cmu_us_slt.restype=ctypes.c_void_p
voice=lib.register_cmu_us_slt(None)
flite.flite_text_to_speech.argtypes=[ctypes.c_char_p,ctypes.c_void_p,ctypes.c_char_p]
flite.flite_text_to_speech.restype=ctypes.c_float
texts=json.loads(pathlib.Path(sys.argv[1]).read_text())
meta={}
segments=[]
samples=0
part=0
out=ROOT/'audio'
out.mkdir(exist_ok=True)
with tempfile.TemporaryDirectory() as tmp:
 tmp=pathlib.Path(tmp)
 def mp3():
  global part,segments,samples
  if not segments: return
  part+=1
  filename=f'a{part:02}.mp3'
  with wave.open(str(tmp/'sprite.wav'),'wb') as w:
   w.setnchannels(1);w.setsampwidth(2);w.setframerate(SAMPLE)
   for _,pcm in segments:w.writeframes(pcm)
  subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(tmp/'sprite.wav'),'-ac','1','-ar','16000','-c:a','libmp3lame','-b:a','24k',str(out/filename)],check=True)
  offset=0
  for text,pcm in segments:
   duration=len(pcm)//2
   meta[text]=[filename,round(offset/SAMPLE,5),round(duration/SAMPLE,5)]
   offset+=duration
  segments=[];samples=0
 for i,text in enumerate(texts):
  speech=unicodedata.normalize('NFKD',text).replace('→',' to ').replace('—',', ').replace('–',', ').replace('“','"').replace('”','"').replace('’',"'").encode('ascii','ignore').decode()
  # Flite's sentence normalisation supplies a natural phrase boundary.
  if not re.search(r'[.!?]$',speech):speech+='.'
  if flite.flite_text_to_speech(speech.encode(),voice,str(tmp/'clip.wav').encode())<=0:raise RuntimeError(text)
  with wave.open(str(tmp/'clip.wav'),'rb') as w:
   assert w.getnchannels()==1 and w.getsampwidth()==2 and w.getframerate()==SAMPLE
   pcm=w.readframes(w.getnframes())+bytes(int(SAMPLE*.10)*2)
  n=len(pcm)//2
  if samples+n>MAX_SAMPLES and segments:mp3()
  segments.append((text,pcm));samples+=n
 mp3()
(ROOT/'audio-index.js').write_text('/* Synthetic US English speech clips; generated using CMU Flite SLT. */\nconst AUDIO_INDEX = '+json.dumps(meta,ensure_ascii=False,separators=(',',':'))+';\n')
print('Generated',len(meta),'speech clips in',part,'MP3 bundles',sum(p.stat().st_size for p in out.glob('*.mp3')),'bytes')
