# Edit the Neto Hairs homepage

Open **Homepage** in the merchant dashboard. Pick a section in the left menu (or section list on your phone). **Save draft** keeps changes private, **Preview** opens that draft, and **Publish homepage** makes it visible to customers.

| Homepage content | Where to change it |
| --- | --- |
| Rolling announcement, second phrase, currency label and search wording | Header & navigation text / Header search categories text |
| Desktop and mobile hero banners, optional text overlay, both headline lines, introduction, button and destination | Hero section |
| Second hero picture or video and destination | Second hero banner |
| Second hero heading, introduction label and button text | Shop homepage text |
| Four main category pictures, names and texture destinations | Four main category tiles |
| All-wigs and hair-care tile pictures, labels and destinations | Additional category tiles |
| Product pictures, prices, lengths, weights, descriptions and product categories | Products & stock |
| Homepage product heading and featured product ordering | Product collection |
| Highlighted photos/videos, their order, labels and linked products | Highlighted hairs |
| Model/client photos and videos, captions and linked products | Client Cam |
| Testimonial heading, introduction, three review texts, customer names, locations/sources, actual star ratings and optional photos/screenshots | Customer reviews & testimonials |
| Care questions and answers | Care guide |
| Three fallback care-guide pictures | Care guide photos |
| Published article titles, cover photos, introductions and full article text | Blog articles |
| Logo used by the header; optional separate footer logo; footer text and additional footer links | Logo & footer |
| Navigation/footer wording, Instagram and TikTok profile URLs | Menu & footer text / Contact & social links text |
| Menu, footer and care-shop button destinations | Menu & footer link destinations |
| Closing picture, text, button and destination | Closing section |
| Existing main section order and visibility | Section order & visibility |

Bracketed review text is a visibly labelled placeholder. Replace it with an actual customer quotation and supplied name; the placeholder badge disappears. Clear a quote to hide that card, or turn off the entire reviews section. The placeholder demonstrates the five-star layout; genuine reviews show only the star rating you supply. Leave the rating blank to hide it. No review totals, customers or endorsements are invented.

Photos/videos can be uploaded from the phone or selected from the media library. Images are limited to 10 MB; videos to 100 MB and two minutes. Category pictures, blog covers and review images accept images. Hero and carousel/video positions accept the supported media types. Blog articles appear in the homepage care area when published; their cover photos and article content are edited in **Blog articles**.

This controls the existing homepage's content. It does not turn it into an arbitrary drag-and-drop layout builder. Browser-native video controls and internal database fields are not marketing-copy fields.

The full-source ZIP includes the current merchant dashboard, all homepage controls and their existing API connections. Deployment uses the existing Netlify/Turso/Cloudinary configuration; do not reset the database or replace environment secrets. WhatsApp remains the active checkout while Paystack is disabled.

## Hero artwork in Canva

Use **1920 × 300 px** for the desktop hero and **780 × 348 px** for the mobile hero. Upload each in **Hero section**. The mobile image is optional and falls back to the desktop image. The original wide hero heights are restored: desktop 300 px, tablet (up to 800 px wide) 210 px, and phone (up to 590 px wide) 174 px. The mobile Canva size is twice the 390 × 174 px reference phone slot for sharper display. Each slide uses one image across its full area; keep important artwork away from the edges because different screens can crop it. If your Canva banner contains the heading and button artwork, switch off **Show text and button overlay**. A picture of a button does not create a working link, so retain the website button when you need that action.

## Shop Our Model Looks

Edit its heading, invitation and clips under **Client Cam — customer & model videos**. Link a clip to its product to display the overlaid **BUY** button. The phone layout fits two upright 9:16 cards with a 12 px gap, small corners, muted video previews, sound/play controls and a forward-moving loop. It does not add duplicate products or fake customer clips when only one video has been uploaded. Playback and sliding respect reduced-motion settings; tapping sound or pausing a clip keeps the rail from moving during interaction.

The footer now has Shop, Help and About accordions, independently expandable on phones. All labels and destinations remain editable under **Menu & footer**. New arrivals sorts products by their actual database insertion order; Best sellers uses the existing merchant featured order rather than inventing sales rankings. Track orders opens WhatsApp to ask for a status; it does not pretend to be a customer account.

## Sold-out ribbons

The homepage and shop product tiles show a diagonal raspberry SOLD OUT ribbon when stock tracking is enabled (`active: true`) and every product variant has a confirmed stock count of zero. Bag/checkout recommendation photos use the same rule. If any option is available, the entire product is not labelled sold out. Enquiry-only products or missing stock counts are not treated as confirmed sell-outs. Change quantities under Products & stock; the public catalogue reflects the updated state when loaded again. Ribbon text is editable under Homepage → Products & stock labels. Product details remain accessible to inspect options.

## Reference product pages and shopping flow

Use Products & stock to select/upload multiple product photos/videos, arrange their order, edit colour and construction, and set lengths, weights, prices and stock. The gallery uses those media in order with swipe/arrow controls. The optional Product disclaimer field now saves to the existing product record and appears in the Disclaimer accordion. See docs/REFERENCE_MATCH.md for the complete reference implementation and verification limits.

The availability-notification form saves a consented request under Enquiries, including the product and sold-out option. The merchant follows up from there; no unconfigured automatic restock email is promised. The footer logo is retained, while each expandable footer group now has a two-column link wrapper.

## Phone-friendly editing and artwork sizes

On phones, choose a homepage section from the section dropdown. Image choices now use an inset list with square thumbnails and selection marks. Each field and its picker show recommended dimensions; see docs/MOBILE_STUDIO.md for the full table. Library and product photos stay square in the dashboard without cropping the original upload.
