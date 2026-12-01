# Bhargav Portfolio

A responsive React + Vite portfolio for Pulivarthi Basava Bhargav.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, or preview one with `npm run preview`.

## Personalize the portfolio

- **Resume:** Add the original, non-empty PDF as `public/resume.pdf`. Resume buttons remain unavailable until the file exists and is served as a PDF.
- **Profile photo:** The hero uses `public/images/profile.jpg`. Replace it with your preferred portrait if needed; the hero keeps the image cropped to its existing portrait frame.
- **GitHub and LinkedIn:** Set `social.github` and `social.linkedin` in `src/data/portfolioData.js` to the real profile URLs. Project repository and live-demo links belong in each project’s `github` and `demo` fields. Leave a value empty until a real URL is available.
- **Certificates:** Replace the certificate artwork under `public/images/` with the original certificate images and set each `verificationUrl` in `src/data/portfolioData.js` only when a real verification link is available.
- **Contact form:** Copy `.env.example` to `.env.local` and add your EmailJS service ID, template ID and public key. Configure your EmailJS template to use `from_name`, `reply_to`, `subject` and `message`. These are browser-side public EmailJS values; do not put a private server key in a `VITE_` variable. Restart the dev server after changing environment variables. Until configured, the form validates input and explains that direct email is available.

## Deploy to Vercel

1. Push the project to a GitHub repository.
2. In Vercel, import that repository and keep the detected Vite settings: build command `npm run build`, output directory `dist`.
3. Add the three EmailJS `VITE_EMAILJS_*` values in the Vercel project’s Environment Variables settings if using the contact form.
4. Ensure the real `public/resume.pdf` is included before deployment. Vercel serves files in `public/` from the site root.
5. Deploy. Future pushes to the connected branch trigger new deployments.

## Stack

React, Vite, Framer Motion, Lucide React, EmailJS, CSS.
