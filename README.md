This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, install the dependencies:

```bash
npm install
# This project requires: framer-motion, resend, lucide-react (recommended)
```

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

## Portfolio content database

Set `DATABASE_URL` in `.env.local` and in the deployment environment. The homepage,
contact page, and CV generator read portfolio content from Neon at request time.
Builds do not seed or overwrite content; the database is the source of truth.
Run `npm run db:migrate` once per database to prepare the tables used by the admin
API. This migration preserves existing rows and can be safely rerun.
Contact-form notifications use the Gmail API and go to the profile email. Configure
`GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`, and `GMAIL_REFRESH_TOKEN` in the deployment
environment. The refresh token must authorize the profile Gmail account with the
`gmail.send` scope and Gmail API enabled.
Mailtrap remains reserved for password-reset OTP emails.
In Admin → Skills, each version can store its own public HTTPS source URL and
description. Fetching a description only loads an editable draft; it is not saved
until you review and submit the skill form.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
