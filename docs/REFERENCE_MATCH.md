# Mobile reference implementation

The supplied full-page BU Hairs screenshots define layout and interaction. Neto branding, catalogue, database, photo storage, merchant authentication and WhatsApp checkout remain in use. The footer logo is retained at the owner's latest request. The approved Shop Our Model Looks section and wide hero geometry are unchanged.

## Implemented

- Product photo area is a bounded square (maximum 360 px on phones, 440 px desktop), with one authoritative CSS rule rather than competing tall image heights. Gallery supports uploaded photos/videos, swipe/drag, keyboard arrows, previous/next buttons, image counter, progress line and desktop thumbnails.
- Upload/select multiple media files in Products & stock. Existing media order is used directly; no duplicate or invented photos are added. Public catalogue provides those media items to the gallery.
- Breadcrumbs sit below the gallery on phones, before name and price. Header/footer logos navigate to the actual home route, including within the isolated preview. Product categories and search navigate to the shop.
- Full-width selectors appear in the reference order: Colour, Closure, Length, Weight. Colour and closure use the product's confirmed values; length/weight resolve to existing stock variants. Unknown construction is presented as needing confirmation.
- Out-of-stock option notice opens an availability form for actual zero-stock variants. Submission saves an existing product enquiry with customer consent. This is a merchant follow-up request, not a claim of automatic restock email delivery.
- Abuja delivery copy, quantity stepper, add-to-cart, SKU/category links, one row of share icons, description, editable per-product disclaimer, reviews, expandable specifications and four related products are arranged beneath the product.
- Product reviews show only supplied product-level review data; otherwise the page shows zero and a WhatsApp review link. Homepage testimonials are not misrepresented as product-specific reviews.
- A phone sticky Select options bar scrolls to the option form. A small back-to-top arrow appears after scrolling and respects reduced-motion preferences.
- Bag rows show square thumbnails, selected colour/closure/length/weight, quantity controls, line prices and remove buttons. Recently viewed uses real local browsing history. Recommendations remain linked to actual products.
- WhatsApp checkout has first/last name, country, state, city, street/apartment, phone/email, notes, consent/privacy and an itemised order summary with thumbnails and option details. Name and address are assembled for the existing order API. Delivery and final total are confirmed on WhatsApp. Unavailable Paystack, made-up transaction fees, customer-account prompts and unsupported coupon controls are not displayed.
- Footer links use an explicit two-column grid wrapper inside each details element. Shop pairs New arrivals / Best sellers and Bouncy wigs / Straight wigs. Help and About use the same grid. Footer logo remains.
- Category/shop product photos remain square; the category header follows the dark image-backed reference layout with category pills and pagination. Homepage product rails retain forward-only movement.

## Verification and limits

All 50 backend tests pass. An integrated merchant/public flow run against a temporary database; no production records are written during verification. Checks cover gallery switching, square CSS sizing, stock enquiry persistence, product disclaimer persistence/validation, option resolution, cart quantities, recently viewed, four related items, checkout order saving, address/name assembly and home/footer links. Existing 20-screen merchant and seamless rail checks also run.

No browser-rendered screenshot comparison was available in this execution environment. Interaction and source checks must not be described as pixel-perfect visual verification. The owner can inspect the desktop and interactive phone previews before deploying the source ZIP to Netlify.

The existing Inter variable font is distributed as a lossless WOFF2 conversion to keep the preview deployment within its hosting limit. All 2,849 mapped characters and variable axes were verified against the original; appearance and available weights are unchanged. The original font licence remains included.

## Cart remove and recommendation correction

The previous merchant-copy selector targeted the whole remove button and replaced its icon with a word inside a narrow circular control. `removeItem` now targets only `.remove-item > .remove-label`, a visually hidden copy label; the SVG X and accessible product-specific button name remain intact. The cart uses a dedicated 44 px grid column and a contained 44 × 44 px button with zero automatic margin, on both drawer and full-cart layouts.

Bag/checkout recommendations use one compact swipeable suggestion at a time, with 72 × 72 px thumbnails and navigation dots. Product-page Similar products retain their separate four-tile layout. Cart regression checks exercise custom CMS labels, quantity changes, removal of an option group, cart persistence, empty totals, thumbnail dimensions and suggestion controls. These are DOM interaction and CSS contract checks, not browser-rendered geometry verification.
