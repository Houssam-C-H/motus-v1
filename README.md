# Motus

Motus is a React and Vite site for mobile mechanic requests in Rabat. Vercel serves the site. Supabase stores booking requests for dispatch.

## Deploy

1. Create a Supabase project. In its SQL Editor, run [the booking migration](supabase/migrations/20261214000000_create_bookings.sql) once. Keep the Data API enabled with the public schema exposed.
2. In Vercel, choose **Add New → Project** and import **Houssam-C-H/motus-v1**. Select the repository root and the production branch `main`. The checked-in Vercel configuration sets the Vite preset, runs `npm ci`, validates the environment and publishes `dist`.
3. Set the variables below in Vercel to enable bookings. You can deploy the site first. While either Supabase value is missing, the booking dialog displays an availability notice. Apply the migration to a separate Supabase project if you want preview bookings kept apart from production bookings, and set its values for the Preview environment.
4. Deploy. After changing any variable, redeploy so Vite includes the new values in the client build.

| Vercel environment variable | Value |
| --- | --- |
| `VITE_SUPABASE_URL` | HTTPS Project URL from the Supabase project’s Connect dialog |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Publishable key beginning with `sb_publishable_` from the same project |
| `VITE_MOTUS_WHATSAPP_NUMBER` | Optional business phone in international format, digits only. Enables the footer call link and booking follow-up on WhatsApp. |

Vite embeds these values in the public site. Keep Supabase secret keys, service-role keys and database passwords private.

## Verify a deployment

Open the deployed site and submit a booking with test contact details. After “Request received” appears, open **Supabase → Table Editor → bookings** and confirm the service, contact details, location and requested time. Dispatch can review requests there. The form accepts requests for a preferred time; dispatch confirms availability separately.

The public form calls `submit_booking`. Visitors can submit requests, and the table restricts direct visitor access. A retry of the same submission within the form reuses its request ID. Photos stay on the customer's device. Customers can attach them manually when they open WhatsApp after submitting.

## Local development

Copy `.env.example` to `.env.local` and enter your development project's URL and publishable key. Use Node.js 22.12 or later on a supported LTS release. Run:

```sh
npm ci
npm run dev
```

Restart Vite after changing the environment. Use `npm run lint` and `npm run build` to check the project, then `npm run preview` to serve the built site locally.
