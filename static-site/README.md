# Lechuma Safety Consulting — static site

Plain HTML, CSS and JavaScript. No build step, no dependencies, no framework.
Upload the contents of this folder to any web host and it works.

```
static-site/
├── index.html            Home
├── about.html            About Us
├── services.html         Services
├── courses.html          Courses
├── blog.html             Safety Meeting & Toolbox Meeting Materials
├── contact.html          Contact Us (+ enquiry form)
├── privacy.html          Privacy Policy
├── terms.html            Terms & Conditions
├── 404.html              Not found
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── favicon.svg
├── css/styles.css        All styling
├── js/main.js            All behaviour + CONFIG block
└── images/               SVG artwork, favicon, OG cover
```

## Run it locally

Double-clicking `index.html` works, but a local server is closer to production:

```bash
npx serve .
# or
python -m http.server 8080
```

## Configure it — the `CONFIG` block in `js/main.js`

Open `js/main.js` and edit the `CONFIG` block at the top. Nothing else needs
changing.

| Setting | What it does |
| --- | --- |
| `payhipBaseUrl` | Your Payhip storefront, e.g. `https://lechumasafety.payhip.com`. Every sign-up, log-in, dashboard and "Enroll Now" link is derived from it. |
| `emailjs` | EmailJS public key, service ID and template ID. The contact form uses these to send messages directly to your inbox — already filled in. |
| `formEndpoint` | Optional JSON `POST` endpoint used only when EmailJS is unavailable. Leave blank to rely on EmailJS alone. |
| `contactEmail` | The address messages are delivered to, and used as the `to_email` template variable. |

The HTML also contains plain `href` values pointing at
`https://your-payhip-link.com`, so links keep working with JavaScript disabled —
`main.js` simply rewrites them on load.

### Contact form delivery

The form sends directly from the page using **EmailJS** (configured in the
`emailjs` block above) — visitors never leave the site or open a mail app. The
EmailJS SDK is bundled locally at `js/vendor/email.min.js`, so it does not
depend on a third-party CDN.

If you ever disable EmailJS, you can point `formEndpoint` at any service that
accepts a `POST` with a JSON body:

- **Formspree** — create a form, paste the endpoint URL (e.g. `https://formspree.io/f/xxxx`), done.
- **Web3Forms** — paste your access key as `https://api.web3forms.com/submit`.
- **Netlify Forms** — add `netlify` and `name="contact"` to the `<form>` tag; this build posts JSON, so use their AJAX endpoint or point `formEndpoint` at your own function.
- **Your own serverless function** — the JSON body sent is:

```json
{
  "name": "Jane Tester",
  "email": "jane@example.com",
  "phone": "+1 555 010 2030",
  "organisation": "Acme Safety",
  "message": "Please send me the course catalogue.",
  "submittedAt": "2026-10-04T07:32:03.615Z"
}
```

Validation, the honeypot field and all messaging run in the browser. **Do not
treat client-side validation as a security control** — have your endpoint
re-validate and rate-limit.

## Also worth changing

- **Contact details** appear in three places per file: `contact.html`,
  `privacy.html`, `terms.html` and the shared footer. Search for
  `info@lechumasafety.com`, `+1 (555) 214-8800`, `1200 Commerce Way` and
  `https://lechumasafety.com`.
- **Domain** — update the canonical URLs, `og:url`, `sitemap.xml` and
  `robots.txt`.
- **Social links** — currently placeholders in the footer of every page.
- **`images/og-cover.jpg`** — the 1200×630 share image. Regenerate it if you
  change the brand name or tagline.
- **Adding a course** — add a card to the visible training list in
  `courses.html` (the section labelled `training-courses-heading`).

## Behaviour included

- Sticky header with a shadow once the page scrolls.
- Mobile menu with `aria-expanded`, Escape-to-close and close-on-resize.
- Reveal-on-scroll animations, disabled automatically for visitors who have
  asked for reduced motion.
- Contact form validation with inline errors, focus management and a honeypot.
- Footer copyright year kept current automatically.

## Accessibility notes

Skip link, landmark regions, one `<h1>` per page, visible focus rings, labelled
form fields with `aria-invalid` / `aria-describedby`, live-region status
messages, and decorative SVGs hidden from assistive technology.

## What changed from the Next.js version

Functionally the same site. Two deliberate differences:

1. **URLs are now `.html`** (`/courses.html` rather than `/courses`). Update any
   inbound links. On hosts that support extensionless URLs you can rename the
   files and drop the extensions.
2. **The contact form delivers via EmailJS.** The Next version posted to a
   server action; this one sends straight from the browser through EmailJS (no
   mail app, no server needed). Everything else — validation rules, field
   limits and messages — is unchanged.