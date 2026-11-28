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

The official static checker was run against the homepage and imported styles with its `--kept` record. Final summary: 0 FAIL, 0 unresolved REFLEX, 0 WARN. All 19 recorded links and 11 recorded script hooks were retained. The record contains two deliberate design exceptions, applied to repeated findings: pure-white surfaces were explicitly requested by the owner, and existing Inter typography is retained with Bodoni as the merchant-selectable alternative. Equal product-image columns were judged to be catalogue structure, not decorative icon tiles; the retained spacing variations were recorded as a finish decision.

The backend suite and merchant-to-public/draft integration checks validate saving and publishing content. A fresh-context source review was completed. Browser rendering and screenshot review were unavailable under this environment's Sites workflow, so this is a **static/source and interaction review**, not a claim of a physical-phone or screenshot pass. The 96 retained layout/spacing notes are not represented as visual verification.

## Material still supplied by the owner

Replace the three clearly marked testimonial slots with actual Instagram reviews and customer names; optional review/customer images can be uploaded from the dashboard. The existing photo/video library and configured social profile URLs remain owner-managed.
