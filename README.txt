Quiz Hub (front end only, no database)
======================================
Open index.html (or deploy the folder to Vercel / Netlify / GitHub Pages). No setup needed.

Files: index.html | subject.html | quiz.html | app.js | data.js | config.js | style.css | splash.js | theme.js | reviewers/

ADDING A SUBJECT + QUIZ
Everything lives in data.js. Add a subject to SUBJECTS and a quiz to QUIZZES (a full template is in the comments at the top of that file).
Put reviewer files (PDF, PNG, PPT...) in reviewers/ and point to them with pdf: or files: in the quiz.
Subject card colors are in style.css (look for .sj.<subject-id>).

Scores are shown after you submit. Nothing is saved anywhere.
