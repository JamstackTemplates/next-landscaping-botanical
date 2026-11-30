# Bramble & Basalt Landscapes

A static Next.js website for a fictitious Bend, Oregon landscape design-and-build studio.
The design pairs engraved botanical plates on vellum with cut-away basalt illustrations and a dark
basalt theme. This checkout builds independently of the Jamstacks starter and portal repositories.

## Preview and check

Requires Node 24 or later and npm.

```sh
npm ci
npm run dev
npm run check
npm start -- --port 3000
```

`npm run check` validates content, config, hours and filter behavior, checks types and exports the
site to `out/`. `npm start` serves that export locally. The five public routes are Home, Projects,
Services, Plants and Contact. The illustrated error page exports to `404.html`.

## Edit the site

| File | Owns |
| --- | --- |
| `app/page.tsx` and `app/<route>/page.tsx` | Page copy, headings, calls to action, composition and metadata |
| `content/business.ts` | Home headline and introduction, email, phone, address, service area, office hours and enquiry guidance |
| `content/projects.ts` | Completed project plates and the Home folio |
| `content/plants.ts` | Specimen tags, plant characteristics and current stock |
| `content/services.ts` | Service scope, starting prices, durations and Garden Section keys |
| `content/process.ts` | Four survey stations |
| `site.config.json` | Provisioner-managed public name, description, domain, time zone and Jamstacks integration |
| `app/tailwind.input.css` and `components/art/` | Light and dark themes and reusable inline engravings |
| `lib/structured-data.ts` and `app/sitemap.ts` | Schema and public route inventory |
| `public/hero-light.webp` and `public/hero-dark.webp` | Home hero plate for each theme (same composition, 1200×896); its paper edge matches the page background so it feathers in |
| `public/footer-light.webp` and `public/footer-dark.webp` | Planted basalt-wall frieze above the footer for each theme (1584×482); the wall's dark base runs into the basalt band |
| `public/og.png` | 1200×630 sharing image rendered from the hero and Garden Section |

### Add a completed project

Copy a row in `content/projects.ts` and give it a new lowercase, hyphenated `id`. That ID becomes its
link on Projects. Set `title`, `neighborhood` (an empty string is fine), and `town` for the project. Add the relevant service IDs, the yard area in square feet, the duration in whole weeks and
the completion month in `YYYY-MM` format. Write one sentence each for `before` and `after`. Reference
three to five existing plant IDs. The plate generates both vignettes from the new item.

Set `featured: false` to add it to Projects only. To put it in the Home folio, set `featured: true`
and switch one current featured project to `false` so the folio has three plates. Run
`npm run check` and preview `/projects/#new-project-id`. To check the Home folio, open `/`.

### Update nursery stock

Edit the plant’s `availability` in `content/plants.ts`. Use `in-stock`, `limited`, or
`next-season`. For example, changing `blanket-flower` to `next-season` produces a **Next season**
stamp on `/plants/#blanket-flower` after a rebuild. Keep existing plant IDs stable so project links
continue to point to the plant. The plant fields use inches for `heightIn`, numeric months (1–12)
for `bloom`, and a boolean `native` for Oregon native status. Leave `bloom` empty for foliage plants.

### Update spring guide budgets

In `content/services.ts`, set the service’s `guideFromUsd` to a positive whole-dollar amount,
such as `1800`. `guideUnit` supplies its unit (for example `per design`), and `typicalWeeks`
is a minimum and maximum. The Services index and interactive Garden Section share the same
formatted **Guide from** figure. Run `npm run check`, then view the service anchor on Services
and select the corresponding layer.

### Update shared details

Use `site.config.json` for the business name, search description and time zone. Use `content/business.ts`
for the homepage headline and introduction, contact details and service area. Enter the service area
as a comma-separated list, and the postal address as five lines for street, locality, region, postcode
and country code. Preserve empty lines for an omitted region or postcode. The demo schematic is in
`components/art/field.tsx` and is removed from the homepage when portal setup changes the address or service area.

