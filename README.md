# Tabish Jilani — AI / ML Portfolio

A responsive, static portfolio website designed for deployment on Render Static Sites.

## Files
- `index.html` — page structure and portfolio content
- `styles.css` — responsive visual design
- `script.js` — mobile navigation, reveal animations and contact form submission
- `config.js` — private contact-form endpoint configuration

## Before publishing
1. Review every claim, credential and project detail in `index.html`.
2. The site intentionally does **not** claim employment, clients, partnerships or work with named companies. Add a company logo/name only after you have a real, permitted relationship and can accurately describe it.
3. The contact form is not connected by default. Create a Formspree form using an email account you control (a parent/guardian-managed inbox is recommended), then paste its endpoint into `config.js` as `formEndpoint`.
4. Test the form after deployment. Do not put your personal phone number or private email address in public HTML or JavaScript.
5. Replace or remove any credential descriptions that you cannot substantiate.

## Deploy on Render
1. Create a Git repository and upload the contents of this folder.
2. In Render, choose **New → Static Site** and connect that repository.
3. Set **Build Command** to blank (or leave it empty).
4. Set **Publish Directory** to `.` (a single dot).
5. Create the site and wait for the deploy to finish.
6. Open the generated Render URL and test it on desktop and mobile.

You can also test locally by opening `index.html` in a browser. Some browsers restrict form/network behavior from local files; test the contact form on the deployed HTTPS site.

## Contact form
This project uses Formspree's hosted form endpoint. Form submissions are sent to the destination inbox configured in your Formspree account. The endpoint is public, so add spam protection/rate limits in Formspree if available. Never add an API secret to frontend JavaScript.
