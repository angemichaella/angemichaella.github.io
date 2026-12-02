# angemichaella.github.io

Minimal Angular portfolio.

## Edit content
Everything (text, links, jobs, projects, topics, skills) is in `src/app/profile.ts`.
Replace `public/photo.jpg` or `public/resume.pdf` to update those. Colors/fonts: top of `src/styles.css`.

## Run locally
    npm install
    npm start        # http://localhost:4200

## Deploy
1. Create a public GitHub repo named exactly `angemichaella.github.io` and push this folder to `main`.
2. In the repo: Settings → Pages → Source: **GitHub Actions**.
3. Every push to `main` rebuilds and publishes to https://angemichaella.github.io

## Contact form
Messages are relayed to the email in `profile.ts` by FormSubmit (free, no server).
The very first message triggers an activation email from FormSubmit — click its link once, then all messages arrive normally.
