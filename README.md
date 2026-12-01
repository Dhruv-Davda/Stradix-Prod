# Stradix landing page

This repository contains a prebuilt static site in `dist/`. GitHub Pages deploys
that directory directly; no Node server, database, or build step is required.
The root `index.html` is an older placeholder and is **not** the deployed site.

## Preview and edit

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:4173/.

- `dist/early-access.js`: standalone early-access form (name, email, country).
- `dist/early-access.css`: responsive form styles.
- `dist/index.html`: page metadata and asset loading.

The form validates required fields, displays a preview confirmation, and clears
the entered details. It makes no requests and uses no browser storage or database.
Reloading or clicking “Back to form” starts again.

The original React/Vite source and package manifest were not supplied. The
existing compiled landing-page bundle is preserved, with its old waitlist
component replaced by a `stradix-early-access` custom element. Restore the
original source before rebuilding the site; a rebuild must retain that component
mount and the stylesheet/script references in `dist/index.html`.

## Enable GitHub Pages (repository owner)

1. Open https://github.com/Dhruv-Davda/Stradix-Prod/settings/pages.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Run **Deploy Stradix to Pages** from the Actions tab, or push to `main`.
4. Confirm the deployment succeeds. The default URL is
   https://dhruv-davda.github.io/Stradix-Prod/.
5. Set **Custom domain** to `stradix.site` and save it **before changing DNS**.
   With Actions, the Pages setting is required; a CNAME file alone does not set it.

The repository was private when checked. GitHub Pages for private repositories
requires an eligible paid plan. If GitHub asks you to upgrade, either use that
plan or choose another host. Making the repository public is an owner decision
and would expose its contents/history.

## Hostinger DNS

Checked on 2026-12-01:

- Nameservers: `athena.dns-parking.com` and `apollo.dns-parking.com` (Hostinger).
- Root A record: `64.227.136.180` (the previous host).
- No root AAAA or `www` CNAME answer was returned.

In Hostinger, open **Domains → stradix.site → DNS / Nameservers**.
Keep the current Hostinger nameservers. Replace the old root website A record
with these four separate records, and add the `www` CNAME:

| Type | Name | Points to | TTL |
| --- | --- | --- | --- |
| A | @ | 185.199.108.153 | 3600 |
| A | @ | 185.199.109.153 | 3600 |
| A | @ | 185.199.110.153 | 3600 |
| A | @ | 185.199.111.153 | 3600 |
| CNAME | www | dhruv-davda.github.io | 3600 |

Remove conflicting website A/AAAA/ALIAS records for `@`, and conflicting A/AAAA/
CNAME records for `www`, if present. Leave MX, TXT, email records, and other
subdomains intact. Do not reset the entire DNS zone. If you have restrictive CAA
records, allow `letsencrypt.org` so GitHub can issue the HTTPS certificate.

Allow up to 24 hours for DNS and HTTPS provisioning. Once GitHub's DNS check
passes and the certificate is ready, enable **Enforce HTTPS** in Pages settings.
Verify both https://stradix.site and https://www.stradix.site.

References: [GitHub custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site),
[Hostinger DNS editor](https://www.hostinger.com/support/1583249-how-to-manage-dns-records-at-hostinger/).
