This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/pages/api-reference/create-next-app).

## Getting Started
# TeahTeam

This is a Tutor Management System that allows users to sign in, and manage tutor applications. The system includes functionality for logging in, viewing applicants as well as sorting through them, and applying to become a tutor.


First, run the development server:
run npm install --save-dev @types/react
run npm install next react react-dom
Sign in to the database using the details in backend data_source.ts
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

## Usage
Once the application is running, you can:
<!-- - **Sign Up**: Create a new account with your email and password.(out of scope for now)-->
-**Sign Up**: Sign up with any credentials.
- **Sign In**: Log in with the credentials.
- **Apply to Become a Tutor**: Once logged in, apply to become a tutor or view the applicants (based on what was signed in as).
- **Sign Out**: Log out of your account.

GitHub URL: https://github.com/Kashaf1506/TEACHTEAM#


Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.ts`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) instead of React pages.

This project uses [`next/font`](https://nextjs.org/docs/pages/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn-pages-router) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/pages/building-your-application/deploying) for more details.
