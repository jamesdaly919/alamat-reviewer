# Alamat's Christmas Review Quest

A December 2026 reviewer for Alamat M. Daly (Grade 2-H, La Salle Green Hills). It covers English, Filipino, Math, Science, Araling Panlipunan, Christian Living and Practical Arts. All 144 questions are based on his 2nd-trimester quizzes and tests.

The creature guides are colored versions of doodles Alamat drew in the margins of his tests.

Plain HTML, CSS and JavaScript with no build step. Vercel deploys every push to `main`.

- `data.js` holds the question bank. The first choice in each item is the correct answer, and the app shuffles the choices.
- `creatures.js` holds the creature SVGs.
- `app.js` holds the quiz flow. Best scores are saved in the browser's localStorage.
