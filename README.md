# Hanafi Fiqh Compendium

Hanafi law from one book, *al-Hidayah* by Burhan al-Din al-Marghinani (d. 593 AH), in Arabic and English. This site covers prayer, zakah, fasting, Hajj and sales. The views of Abu Hanifah, Abu Yusuf, Muhammad and Zufar stand side by side, and each issue links to its passage in the book and to the scanned page of the Maktabat al-Bushra edition.

The short summaries were written by an AI, Claude, from the linked passages. They are not the author's words and no scholar has checked them. They are study notes, not fatwas.

- `data.json`: the chapters, issues, views, daleel and references
- `text/`: the matn line by line, with its translation and the commentary in Arabic and English
- `lines/`: the explanation, example and differences written for each line
- `book/`: the Arabic text of these chapters, page by page
- `bookv/`: the same words with harakaat, page by page
- `index.html`, `style.css`, `app.js`, `fonts/`: the website

Text: al-Maktabah al-Shamilah through the [OpenITI corpus](https://github.com/OpenITI), CC BY-NC-SA 4.0 (non-commercial). Scans: [Internet Archive](https://archive.org/details/AlHidayahVol5).

## Lane's Lexicon
Press and hold any Arabic word to read it in Edward Lane's Arabic-English Lexicon (`lex.js`, data in `lex/`). Roots were matched by a program, so some words may open the wrong entry.

## Offline use
"Install to use offline" on the home screen saves every file on the device (`inst.js`, `sw.js`). `files.json` lists the files and must be rebuilt after any change: run `python3 build.py`.

## Finding your way round
Home, Text, Bookmarks and Test. Everything is studied from the Text page: each line has its translation, its commentary, a Bookmark button and an Explain button that opens the explanation, an example in pictures and the imams who differ (`explain.json` for the main questions, `lines/` for the rest). `study.js` draws all of this. The Text page also remembers the line the reader stopped at. `terms.json` holds the short meanings shown above Lane's entries. The translations, explanations, examples and short meanings were written by an AI, Claude, and no scholar has checked them. The harakaat were added by a program and the AI, and clear misprints in the Arabic were corrected. What has been read, marked as known or bookmarked is kept in the reader's browser only.

## Tests
Each chapter has a self test (`test.js`, wrong choices in `quiz.json`). The record of issues to revise is kept in the student's browser only.

## Visitor counter
Off in this copy. To use it, make a free GoatCounter account and put its address in the `GC` line of `visits.js`.

## Credit
This is a copy of [zax1972-rgb/Al-Hidaayah](https://github.com/zax1972-rgb/Al-Hidaayah), used as the starting point.
