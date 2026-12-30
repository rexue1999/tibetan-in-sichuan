# Image Assets

Photographs for the site. Everything here comes from the operator's own trips —
the library under `网站素材-旅行风光/keep` in the working directory, reviewed
frame by frame rather than bulk-imported.

## Naming

`hero-*.jpg` are the homepage carousel frames. Everything else is referenced by
exact filename from a component, so a rename is a broken image at request time
rather than a compile error. Check references before deleting:
`grep -rn "hero-bg" src/ messages/`

## The hero carousel

Five frames, cycled at 6s, paused on hover and keyboard focus. They carry the
first screen, so they are the only images on the site that must survive a
high-DPI display at full-bleed size.

| File | Source | Output | Size | Quality |
|------|--------|--------|------|---------|
| `hero-batang.jpg` | Batang grassland under blue sky, 4096×2304 | 2560×1440 | ~350KB | q82 |
| `hero-gongga.jpg` | Gongga, 7,556 m from the Tudeng pass, 4096×3072 | 2560×1440 | ~430KB | q82 |
| `hero-genie.jpg` | Genie cloud sea over the ridge, 4096×3072 | 2560×1440 | ~520KB | q82 |
| `hero-ya318.jpg` | The 318, Yajiang to Litang, 4096×3072 | 2560×1440 | ~780KB | q76 |
| `hero-potala.jpg` | The Potala Palace, Lhasa, 2000×972 | 2000×1125 | ~530KB | q82 |

Two rules govern the exports, both learned the hard way:

- **Never upscale.** The Potala source is 2000px wide; rendering it at 2560 adds
  no detail, only softness and bytes.
- **Crop at export, not in the browser.** Four of the five sources are 4:3.
  Exporting the whole frame and letting `object-fit: cover` trim it would ship
  ~2.4MB of pixels the browser immediately discards. The files are already
  16:9, cropped at the anchor chosen in `export-hero-frames.py`, so the crop
  lives in exactly one place.

Quality is per-frame. `hero-ya318.jpg` is wall-to-wall gravel and tarmac, an
unusual density of high-frequency detail, and stayed at 780KB even after the
crop; it is the one frame at q76, which is not distinguishable on a photograph
of a road.

`hero-potala.jpg` is the only non-Sichuan frame and is kept deliberately: there
is a Lhasa route, and the site should not imply otherwise.

### Recropping

The vertical anchor decides whether the subject survives. Comparing options
rather than centring:

| Frame | Anchor | Why |
|-------|--------|-----|
| `hero-ya318.jpg` | 38% | the hairpin fills the frame; at 50% the bend drops to the edge and the cut lands halfway through a car's roof |
| `hero-gongga.jpg` | 46% | keeps the 7,556 m peak in frame; centred, it is pushed into the top third |
| `hero-genie.jpg` | 48% | cloud sea stays level with the ridge |
| `hero-potala.jpg` | 44% | the palace sits above the copy panel rather than behind it |

## Gallery and card images

The 13-tile gallery and the route cards are CSS `background-image: cover`
tiles, so their sources may be any proportion — centre the subject when choosing
the crop. They are exported at 1400–1600px on the long edge, which is what they
are displayed at; there is no reason to re-export them at hero resolution.

| File | Size | Used for |
|------|------|----------|
| `wuhouhengjie.jpg` | 1000×1362 | Tibetan quarter street, Chengdu |
| `walk-tour.jpg` | 1600×2133 | Tibetan walking tour |
| `highland-trip.jpg` | 1400×1050 | Highlander trip card |
| `nomad.jpg` | 1400×933 | Nomad card |
| `litang.jpg` | 1600×900 | Litang, and the gallery lead tile |
| `gongga.jpg` | 1600×1200 | Gongga Shan |
| `tagong.jpg` | 1400×1050 | Tagong grasslands |
| `serda.jpg` | 1600×1200 | Serda |
| `grassland.jpg` | 1400×1050 | Grassland |
| `lakes.jpg` | 1400×1050 | Lakes |
| `yading.jpg` | 1400×1050 | Yading |
| `danba.jpg` | 1400×1050 | Danba |
| `muya.jpg` | 1400×1867 | Muya monastery |
| `erhai-cangshan.jpg` | 2400×1800 | Gallery — Dali, on the Yunnan itinerary |
| `meili-sunrise.jpg` | 1920×887 | Gallery + the Yunnan itinerary's hero |
| `potala-panorama.jpg` | 2200×1069 | Gallery — Lhasa |
| `lugu-lake.jpg` | 2000×1500 | Gallery — Lugu Lake |
| `dali-old-town.jpg` | 1600×1200 | Gallery — Dali |
| `ranwu-lake.jpg` | 2200×1650 | Gallery — Ranwu |
| `laigu-glacier.jpg` | 2000×1500 | Gallery — Laigu |
| `jiuzhaigou-tigerlake.jpg` | 2000×1500 | Gallery — Jiuzhaigou |

