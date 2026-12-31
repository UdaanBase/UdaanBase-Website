# UdaanBase Website
Static site for house plans, 3D elevations and structural drawings.

## Files
- `*.html`: one shell per page (sets `window.UB_PAGE`)
- `app.js`: all content, prices, plans, coupons and components
- `style.css`, `theme.js`, `fx.js`: styling and effects
- `1.jpg`–`10.jpg` renders, `*-2d.jpg` plans, `p*.jpg` portfolio

## Common edits (app.js)
- Offer banner: `SHOW_OFFER_BANNER = false`. Also set the `2K27` coupon to `active: false`.
- Prices: `PACKAGES_DATA`. Plans: `READY_MADE_PLANS` (add to `sitemap.xml` too).
- Reviews: add genuine ones, with permission, to `REVIEWS_LIST`.

## Pricing rule
The offer applies to the uncapped area price (minimum applied), then the package maximum. Floor charges (10% per floor above G+1) are added after the cap.

No backend or admin panel. Orders go through WhatsApp.
