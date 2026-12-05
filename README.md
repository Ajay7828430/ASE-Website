# ASE Club Website

React and Vite frontend with a Netlify Function API and Supabase Postgres storage. The API stores Core Committee and Domain Team members and handles master account sessions.

## Deploy to Netlify

1. Push this project to a GitHub, GitLab, or Bitbucket repository.
2. Create a Supabase project. In its SQL Editor, run [`supabase/schema.sql`](supabase/schema.sql).
3. In Netlify, choose **Add new project → Import an existing project**, connect your Git provider, and select this repository. Netlify reads [`netlify.toml`](netlify.toml), which sets the build command, `dist` publish folder, Function folder, and API routes.
4. In the Netlify site's **Project configuration → Environment variables**, add the following variables. Set their scope to **Functions**:
   - `SUPABASE_URL`: your Supabase project URL
   - `SUPABASE_SECRET_KEY`: your Supabase server-side secret key (or use `SUPABASE_SERVICE_ROLE_KEY` for a legacy service-role key)
   - `SESSION_SECRET`: a random value with at least 32 characters
   - `ADMIN_REGISTRATION_KEY`: a separate private key used to register master accounts
5. Trigger a deploy. After it finishes, open the site URL and visit `/api/health`; it should report `databaseConfigured: true`.
6. Open **Master Login → Register** and create the first master account with the private registration key.

Netlify builds the Vite site with `npm run build`, publishes `dist`, and sends `/api/*` requests to the Function. The existing team list is inserted into Supabase on the first API request after the schema is installed. Future team edits are stored in the database.

Keep `SUPABASE_SECRET_KEY`, `SESSION_SECRET`, and `ADMIN_REGISTRATION_KEY` in Netlify's environment variable settings. Do not put them in frontend code or commit them to the repository. Netlify builds do not read `.env` files, so add production values in Netlify's settings and redeploy after changing them.

## Run locally

1. Install Node.js 22.12 or newer and run `npm install`.
2. Run `supabase/schema.sql` in the Supabase SQL Editor.
3. Copy `.env.example` to `.env` and fill in the Supabase URL, secret key, session secret, and registration key.
4. Start the website and API with `npm run dev`.

To make random local secrets, run `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` twice and use separate values for `SESSION_SECRET` and `ADMIN_REGISTRATION_KEY`.

The Netlify setup follows the official [Vite deployment guide](https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/), [Express and Functions guide](https://docs.netlify.com/build/frameworks/framework-setup-guides/express/), and [environment variable guide](https://docs.netlify.com/build/environment-variables/get-started/). The Supabase tables have row-level security enabled with no public policies; see [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security).
