# mm-crm

MiddleMan CRM — a mobile-first real-estate CRM (English + Arabic, gold/black design) used for Somabay sales.

## What is here

| Folder | What it is |
|---|---|
| `app/index.html` | The whole app (v218). The live copy is stored in Supabase (`public.app_code`, id 1) and loaded on every open. |
| `cloudflare/` | The small loader page served from Cloudflare Workers. It fetches `app/index.html` from Supabase. |
| `native/` | Capacitor project for the iPhone / Android store app (built on Codemagic). Run `npm ci` before use. |
| `tests/` | Playwright checks used before every release (all phone, tablet and laptop sizes, English + Arabic). |
| `tools/build_example.py` | Example of how a release is built: exact-once text replacements on the previous version, turned into a guarded SQL update. |

## Not in this repo (on purpose)

- Client data, exports and spreadsheets (names, phone numbers).
- Keys and passwords. `cloudflare/config.js` has a placeholder: paste the Supabase anon key from the Supabase dashboard before uploading.
- Screenshots, installed packages (`node_modules`) and build output.

## Tests

```bash
cd tests
node mkseed.js        # makes seed.json with fake clients
node boot2.js         # boots the app on every device size, owner + sales, EN + AR
```

`audit.js` expects the app served on `http://localhost:8765/index.html` (for example `python3 -m http.server 8765` in a folder holding a copy of `app/index.html`).

## Release flow

1. Read the live version from `public.app_code` and check its md5.
2. Apply the change to the previous version, test on all devices.
3. Update `public.app_code` with an SQL statement guarded by the old version + md5.
