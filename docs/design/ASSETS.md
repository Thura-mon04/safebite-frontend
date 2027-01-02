# Design Assets and Credits

This file records external visual assets used by the SafeBite frontend, their
licenses, and the limits of their use.

## Home hero photo

The Home hero uses one team-owned snack-package photo, marked `ဥပမာ` in the UI.

### Snack package photo

| Field | Detail |
|---|---|
| File | `public/images/702420873117358781.jpeg` |
| Subject | Real-world snack package back with nutrition and ingredient panels |
| Source | Photo taken and provided by the SafeBite team |
| Author | SafeBite team |
| License | Team-owned; use in SafeBite confirmed 2027-01-02 |
| Added | 2027-01-02 |
| Local treatment | Original retained; centered 4:5 WebP derivatives at 480 × 600 and 800 × 1000 px |
| Use in product | Home visual example only; marked `ဥပမာ`; not a scan result, ingredient claim, or endorsement |

### WebP display derivatives

The original JPEG stays as the fallback and source of truth. The Home `<picture>`
also offers lighter WebP files at the size the layout shows, so mobile users
download less data.

| File | Size | Made from |
|---|---|---|
| `public/images/snack-package-example-480.webp` | 480 × 600 | `702420873117358781.jpeg` |
| `public/images/snack-package-example-800.webp` | 800 × 1000 | `702420873117358781.jpeg` |

## Self-hosted fonts

Noto Sans Myanmar and Inter are self-hosted in `public/fonts` (the same woff2
files Google Fonts served for the approved Myanmar-first and Latin roles).
They keep the SIL Open Font License; see each family's license.

| File | Family | Weight | Subset |
|---|---|---|---|
| `public/fonts/noto-sans-myanmar-myanmar.woff2` | Noto Sans Myanmar | 400, 600, 700 | Myanmar |
| `public/fonts/noto-sans-myanmar-latin.woff2` | Noto Sans Myanmar | 400, 600, 700 | Latin |
| `public/fonts/inter-latin-400.woff2` | Inter | 400 | Latin |

## Alt text

- Snack package: `အာဟာရနှင့် ပါဝင်ပစ္စည်းစာရင်းပါသော မုန့်ထုပ်နောက်ဘက် ဥပမာပုံ`

## Usage limits

Photo ownership does not grant rights to trademarks or imply that any brand
endorses SafeBite. The snack package is illustrative, not a SafeBite scan result
or endorsement. Do not add invented ingredient translations over the photo.
Keep it marked `ဥပမာ` and keep the Home instruction at one image per scan.

If better owned or commissioned images become available, replace the files and
update this record. Do not hotlink third-party images at runtime.
