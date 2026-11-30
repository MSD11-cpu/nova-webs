# Nova Webs website

A responsive, single-page portfolio website for Nova Webs. Built with plain HTML, CSS and JavaScript; no build tools or package installation required.

## Files
- `index.html` — page structure and content
- `styles.css` — visual design and responsive styles
- `script.js` — mobile navigation, scroll reveals and current year

## Before launch
1. Replace the generic WhatsApp URL in `index.html` with the official Nova Webs WhatsApp number.
   - Format: `https://wa.me/234XXXXXXXXXX?text=Hello%20Nova%20Webs...`
   - Use country code 234 and omit the leading zero.
2. Review all project descriptions and live links to ensure they are still accurate.
3. Update the footer year automatically updates through JavaScript.

## Deploy with Vercel
1. Import the `nova-webs` GitHub repository into Vercel.
2. Choose **Other** as the framework preset if prompted.
3. Leave build command and output directory empty/default; this is a static site.
4. Deploy.

You can also use GitHub Pages by enabling it in the repository's Settings → Pages and selecting the `main` branch and `/ (root)` folder.

## Notes
- Google Fonts are loaded from Google Fonts, so typography falls back to system fonts if the service is unavailable.
- The portfolio artwork is made with CSS and HTML, not photographs.
- The site is mobile-first and includes a reduced-motion accessibility preference.
