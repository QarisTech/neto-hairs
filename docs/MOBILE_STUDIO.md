# Mobile merchant workspace and image sizes

The header uses the supplied Neto Hairs artwork at the placement shown in the owner's screenshot. On phones the visible wordmark sits beside the hamburger; the NETO lettering aligns with the menu strokes and the Hairs script sits beneath it. The menu drawer uses the same artwork. The menu's editable accessible label cannot replace the SVG logo. No hero or model-video layout changes are part of this update.

## Phone controls

- Homepage has a labelled section dropdown instead of a horizontal strip. Desktop retains its existing section navigation. Changing sections preserves unsaved values, selected media and the current section.
- The picker is inset from the viewport, uses a single-column list on phones, square 76 px thumbnails, clear selection marks, and a visible Use selection action. Selected files keep their order. Selection preserves picker scroll and focus.
- Library records use square thumbnails, readable titles and separate action buttons. Product and homepage selections use consistent square previews; original uploads retain their aspect ratios.
- Forms, dialogs and action bars use bounded widths and internal padding. Mobile record tables become labelled vertical cards; desktop tables remain. Existing edit dialogs, permissions and save actions use the same controllers and APIs.
- Image-only positions (logos, categories, review photos and blog covers) filter out video and reject video selection before uploading. Product galleries, hero media and model-video positions retain supported photo/video choices.
- Dashboard CSS and scripts now receive content-based version hashes during the Netlify build, so a deployment does not silently reuse an old picker or layout script.

## Recommended source dimensions

| Placement | Source size | Notes |
| --- | --- | --- |
| Desktop hero | 1920 × 300 px | Existing wide layout; important text/faces centred. |
| Mobile hero | 780 × 348 px | Twice the 390 × 174 px reference phone frame. |
| Logo wordmark | 800 × 450 px | Tightly cropped transparent PNG; avoid a large empty canvas. |
| Product and highlighted photos | 1200 × 1200 px | Square crop, hair centred. |
| Main and extra category photos | 800 × 800 px | Square; keep a little space around the hair. |
| Client/model video | 1080 × 1920 px | Portrait 9:16. |
| Second banner's photo area | 1200 × 800 px | Landscape; keep subjects centred. |
| Blog and care-guide covers | 1600 × 900 px | Landscape 16:9. |
| Customer review photo | 1000 × 1000 px | Screenshots should keep their original readable dimensions. |

These are recommended source dimensions, not new upload limits or mandatory resizing. The same guidance appears beside the relevant homepage field, product media section and picker. Maximum upload sizes remain 10 MB per image and 100 MB / two minutes per video.

## Verification

The 20-screen merchant checks and public/draft publishing checks cover the existing actions. Additional tests exercise 320/390/1280-width CSS contracts, the section chooser, draft retention, image selection order/focus/scroll, context guidance, image-only upload rejection, library thumbnails, mobile record cards and desktop navigation. Header/menu checks include unique SVG IDs, navigation and resistance to CMS text replacing the logo. Browser screenshot comparison was unavailable; these are source/interaction checks, with interactive phone and desktop previews provided for owner review.
