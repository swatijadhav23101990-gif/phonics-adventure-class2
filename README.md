# Phonics Adventure – Class 2

[Open the live Phonics Adventure website](https://swatijadhav23101990-gif.github.io/phonics-adventure-class2/)

An original browser-based English phonics learning playground for second-standard learners. No registration, ads, or backend account required.

## Features

- 12 progressive levels, **1,760 practice entries (1,504 distinct words)**, grouped by sound/spelling pattern.
- **Sound Studio:** hear each word, slow it down, hear it twice, hide spelling for recall, shuffle, or play guided sets of up to 10 words.
- **1,743 bundled synthetic speech clips** (MP3 audio sprites, loaded on demand). They cover every word example, prompts for specialist game banks, lesson explanations and stories.
- 11 arcade games with up to 10, 20 or 30 questions per round; automatic audio prompts for listening activities, and separate spoken choices in rhyme and first-sound games.
- Six original short reading passages with comprehension checks; individualised retry list, stars, badges, first-try accuracy and a downloadable parent progress report.
- Responsive mobile interface. Progress and words heard are stored in the current browser via localStorage; progress is not synced across devices.

## Pronunciation and use

The built-in audio is computer-generated US English using CMU Flite (SLT voice). Choose a device English voice in Parent & settings to use Indian or UK English when available. Browser media autoplay restrictions can require the first tap of a speaker button. The website teaches phonics using spoken example words and spelling patterns, rather than inaccurately sounding out letters as separate spoken letter names. Spelling tiles are not phonetic transcriptions. Regional pronunciation and syllable counts can vary. This is general Class 2 practice, not tied to a specific school textbook.

## Development

Serve from this repository with GitHub Pages, or run `python -m http.server 8000` locally. Audio fetches require an HTTP(S) server.

- `content.js` and `expansion.js`: curriculum and example banks
- `audio-index.js`, `audio/*.mp3`: in-site speech asset index and generated clips
- `audio-engine.js`: bundled playback and device speech fallback
- `app.js`, `studio.js`: game engine, navigation, sound studio, progress
- `index.html`, `styles.css`: responsive interface
- `tools/make-audio.py`: speech asset generator using Flite and FFmpeg
- Run `node tools/test.cjs` to validate data coverage and simulate level/game/story flows.

Audio clips are original synthesized speech, not recordings of a real speaker. 
