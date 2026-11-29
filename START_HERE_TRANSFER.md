# Neto Hairs: transfer to a new account

This ZIP contains the complete current Netlify runtime source: storefront and homepage, merchant dashboard, API functions, Turso SQL schema, Cloudinary media integration, local product/brand assets, build/setup scripts, tests and documentation. Start by reading this file and README_NETLIFY.md.

## Hero correction completed

The user asked for Canva dimensions while keeping the existing wide hero height and proportions. The mistaken 8:3 desktop and 4:5 phone geometry overrides have now been removed. Original banner heights apply again: 300 px desktop, 210 px tablet up to 800 px wide, and 174 px phone up to 590 px wide. Prior copy placement and typography apply again. The user will create and upload their own artwork. Do not redesign the hero or generate replacement images.

Canva artwork sizes: desktop 1920 × 300 px; mobile 780 × 348 px (a sharp 2× version of the 390 × 174 px reference phone slot). Different viewport widths can crop edges, so keep faces and important text near the centre. Existing full-width artwork support, separate mobile/desktop uploads and optional editable text/button overlay remain available in Homepage → Hero section. The correction is in public/home-editable.css; dimensions are also shown in the dashboard and docs/HOMEPAGE_EDITING.md. Other approved homepage and merchant-dashboard updates remain in place.

## Current project and agreed behavior

- Brand: Neto Hairs, raspberry #BB1450, ink #24151D. Use the actual supplied logo artwork in public/assets/brand. White storefront surfaces must be pure white. Header logo should be vertically aligned with the hamburger and proportionate; footer logo should also be moderate.
- Currency label: NGN ₦ only. No word "Nigeria" in that label.
- Current checkout: Continue on WhatsApp only, +2348134602078. Preserve the dormant Paystack implementation for a future launch, without showing unavailable payment options.
- Shop Our Model Looks: upright 9:16 videos, two across on mobile, 12 px gap, subtle 7 px corners, overlaid raspberry BUY buttons, play/sound controls, and forward-only looping slides without a visible rewind. Remove bundle-offer wording. Link clips to products in Client Cam. The current live public library has one video; do not invent additional customer videos.
- Reviews: reference-style rounded bordered cards, raspberry stars, quote, divider, customer name and location/source. Placeholders must be clearly marked until the owner supplies actual Instagram reviews. Never copy the reference store's review count, rating aggregate or customer endorsements. Actual individual ratings are optional dashboard fields.
- Footer: Shop / Help / About groups, collapsible on phones with two-column links. Shop includes New arrivals, Best sellers, Bouncy wigs and Straight wigs. Help includes FAQs, terms, complaints/exchanges and privacy. About includes Our story and Contact us. Existing gift-card enquiry and order-tracking via WhatsApp are also linked.
- Merchant dashboard: current Strand Studio-inspired UI throughout, mobile-friendly. Preserve all existing screens, products/categories/stock, media uploads, blog publishing, homepage copy/media editing, draft preview and publish, enquiries, customer/order records, permissions, reports, backups and configuration. Do not revert inner screens to the retired UI.
- All homepage content controls use the existing APIs; see docs/HOMEPAGE_EDITING.md. Categories distinguish wigs, straight, bob, curls, waves and hair care.
- Delivery copy: Abuja 1–4 business days; outside Abuja 5–7; outside Nigeria 5–10. Fees and availability are confirmed by the merchant.

## Setup in the next account

1. Upload this ZIP and ask the assistant to extract it, read this handoff and inspect the source before editing.
2. Run npm ci, then npm run build. Netlify configuration is in netlify.toml; the output directory is netlify-dist. This is the full source package, not a static-only drag-and-drop backend deployment.
3. Deploy through the user's existing Git-connected Netlify project. Preserve existing environment variables and the existing database and photo storage. Do not run setup/reset or seed over an existing store unless specifically necessary and authorized.
4. Run npm run test:commerce for meaningful backend checks. The last run passed all 49 tests. Additional jsdom interaction checks passed for all 20 dashboard screens, content save/publish, mobile banner selection, review sources/ratings, video controls, seamless looping and WhatsApp checkout.

