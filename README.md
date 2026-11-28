# kabi-portfolio

## Kabilesh R — Portfolio

A responsive React + Vite portfolio. Profile content is collected in `src/data/portfolio.js`.

## Run locally

1. Install Node.js (LTS).
2. From this folder, run `npm install`.
3. Start the development server with `npm run dev`, then open the local URL Vite prints. If PowerShell blocks `npm.ps1`, use `npm.cmd run dev` instead.
4. Create a production build with `npm run build`.

## Update your details

Edit `src/data/portfolio.js` to update your bio, location, education, social links, skills, projects, experience timeline, and contact copy. Replace the three project placeholders with your real descriptions, technology tags, and URLs.

To connect the contact form, create a form at [Formspree](https://formspree.io/), copy its form ID, and replace `YOUR_FORMSPREE_FORM_ID` in `src/components/Contact.jsx`. The form validates required fields and displays sending, success, and error states. The email link remains available as a fallback.

Add your PDF as `public/resume.pdf` when ready, then update the disabled resume button in `src/components/Contact.jsx` to a link to `/resume.pdf`.

## Deploy to Vercel via GitHub

1. Push this project to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) and choose **Add New → Project**.
3. Import your GitHub repository. Vercel detects Vite; use `npm run build` as the build command and `dist` as the output directory.
4. Select **Deploy**. Future pushes to the connected branch trigger new deployments.

No environment variables are required for the static portfolio. Set up Formspree separately to receive messages.
