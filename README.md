# Jaycel Aplacador's Next.js Project

This Next.js app includes a project collection with dynamic project pages, loading and error states, and not-found handling.

## Lab 1 Answers

1. **Why do we `await params` in Next.js 16?**  
   In Next.js 16, `params` is a promise, so `await` resolves the dynamic route values before I read the slug.

2. **When does `loading.tsx` show, and when does `error.tsx` show?**  
   `loading.tsx` shows while the route segment is loading or streaming, such as during the demo delay. `error.tsx` shows after an unexpected error is thrown inside that route segment.

3. **Why must `error.tsx` start with `"use client"`?**  
   An `error.tsx` file is a React error boundary, and React error boundaries run as Client Components so they can handle runtime errors and use the `retry` function.
