# Design Assets and Credits

This file records external visual assets used by the SafeBite frontend, their
licenses, and the limits of their use.

## Home example photos

Three Pexels photos form the Home example group. The group is marked `ဥပမာ` in
the UI and is illustrative only.

### Label and pantry photo

| Field | Detail |
|---|---|
| File | `public/images/home-label-example.jpg` |
| Subject | Corked glass jars of oats and buckwheat with small `OATMEAL` and `BUCKWHEAT` labels on a warm paper-toned background |
| Source | [Pexels photo 7418385](https://www.pexels.com/photo/7418385/) |
| Author | cottonbro studio |
| License | [Pexels license](https://www.pexels.com/license/) — free to use, attribution not required |
| Downloaded | 2026-12-12 |
| Local treatment | Cropped to 4:5 and resized to 1200 × 1500 px |
| Use in product | Home visual example only; marked `ဥပမာ`; not a scan result, ingredient claim, or endorsement |

### Oats and fruit photo

| Field | Detail |
|---|---|
| File | `public/images/home-example-oats.jpg` |
| Subject | Overhead bowl of oats topped with strawberries, blueberries, banana, and almonds |
| Source | [Pexels photo 8286777](https://www.pexels.com/photo/a-bowl-with-oatmeal-and-fruits-8286777/) |
| Author | furkanfdemir |
| License | [Pexels license](https://www.pexels.com/license/) — free to use, attribution not required |
| Downloaded | 2026-12-12 |
| Local treatment | Cropped square and resized to 800 × 800 px |
| Use in product | Home visual example only; part of the `ဥပမာ` group; not a scan result, ingredient claim, or endorsement |

### Almond photo

| Field | Detail |
|---|---|
| File | `public/images/home-example-almonds.jpg` |
| Subject | Raw almonds in a small bowl with loose almonds on a pale surface |
| Source | [Pexels photo 4033323](https://www.pexels.com/photo/bowl-filled-with-raw-almond-nuts-on-white-background-4033323/) |
| Author | kaboompics |
| License | [Pexels license](https://www.pexels.com/license/) — free to use, attribution not required |
| Downloaded | 2026-12-12 |
| Local treatment | Cropped square and resized to 800 × 800 px |
| Use in product | Home visual example only; part of the `ဥပမာ` group; not a scan result, ingredient claim, or endorsement |

### WebP display derivatives

The JPEG files stay as the fallback and source of truth. The Home `<picture>`
elements also offer lighter WebP files at the size the layout shows, so mobile
users download less data. They are the same Pexels photos, same `ဥပမာ` limits.

| File | Size | Made from |
|---|---|---|
| `public/images/home-label-example-480.webp` | 480 × 600 | `home-label-example.jpg` |
| `public/images/home-label-example-800.webp` | 800 × 1000 | `home-label-example.jpg` |
| `public/images/home-example-oats-400.webp` | 400 × 400 | `home-example-oats.jpg` |
| `public/images/home-example-almonds-400.webp` | 400 × 400 | `home-example-almonds.jpg` |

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

- Label and pantry: `OATMEAL နှင့် BUCKWHEAT တံဆိပ်တပ်ထားသော ဖန်အိုးများထဲတွင် ကောက်နှံများ ထည့်ထားသည့် ဥပမာပုံ`
- Oats and fruit: `အုတ်စ်နှင့် သစ်သီးများ ထည့်ထားသော ပန်းကန်လုံး ဥပမာပုံ`
- Almonds: `အယ်လ်မွန်းစေ့များ ထည့်ထားသော ပန်းကန်လုံး ဥပမာပုံ`

## Usage limits

The Pexels license does not grant rights to trademarks or imply that any brand
or photographer endorses SafeBite. The `OATMEAL` and `BUCKWHEAT` labels are
descriptive labels in the stock photo, not SafeBite translations or a scan
result. Do not add invented ingredient translations over the photos. Keep the
group marked `ဥပမာ` and keep the Home instruction at one image per scan.

If better owned or commissioned images become available, replace the files and
update this record. Do not hotlink third-party images at runtime.
