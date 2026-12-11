# HanUz

Chinese–Uzbek dictionary for HSK 3.0 levels 1–3 (978 words). You can search by Chinese characters, pinyin or Uzbek. The ✨ button asks an AI model to explain a word with example sentences.

Demo: https://creative-syrniki-170883.netlify.app/

Made with plain HTML, CSS and JavaScript, plus one Netlify function (`netlify/functions/ai.js`) that calls the Anthropic API. The API key is a Netlify environment variable (`ANTHROPIC_API_KEY`), it is not in the code.

Most Uzbek translations are machine translations and can be wrong. Only a few words are checked by hand (marked "tekshirilgan" on the card).

## Files
```
index.html                    site and word list
netlify.toml
netlify/functions/ai.js       AI explanation
```

To run your own copy: connect the repo to Netlify and add `ANTHROPIC_API_KEY` (only the ✨ button needs it).
