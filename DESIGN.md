# Sucre Bushworks — design notes

**Audience:** Kenyan campers and first-timers who plan by WhatsApp, mostly on a phone.

**Concept:** A field guide, not a shop. Big photos, one serif voice, lots of room. Nothing is charged online; everything ends in a WhatsApp message.

## Palette (kept from the original brand)
| Name | Hex | Use |
|---|---|---|
| Forest black | #0B1A12 | Dark bands, footer |
| Jungle green | #143626 | Cards, CTA panel, theme colour |
| Moss | #3D5A40 | Secondary surfaces |
| Warm sand | #E9E2D0 | Alternate sections |
| Surface light | #F4F0E6 | Page background |
| Campfire orange | #E8803A | Buttons, accents on dark |
| Ember | #A24E17 | Orange text on light (passes 4.5:1) |

## Type
- Display: DM Serif Display, sentence case, tight (-0.02em), balanced wrapping.
- Body/UI: Manrope, 16px base, labels no smaller than 12px.

## Wireframe (home)
```
[badge  Sucre Bushworks     Gear Campsites Trips Journal About   basket  WhatsApp]
| Fun in the *wild*            |  tall photo          |
| copy + 2 buttons             |  [trip card overlay] |
[ forest band: Where to next?  | looking for | where | Search ]
| Start with what you need: 1 large photo + 2 stacked photos |
[ sand: Gear list (2 cols)  + 3 product cards ]
| Campsites: 1 featured + row list |
[ dark: Guided trips as rows ]
| Journal: featured + text rows |
[ sand: How planning works (definition list) ]
[ green CTA panel ]  [ footer ]
```

## Signature element
The round Sucre badge is the favicon and the nav mark, plus the italic orange word in each big headline.

## Decisions
- Removed the 288px filter sidebar; listings use a search bar, filter pills and a full-width grid.
- Removed the fake "Features"/"Tags" checkboxes that did nothing.
- Favicon is now a square mark (the old one was a wide canvas squeezed into a square).
- No ALL-CAPS tracked labels, no number eyebrows.

## TODO(Lenny)
- Footer social links point to /coming-soon. Add the real URLs.
