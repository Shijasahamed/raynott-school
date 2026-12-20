# Raynott International School (React + Vite + React Router)

A multi-page school website. Pages: Home, About, Academics, Admissions, Facilities, Student Life, News, Contact.

## Project structure

    index.html            page shell
    src/main.jsx          starts React and the router
    src/App.jsx           list of page routes
    src/components.jsx    header, footer, page banner
    src/pages/            one file per page
    src/data.js           all website text (edit this to change content)
    src/styles.css        colours, fonts and layout

## Run on your computer

    npm install
    npm run dev

## Deploy to Vercel

Push to GitHub (without node_modules), import the repository on vercel.com and click Deploy.
Page links use a hash (for example /#/about), so no extra Vercel settings are needed.

## Before you show it

Replace the bracketed contact details at the bottom of `src/data.js` and the sample messages, news and testimonials.
