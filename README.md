# Jaycel Aplacador's Next.js Project

This Next.js app includes a project collection with dynamic project pages, loading and error states, and not-found handling.

## Lab 1 Answers

1. **Why do we `await params` in Next.js 16?**  
   In Next.js 16, `params` is a promise, so `await` resolves the dynamic route values before I read the slug.

2. **When does `loading.tsx` show, and when does `error.tsx` show?**  
   `loading.tsx` shows while the route segment is loading or streaming, such as during the demo delay. `error.tsx` shows after an unexpected error is thrown inside that route segment.

<<<<<<< HEAD
You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Lab 1: Project Pages

### Why do we `await params` in Next.js 16?

Route parameters are provided as a promise in Next.js 16, so we await them before using values such as a project slug.

### When does `loading.tsx` show, and when does `error.tsx` show?

`loading.tsx` appears while the route is waiting for its page content. `error.tsx` appears when rendering that route throws an error.

### Why must `error.tsx` start with `"use client"`?

The error screen needs to run in the browser so its Try again button can call the interactive `retry` function.
=======
3. **Why must `error.tsx` start with `"use client"`?**  
   An `error.tsx` file is a React error boundary, and React error boundaries run as Client Components so they can handle runtime errors and use the `retry` function.
>>>>>>> origin/main

## Lab 2: Favorite Button

**GitHub:** https://github.com/Jay-hue830/aplacador_DC304

### Answers

1. **Which file has `"use client"`, and why does it need it?**

   `app/projects/[slug]/favorite-button.tsx` has `"use client"`. It needs the directive because it uses React state and a click handler to toggle the button label in the browser.

2. **Why does your project page not have `"use client"`?**

   The project page only loads and displays project information, which can run on the server. It can render the interactive favorite button as a Client Component without making the whole page one.

3. **What did the error say when you removed `"use client"`?**

   The build reported: “You're importing a module that depends on `useState` into a React Server Component module. This API is only available in Client Components.” It also said to mark the file or its parent with the `"use client"` directive.

4. **If you refresh the page, does the button go back to "Add to favorites"? Why?**

   Yes. The favorite is only kept in component state, which starts as `false` again after a refresh; it is not saved to a database or browser storage.