Use local 24-hour times in `officeHours`, for example `Mo-Fr 07:00–16:30; Sa 08:00–12:00`.
Leave out closed days. Hours apply to the phone and yard. The open-now line refreshes once a minute
in the configured time zone. Leave the optional phone, address, service area or hours as empty strings
to hide their details.

The site self-hosts Sorts Mill Goudy roman and italic, Proza Libre 400–600, and upright Victor Mono
via npm. Each package includes its SIL Open Font License 1.1 in `node_modules`. The site also
supports automatic and explicit appearance, reduced motion, and a print layout with link URLs.

## Public configuration and Contact

`site.config.json` keeps the provisioner’s shape. Set the real domain and IANA time zone when
adapting the demo. The provisioner can supply `jamstacks.siteId`, `jamstacks.cdnUrl` and
`provisioningId`. Store public build values only.

| Environment variable | Public build-time meaning |
| --- | --- |
| `JAMSTACKS_SITE` | Website ID. Blank retains the file default |
| `NEXT_PUBLIC_JAMSTACKS_CDN_URL` | CDN asset base |
| `NEXT_PUBLIC_SITE_DOMAIN` | Domain override |
| `SITE_TIME_ZONE` | IANA time zone override |
| `PAGES_BASE_PATH` | Project path, such as `/preview` |
| `PAGES_BASE_URL` | Pages origin and path for canonical URLs |
| `JAMSTACKS_ALLOW_LOCAL_CDN` | Localhost opt-in for local embed development |

Contact always shows the public email and shows the phone when provided. With a site ID, Contact renders the
`<jamstacks-support-form>` host and one site bootstrap. The hosted runtime owns its name, email
and message fields, validation, submission and delivery feedback. With a blank site ID,
Contact shows an email enquiry plate. Links entering or leaving Contact load the full
document so the runtime can discover the host on each visit.

To exercise a project-path export, build once with the ID blank, then build again with a
public test ID. Check both contact states, the full-document links and canonical URLs.

```sh
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

## GitHub Pages deployment

`.github/workflows/pages.yml` uses npm ci, tests, typecheck and static export. It preserves Jamstacks'
`provisioning_id` dispatch input
and correlated run name. It builds pull requests without deploying, and publishes main/manual runs.
Configure Pages to use GitHub Actions. GitHub ignores a CNAME file for Actions deployments, so do not
add public/CNAME; the custom domain is a repository setting. The workflow sets it before building
when a `PAGES_ADMIN_TOKEN` secret is available (a fine-grained token with Administration and Pages
write access to the repository, e.g. as an organisation secret). The domain is the `SITE_DOMAIN`
variable, else site.config.json's `domain`, else `<repo-name>.jamstacks.net` for JamstackTemplates
repositories. Once the domain is set and its certificate is issued, a later deploy also enforces HTTPS.
Without the secret the step only prints a notice; set the custom domain and HTTPS in Settings → Pages.
DNS is managed separately; for template demos the CNAME targets `jamstacktemplates.github.io`.

## Content Security Policy

A host-level CSP must permit same-origin Next.js scripts/assets, the inline theme bootstrap (using an
appropriate hash/nonce policy), the configured Jamstacks CDN scripts/assets and the published form's
API connection origin. Derive actual directives from the deployed component. Optional maps require
`frame-src https://www.google.com`. Apply CSP at the host; static export cannot set response headers
through a running Next.js server. Do not put private credentials into CSP or relax policies blindly.

## Gallery publishing assets

`jamstacks/` contains the removable manifest, viewport captures and capture report. After a fresh
normal build, regenerate the light and dark captures with the portal’s screenshot tool and validate
them separately from the customer site:

```sh
node /path/to/jamstacks.net/tools/template-screenshots/capture.mjs \
  --template "$PWD" --modes light,dark --executable /usr/bin/chromium
node --test jamstacks/config.test.mjs
```

Use the plan and shared build instructions for initial review. After review, remove `plan/` and
`.claude/skills/` before publishing a gallery template.