### Private Trips catalog cards (4:3)

All ten cards on `/<locale>/routes` use the same 4:3 media slot, exported at
4:3 with EXIF stripped (no upscaling). Own-trip photographs are cropped from the
operator's library; the two destination photographs listed as CC are true
photographs from Wikimedia Commons, credited in the site footer and labelled
"Illustrative scenery image" on the card — they are not presented as the
operator's own trip records.

| File | File size | Used for | Source / credit |
|------|-----------|----------|-----------------|
| `dujiangyan-qingcheng.jpg` | 1000×750 | Dujiangyan & Qingcheng Mountain | `36665-Dujiangyan (30418293747).jpg` — xiquinhosilva, CC BY 2.0 (cropped) |
| `chengdu-panda-base.jpg` | 1137×853 | Chengdu Panda Base | `Chengdu Sichuan China Panda-breeding-and-research-center-02.jpg` — CEphoto, Uwe Aranas, CC BY-SA 3.0 (cropped) |
| `chengdu-tea-house.jpg` | 1600×1200 | Chengdu at Your Pace | `网站素材-旅行风光/keep/川西-成都/成都铁像寺水街.jpg` — own library |
| `siguniang-mountain.jpg` | 667×500 | Siguniang Mountain | `cx5-assets/hero-siguniang.jpg` — own library |
| `xiling-snow-mountain.jpg` | 1200×900 | Xiling Snow Mountain Private Day Trip | own library |
| `guergou-hot-springs.jpg` | 1200×900 | Guergou Hot Springs & Bipenggou 2-Day Private Tour | own library |
| `tagong.jpg` | 1400×1050 | Tagong & Xinduqiao | own library |
| `danba.jpg` | 1400×1050 | Danba | own library |
| `serta-larung-gar.jpg` | 1067×800 | Seda / Larung Gar | `serta-mandala.jpg` — own library (4:3 crop, EXIF stripped) |
| `g318-hairpins.jpg` | 1067×800 | Longer Western Sichuan Routes | own library |

### Private Car & Driver fleet reference photos (4:3)

Reference photos for the four vehicle classes and two Premium interiors. They are labelled
"Reference model" / "Reference interior" on the page — they are not photographs of a specific
client vehicle, and the exact model is confirmed before booking. Credits are also linked in
the site footer.

| File | Size | Used for | Source / credit |
|------|------|----------|-----------------|
| `fleet-cayenne-sichuan.jpg` | 1200×900 | Premium 5-seat SUV exterior, homepage | own library (black Porsche Cayenne in Western Sichuan) |
| `fleet-cayenne-sichuan-mobile.jpg` | — | mobile variant of the above | own library |
| `fleet-denza-d9.jpg` | — | Premium 7-seat MPV exterior | `Denza_D9_IAA_2023_1X7A0031.jpg` — Alexander-93 / Wikimedia Commons, CC BY-SA 4.0 |
| `fleet-honda-civic.jpg` | 1000×750 | Standard 5-seat Sedan exterior, homepage | `HONDA CIVIC SEDAN (FE,FL) China (10).jpg` — Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0 (cropped) |
| `fleet-wuling-starlight-730.jpg` | 1000×750 | Standard 7-seat MPV exterior | `Wuling Starlight 730 001.jpg` — JustAnotherCarDesigner / Wikimedia Commons, CC0 1.0 (cropped) |
| `fleet-cayenne-interior.jpg` | 720×540 | Premium 5-seat SUV interior inset | `2007 Porsche Cayenne interior.jpg` — Adrià garcía / Wikimedia Commons, CC BY-SA 2.0 (cropped) |
| `fleet-denza-d9-interior.jpg` | 720×540 | Premium 7-seat MPV interior inset | `2024 Denza D9 interior.jpg` — User3204 / Wikimedia Commons, CC BY-SA 4.0 (cropped) |

## Not used

`zheduo.jpg` is in the folder and referenced by nothing. It is kept because the
Zheduo pass crossing at 4,298m is worth having when a route page needs it, and
deleting a library file that no page happens to use yet is a smaller mistake
than re-shooting it.

## Notes

- 站点照片应体现真实行程地理 —— 不要用其他地区的图（一张大理行程配甘孜草原是地理错误）
- 首屏只有第一张 hero 图是 eager 加载的，其余懒加载；换图后确认首屏体积
- 所有图片在 `/images` 下直接访问，无 CDN 重写；`?v=` 查询串用于缓存失效

