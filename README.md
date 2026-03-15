# good-book

Good Book is a dermatitis tracking app built with Vite, React, Tailwind, and Supabase.

## Supabase CLI workflow

1. Copy `.env.example` to `.env`.
2. Start the local Supabase stack with `supabase start`.
3. Put the local API URL and anon key into `.env`.
4. Apply migrations with `supabase db reset`.
5. Run the app with `npm run dev`.

Useful commands:

```bash
supabase start
supabase status
supabase db reset
supabase migration list
```

The initial schema lives in `supabase/migrations` and includes:

- Auth-backed `profiles`
- `log_entries`
- `log_variables`
- `custom_variables`
- private `user_photos` storage bucket
- row-level security policies for per-user isolation