## Secrets, live records and media

Actual credentials, passwords and tokens are intentionally excluded. .env.example lists configuration names only. Existing credentials remain in Netlify; they do not need to be pasted into chat. The SQL schema is included, but this is not a production customer/order database export. Live records remain in the connected Turso database. Uploaded photos/videos remain in Cloudinary; local original site assets are included. Continue using those same services to retain records and uploads.

Live site identified by the user: https://netohairs.netlify.app/ . Do not assume changes in a downloaded ZIP are already deployed there. This transfer packaging does not deploy or change that Netlify site.

## Hallmark and reference material

Hallmark was installed from https://github.com/Nutlope/hallmark . Review findings and limitations are in docs/HALLMARK_REVIEW.md. The new account can reinstall the skill if needed. Browser screenshot validation was unavailable; passing source and interaction checks must not be misrepresented as physical-phone visual testing. A small review intro above its heading was deliberately retained to match the owner's supplied reference despite Hallmark gate 54.

The user's reference storefront was BU Hairs (buhairs.com), supplied in mobile recordings/screenshots. This ZIP includes the implemented design, not the user's chat attachments or those third-party recordings. Ask for a reference again only if an exact detail cannot be verified from existing code and this handoff. Do not spend Netlify credits on repeated preview deployments; consolidate approved changes, inspect desktop/phone previews, and provide one final package.

## Latest stock-ribbon update

Diagonal raspberry SOLD OUT ribbons now reflect confirmed zero stock across all tracked variants, including product tiles and bag/checkout recommendations. Partial, unknown and enquiry-only stock is not marked fully sold out. Ribbon wording is dashboard-editable. This update does not alter the header logo or hero. 

## Full mobile reference update completed

The requested compact square product-gallery layout and swipe/arrow/counter controls, breadcrumb placement, colour/closure/length/weight selectors, saved stock-notification enquiries, quantity controls, product information/specifications, four similar products, bag/recently-viewed tab, itemised WhatsApp checkout, back-to-top arrow and actual two-column footer link wrappers are now implemented. The footer logo is RETAINED, as explicitly requested in the latest instruction. Header logo artwork is unchanged but now links home from every shopping route. Shop Our Model Looks and the wide hero proportions are preserved. See docs/REFERENCE_MATCH.md for exact behavior, tests and limits. Product disclaimers can be edited in Products & stock. Availability requests use existing Enquiries for merchant follow-up; they are not automatic restock emails. No unsupported account/coupon/payment controls or fake reviews were copied from the reference.

## Latest cart control correction

Remove controls now use a protected SVG X, an editable hidden label and a contained 44 px button/grid column. The CMS copy system no longer overwrites the visible icon. Bag and checkout recommendations use compact 72 px thumbnails with swipe/dot controls, not tall portraits. Removal, quantity updates, persistence and empty totals are regression-tested with a custom CMS remove label. Product similar tiles, footer logo, header artwork, hero geometry and model videos remain unchanged.

## Latest header and mobile dashboard update

The header now uses the supplied wordmark placement from the owner’s mockup; the hamburger drawer repeats the same artwork. The menu brand text field targets a hidden accessible label, so it cannot overwrite the logo. Phone dashboard editing now has a homepage section dropdown, inset single-column media picker with square thumbnails and selection marks, contextual dimension guidance, comfortable dialogs/action bars and stacked labelled record cards. Desktop section navigation and tables remain. Image-only positions filter video before upload. Dashboard assets are content-versioned during Netlify builds. See docs/MOBILE_STUDIO.md for dimensions, behavior and test limitations. Hero geometry, model videos, footer logo, cart/checkout, database and environment configuration remain intact.
