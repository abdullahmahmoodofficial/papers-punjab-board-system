# Papers — Punjab Board Paper System

A paper-making system for Punjab Board classes **9, 10, First Year and Second Year**, built by **Abdullah Mahmood** (CodeHours).

Live: https://papers.usmaniasoft.com

## Features
- Class → subject flow with Punjab Board subjects
- Question bank: MCQs (A/B/C/D correct-answer buttons), short and long questions by chapter, marks and difficulty
- Board-pattern paper presets (editable) and chapter tests
- Real-time live preview while building the paper
- School/academy name and logo on the paper
- Export: Word, PowerPoint, PDF (print) and Excel
- E-Sheet answer book: cover with roll-number/paper-code bubbles, MCQ bubble grid, ruled short/long pages, rough-work page
- Username sign-in, per-user question banks, auto-save to server database (SQLite via `api.php`, JSON fallback), automatic backups

## Run it
Any PHP hosting: upload `index.html`, `style.css`, `app.js`, `esheet.css`, `esheet.js` and `api.php` to your web root.
Set your own database key: put its SHA-256 hash in `api.php` (`$KEY_HASH`) and the key itself in the browser (`papers_db_key` in localStorage). Never commit a real key.

## Tech
Vanilla HTML/CSS/JavaScript + PHP (PDO SQLite). No build step.
