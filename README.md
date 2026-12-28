# Phonics Adventure – Class 2

An original browser-based English phonics playground for second-standard learners. No sign-in, ads, accounts or server required.

## Play

[Open the live Phonics Adventure website](https://swatijadhav23101990-gif.github.io/phonics-adventure-class2/). Alternatively open `index.html` locally or serve the repository with any static HTTP server.

- 12 progressive levels (200 word examples): letter sounds, short vowels and CVC words, digraphs, blends, magic E, vowel teams, R-controlled vowels, additional vowel sounds, silent letters, syllables, word endings, common/tricky words.
- 11 arcade games, 6 original short reading passages with comprehension checks, and 8-question level challenges.
- Individualised retry list: a word that needed help is saved for review and is cleared on a first-try success.
- Earn stars, level ratings and badges; review first-try accuracy; download a CSV parent progress report.

## Important notes

The curriculum is suitable as general Class 2 phonics practice, not mapped to any particular school textbook. English pronunciation uses the device's browser speech synthesis, with preference for an English (India) voice and then English (UK). Voice availability and pronunciation vary by device. Whole example words are spoken rather than synthesising inaccurate isolated phonemes. Adult read-aloud support is recommended on devices without an English voice. The app stores progress locally in the current browser through localStorage; no data is sent to a server, and progress does not sync between devices. Clearing browser data deletes progress.

## Files

- `index.html`: site structure
- `styles.css`: responsive design
- `content.js`: teaching content and question banks
- `app.js`: game engine, navigation, playback and progress
