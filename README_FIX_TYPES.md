Steps to fix TypeScript "Cannot find module" and missing types locally

1) Install dependencies (choose one):

  - With pnpm (recommended):
    ```powershell
    npm install -g pnpm; pnpm install
    ```

  - With npm:
    ```powershell
    npm install
    ```

2) Ensure type packages are installed (if not already):

  ```powershell
  pnpm add -D @types/react @types/react-dom @types/node
  pnpm add -D @types/lodash # optional if you use lodash
  ```

  Or with npm:

  ```powershell
  npm install --save-dev @types/react @types/react-dom @types/node
  ```

3) If you still see `Cannot find type definition file for 'next'` install Next types by running:

  ```powershell
  pnpm add -D next
  ```

  (The `next` package already provides its own types; installing dependencies from step 1 should add them.)

4) Run the TypeScript compiler to check for remaining errors:

  ```powershell
  npx tsc --noEmit
  ```

Notes:
- I updated `lib/prisma.ts` to use `globalThis` to avoid `global` name errors.
- I added `next-env.d.ts` and `types/declarations.d.ts` for module fallbacks.
- If you want I can add these @types packages to `devDependencies` in `package.json` and create a package manager-agnostic script, tell me which package manager you prefer (pnpm, npm, yarn).
