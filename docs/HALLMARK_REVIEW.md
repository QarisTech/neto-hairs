# Hallmark review: Neto Hairs

Hallmark v2 was installed from https://github.com/Nutlope/hallmark into `.agents/skills/hallmark` using its documented project installer. This was a polish and content-control audit of the existing reference storefront, not a replacement design.

## Findings and fixes

- The saved legacy currency text was restoring “Nigeria / NGN ₦” after the new header rendered. Legacy defaults now normalize to “NGN ₦”, while the dashboard remains the authoritative source for edited copy.
- A generic checkout label could overwrite the manual checkout button and make the presentation look like Paystack was active. Checkout mode now comes from configuration data; the WhatsApp icon and label have independent DOM targets.
- The second banner, two additional category pictures and care-guide pictures had no dashboard controls. Those positions now save/publish with media IDs; menu/footer destinations and separate footer logo controls were added.
- Three testimonial slots now have clear placeholders, editable quotations/names, optional photos and visibility controls. Placeholder content is not presented as customer evidence.
- Header/footer logo sizing now uses moderate, proportional dimensions. Existing pure-white surfaces, raspberry branding and the user's reference layout remain intact.
- Existing colour values and font stacks were moved into shared tokens without changing their values. Disabled styling, focus visibility, text-case defaults and the inherited WhatsApp contrast rule were corrected.
- A fresh-context source reviewer found the private preview dropping link metadata, a missing care button control and image selections being ignored by Client Cam. All three were fixed and the public/draft integration tests cover them.

## Verified result

The official static checker was run against the homepage and imported styles with its `--kept` record. The earlier content-control pass retained all 19 recorded links and 11 script hooks. This reference update deliberately replaces three old footer destinations with the owner’s Shop, Help and About structure; that change is recorded in the stylesheet. All 11 script hooks remain. The record contains two deliberate design exceptions, applied to repeated findings: pure-white surfaces were explicitly requested by the owner, and existing Inter typography is retained with Bodoni as the merchant-selectable alternative. Equal product-image columns were judged to be catalogue structure, not decorative icon tiles; the retained spacing variations were recorded as a finish decision.

The backend suite and merchant-to-public/draft integration checks validate saving and publishing content. A fresh-context source review was completed. Browser rendering and screenshot review were unavailable under this environment's Sites workflow, so this is a **static/source and interaction review**, not a claim of a physical-phone or screenshot pass. The 96 retained layout/spacing notes are not represented as visual verification.

## Material still supplied by the owner

Replace the three clearly marked testimonial slots with actual Instagram reviews and customer names; optional review/customer images can be uploaded from the dashboard. The existing photo/video library and configured social profile URLs remain owner-managed.

## Supplied model-video and footer reference, 28 November

Reviewed the new recording frame by frame. Model clips now use two upright 9:16 cards across a phone, a 12 px gap, small 7 px corners, overlaid raspberry BUY pills, sound/play controls and the existing forward-only carousel. Muted preview playback does not block sliding; unmuted/user interaction does. The retired bundle heading is normalized in existing saved content without removing clips or replacing custom headings. No additional customer videos were invented.

Reviews now use raspberry stars, bordered rounded cards, a divider and separate name/source lines. Sample slots remain clearly labelled. Actual ratings are optional and editable; no review totals or verified-customer claims are borrowed from the reference. The supplied review screenshot specifically places a small introductory line above its heading, which is retained at the owner’s request even though Hallmark gate 54 rejects that pattern. This is an explicit reference exception, not an unqualified Hallmark pass.

The backend suite passes all 49 tests, including additive banner/media migrations and real save/publish behavior. Additional interaction checks cover mobile hero selection, optional text overlay, footer accordions, review ratings/sources, video sound and product buttons, 20 dashboard screens, and the manual checkout journey. Browser rendering remains unavailable; no visual screenshot pass is claimed.

## Hero geometry correction

Removed the later 8:3 desktop and 4:5 mobile aspect-ratio overrides and bottom-aligned/mobile typography changes. The established 300 px desktop, 210 px tablet and 174 px phone heights now apply again. The separately requested single-image artwork, responsive uploads and optional copy remain. Canva guidance now uses 1920 × 300 px desktop and 780 × 348 px mobile (2× a 390 × 174 px phone banner). Other sections and the dashboard are unchanged.
