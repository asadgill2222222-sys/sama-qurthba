# Reflected light

## Palette refinement · 12 Dec 2026

The curves of a basin, a pendant and a round mirror appear again in the loop of the SQ monogram, the tail of Forum’s Q and the oval photographs at the start of each story. Straight-edged photographs keep the entire fitting visible in the buying guides. The narrow mobile drawer groups the three ranges beneath Services. A second group leads to practical guides, followed by shop information.

Forum carries the inscription, titles and wordmark. Albert Sans at weight 475 carries the reading text and controls. Both are local Latin subsets. The only moving parts are the menu and small interaction cues. Reduced motion turns off the transitions.

The colour update preserves the eleven pages, written content, photography, crops, type sizes, spacing and the 21st.dev Big Wordmark footer. The stone contact area leads into a charcoal footer. A detail section directly before the contact area stays on porcelain to separate it from the contact links.

| Colour | Token value | Role |
|---|---|---|
| Warm porcelain | #FAF8F5 | Page, scrolled header and light text |
| Soft stone | #EFECE6 | Menu drawer, alternate detail panels and Talk to us |
| Charcoal | #1E242B | Main text, product and inspiration bands, footer, buttons, browser theme and fades |
| Warm brass | #9A7448 | Fine lines, link underlines, focus outlines and phone rims |
| Dark brass | #856038 | Links, current menu entry and button hover |
| Light brass | #C9A675 | Footer labels, links and small marks on charcoal |
| Neutral rule | #D8D2C8 | FAQ dividers and presentation shading |

The top fade still ends at 80px with its intermediate stop at 54px. The lower fade starts at the copy area and reaches the intermediate stop at 76px. Both retain the original 68% and 92% opacities. The image between them is unfiltered. The share card, device frames and presentation sheets use the same palette. The packaged site defines these colours in `:root` in `site.css`.

## WCAG contrast · 12 Dec 2026

Ratios use linearised sRGB relative luminance. Every informative pair meets 4.5∶1, including large text.

| Foreground | Background | Ratio | Use |
|---|---|---:|---|
| Charcoal #1E242B | Porcelain #FAF8F5 | 14.76∶1 | Body, headings, process text, scrolled navigation, FAQ, skip link and ideas link |
| Charcoal #1E242B | Stone #EFECE6 | 13.27∶1 | Drawer, detail bands, Talk to us, phone, Maps and reviews |
| Dark brass #856038 | Porcelain #FAF8F5 | 5.31∶1 | Story and directions links, FAQ hover |
| Dark brass #856038 | Stone #EFECE6 | 4.78∶1 | Active drawer item and detail links |
| Porcelain #FAF8F5 | Charcoal #1E242B | 14.76∶1 | Dark sections, button text and floating icon, footer name, links and address, dark slide titles and share preview |
| Porcelain #FAF8F5 | Dark brass #856038 | 5.31∶1 | WhatsApp button and floating icon on hover |
| Light brass #C9A675 | Charcoal #1E242B | 6.85∶1 | Scope link, range hover, footer labels, favicon and share location |
| Charcoal #1E242B | Neutral rule #D8D2C8 | 10.41∶1 | Darkest base stop in the light slide gradient before the device shadow |

The large fading footer inscription is decorative and hidden from assistive technology. The full brand name appears directly above it in opaque porcelain. The header wordmark uses charcoal on porcelain after the hero.

The hero name, subtitle, story link, menu and wordmark use porcelain over the photograph. The local reports in `qa/reports/hero-contrast.md` and `qa/reports/hero-brightness.md` record contrast at each viewport and compare pixels outside both fades.

The brass accent #9A7448 is reserved for lines, rims and focus outlines. It measures 3.99∶1 on porcelain, 3.59∶1 on stone, 3.70∶1 on charcoal. Neutral rules are decorative. Neither line colour carries text.

### Porcelain on photography

Each minimum is taken independently across the seven widths.

| Element | Samples | Lowest P95 | Lowest at brightest pixel |
|---|---:|---:|---:|
| Header name and monogram | 77 | 5.781∶1 | 5.137∶1 |
| Menu | 77 | 5.876∶1 | 5.137∶1 |
| Title | 77 | 5.788∶1 | 5.062∶1 |
| Home trade name | 7 | 7.264∶1 | 6.710∶1 |
| Subtitle | 77 | 7.896∶1 | 7.276∶1 |
| Story link | 7 | 9.940∶1 | 9.517∶1 |

### Slide titles

These minimum ratios include the phone shadow. Each sample covers the entire title rectangle before the lettering is drawn.

- Charcoal on stone gradient measures at least 9.57∶1.
- Porcelain on charcoal measures at least 14.76∶1.

## Crops

The Home photograph changes from hero-mobile to hero-wide when the viewport is at least as wide as it is tall. The heater is framed at 30% vertically, showers and the pendant display at 21%, and the dining nook at 37%. Other covers use the centre. The original aspect ratios drive responsive WebP sizes. The customer’s phone is cropped to the lower counter to remove background faces. Process frames stay 4∶5. The image columns below give slot names in reading order.

28 of 32 supplied images appear. Four side views show faces and draw attention away from the fittings. These are step-share, step-choice (the step-choose slot), step-demo and step-pack. The last could also imply a packing service. The customer in step-choice is the only Emirati subject in the set. None of these four appears on the pages. Images are supplied illustrations of products and styles.

## Reference key

Each row links to a site and a component. The component column describes the part adapted. The only fetched code was the supplied MIT footer reference, id 46554. The other references informed the design and were implemented locally. All 17 reference URLs returned HTTP 200 on 12 December 2026.

## Home

[index.html](index.html)

| Section | Awwwards | Component | Code fetched | Photographs |
|---|---|---|---|---|
| Header and menu | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [directional-menu](https://21st.dev/@hyperiux/components/directional-menu) (side drawer) | No. Design followed, coded fresh |  |
| Sama Qurthba Electrical & Sanitary Ware | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [hero-12](https://21st.dev/@felipemenezes098/components/hero-12) (photo and inscription) | No. Design followed, coded fresh | hero-mobile / hero-wide |
| A small part of a room | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [about-3](https://21st.dev/@shadcnblockscom/components/about-3) (portrait and story) | No. Design followed, coded fresh | detail-1 |
| What we supply | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [service-card](https://21st.dev/@lavikatiyar/components/service-card) (linked service photographs) | No. Design followed, coded fresh | elec-switches, svc-sanitary, svc-heaters |
| Two bowls, one counter | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [features-8](https://21st.dev/@meschacirung/components/features-8) (round detail study) | No. Design followed, coded fresh | step-compare |
| Style inspiration | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [gallery-4](https://21st.dev/@olewandowski1/components/gallery-4) (offset image pairs) | No. Design followed, coded fresh | gallery-4, gallery-3 |
| More room ideas | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [cta-06](https://21st.dev/@shadcnui-blocks/components/cta-06) (ideas link) | No. Design followed, coded fresh |  |
| Talk to us | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [multi-button](https://21st.dev/@lucasbassetti/components/multi-button) (contact actions) | No. Design followed, coded fresh |  |
| WhatsApp shortcut | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [pop-button](https://21st.dev/@tom_ui/components/pop-button) (floating action) | No. Design followed, coded fresh |  |
| Footer | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) (responsive folded navigation and fading name) | Yes |  |

## Services

[services.html](services.html)

| Section | Awwwards | Component | Code fetched | Photographs |
|---|---|---|---|---|
| Header and menu | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [directional-menu](https://21st.dev/@hyperiux/components/directional-menu) (side drawer) | No. Design followed, coded fresh |  |
| Services | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [hero-12](https://21st.dev/@felipemenezes098/components/hero-12) (photo and inscription) | No. Design followed, coded fresh | elec-lighting |
| What we supply | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [service-card](https://21st.dev/@lavikatiyar/components/service-card) (linked service photographs) | No. Design followed, coded fresh | elec-switches, svc-sanitary, svc-heaters |
| When you have a photo | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [about-3](https://21st.dev/@shadcnblockscom/components/about-3) (portrait and story) | No. Design followed, coded fresh | step-message |
| Common questions | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [a11y-accordion](https://21st.dev/@a11ypros/components/a11y-accordion) (keyboard disclosures) | No. Design followed, coded fresh |  |
| Talk to us | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [multi-button](https://21st.dev/@lucasbassetti/components/multi-button) (contact actions) | No. Design followed, coded fresh |  |
| WhatsApp shortcut | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [pop-button](https://21st.dev/@tom_ui/components/pop-button) (floating action) | No. Design followed, coded fresh |  |
| Footer | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) (responsive folded navigation and fading name) | Yes |  |

## Electrical supplies

[services/electrical-supplies.html](services/electrical-supplies.html)

| Section | Awwwards | Component | Code fetched | Photographs |
|---|---|---|---|---|
| Header and menu | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [directional-menu](https://21st.dev/@hyperiux/components/directional-menu) (side drawer) | No. Design followed, coded fresh |  |
| Electrical supplies | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [hero-12](https://21st.dev/@felipemenezes098/components/hero-12) (photo and inscription) | No. Design followed, coded fresh | elec-cable |
| The switch by the door | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [about-3](https://21st.dev/@shadcnblockscom/components/about-3) (portrait and story) | No. Design followed, coded fresh | gallery-2 |
| Switches, sockets and lighting | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [feature-73](https://21st.dev/@shadcnblockscom/components/feature-73) (scope and explanation) | No. Design followed, coded fresh |  |
| What to send | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [how-it-works](https://21st.dev/@chamaac/components/how-it-works) (alternating illustrated sequence) | No. Design followed, coded fresh | elec-switches, elec-lighting, svc-electrical |
| What sits behind the plate | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [features-8](https://21st.dev/@meschacirung/components/features-8) (round detail study) | No. Design followed, coded fresh | elec-boxes |
| Who it’s for | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [feature-with-advantages](https://21st.dev/@tommyjepsen/components/feature-with-advantages) (audience and use) | No. Design followed, coded fresh |  |
| Common questions | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [a11y-accordion](https://21st.dev/@a11ypros/components/a11y-accordion) (keyboard disclosures) | No. Design followed, coded fresh |  |
| Send your electrical list | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [cta-06](https://21st.dev/@shadcnui-blocks/components/cta-06) (direct enquiry) | No. Design followed, coded fresh |  |
| Talk to us | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [multi-button](https://21st.dev/@lucasbassetti/components/multi-button) (contact actions) | No. Design followed, coded fresh |  |
| WhatsApp shortcut | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [pop-button](https://21st.dev/@tom_ui/components/pop-button) (floating action) | No. Design followed, coded fresh |  |
| Footer | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) (responsive folded navigation and fading name) | Yes |  |

## Sanitaryware & bathrooms

[services/sanitaryware-bathrooms.html](services/sanitaryware-bathrooms.html)

| Section | Awwwards | Component | Code fetched | Photographs |
|---|---|---|---|---|
| Header and menu | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [directional-menu](https://21st.dev/@hyperiux/components/directional-menu) (side drawer) | No. Design followed, coded fresh |  |
| Sanitaryware & bathrooms | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [hero-12](https://21st.dev/@felipemenezes098/components/hero-12) (photo and inscription) | No. Design followed, coded fresh | san-taps |
| Where the water lands | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [about-3](https://21st.dev/@shadcnblockscom/components/about-3) (portrait and story) | No. Design followed, coded fresh | svc-sanitary |
| From basin to shower | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [feature-73](https://21st.dev/@shadcnblockscom/components/feature-73) (scope and explanation) | No. Design followed, coded fresh |  |
| What to send | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [how-it-works](https://21st.dev/@chamaac/components/how-it-works) (alternating illustrated sequence) | No. Design followed, coded fresh | guide-measure, san-basins, detail-1 |
| Space in front | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [features-8](https://21st.dev/@meschacirung/components/features-8) (round detail study) | No. Design followed, coded fresh | san-toilets |
| Who it’s for | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [feature-with-advantages](https://21st.dev/@tommyjepsen/components/feature-with-advantages) (audience and use) | No. Design followed, coded fresh |  |
| Common questions | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [a11y-accordion](https://21st.dev/@a11ypros/components/a11y-accordion) (keyboard disclosures) | No. Design followed, coded fresh |  |
| Ask about bathroom fittings | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [cta-06](https://21st.dev/@shadcnui-blocks/components/cta-06) (direct enquiry) | No. Design followed, coded fresh |  |
| Talk to us | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [multi-button](https://21st.dev/@lucasbassetti/components/multi-button) (contact actions) | No. Design followed, coded fresh |  |
| WhatsApp shortcut | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [pop-button](https://21st.dev/@tom_ui/components/pop-button) (floating action) | No. Design followed, coded fresh |  |
| Footer | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) (responsive folded navigation and fading name) | Yes |  |

## Water heaters

[services/water-heaters.html](services/water-heaters.html)

| Section | Awwwards | Component | Code fetched | Photographs |
|---|---|---|---|---|
| Header and menu | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [directional-menu](https://21st.dev/@hyperiux/components/directional-menu) (side drawer) | No. Design followed, coded fresh |  |
| Water heaters | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [hero-12](https://21st.dev/@felipemenezes098/components/hero-12) (photo and inscription) | No. Design followed, coded fresh | heater-wall |
| The space above the sink | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [about-3](https://21st.dev/@shadcnblockscom/components/about-3) (portrait and story) | No. Design followed, coded fresh | about-shop |
| Water heater enquiries | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [feature-73](https://21st.dev/@shadcnblockscom/components/feature-73) (scope and explanation) | No. Design followed, coded fresh |  |
| What to send | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [how-it-works](https://21st.dev/@chamaac/components/how-it-works) (alternating illustrated sequence) | No. Design followed, coded fresh | svc-heaters, heater-fittings, step-followup |
| A wider view of the wall | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [features-8](https://21st.dev/@meschacirung/components/features-8) (round detail study) | No. Design followed, coded fresh | closing |
| Who it’s for | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [feature-with-advantages](https://21st.dev/@tommyjepsen/components/feature-with-advantages) (audience and use) | No. Design followed, coded fresh |  |
| Common questions | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [a11y-accordion](https://21st.dev/@a11ypros/components/a11y-accordion) (keyboard disclosures) | No. Design followed, coded fresh |  |
| Ask about a water heater | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [cta-06](https://21st.dev/@shadcnui-blocks/components/cta-06) (direct enquiry) | No. Design followed, coded fresh |  |
| Talk to us | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [multi-button](https://21st.dev/@lucasbassetti/components/multi-button) (contact actions) | No. Design followed, coded fresh |  |
| WhatsApp shortcut | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [pop-button](https://21st.dev/@tom_ui/components/pop-button) (floating action) | No. Design followed, coded fresh |  |
| Footer | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) (responsive folded navigation and fading name) | Yes |  |

## How it works

[how-it-works.html](how-it-works.html)

| Section | Awwwards | Component | Code fetched | Photographs |
|---|---|---|---|---|
| Header and menu | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [directional-menu](https://21st.dev/@hyperiux/components/directional-menu) (side drawer) | No. Design followed, coded fresh |  |
| How it works | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [hero-12](https://21st.dev/@felipemenezes098/components/hero-12) (photo and inscription) | No. Design followed, coded fresh | elec-switches |
| At the counter and on WhatsApp | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [how-it-works](https://21st.dev/@chamaac/components/how-it-works) (alternating illustrated sequence) | No. Design followed, coded fresh | step-message, step-shelf, step-compare, step-followup |
| When a switch has no name | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [features-8](https://21st.dev/@meschacirung/components/features-8) (round detail study) | No. Design followed, coded fresh | detail-2 |
| Talk to us | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [multi-button](https://21st.dev/@lucasbassetti/components/multi-button) (contact actions) | No. Design followed, coded fresh |  |
| WhatsApp shortcut | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [pop-button](https://21st.dev/@tom_ui/components/pop-button) (floating action) | No. Design followed, coded fresh |  |
| Footer | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) (responsive folded navigation and fading name) | Yes |  |

## Choosing well

[choosing-well.html](choosing-well.html)

| Section | Awwwards | Component | Code fetched | Photographs |
|---|---|---|---|---|
| Header and menu | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [directional-menu](https://21st.dev/@hyperiux/components/directional-menu) (side drawer) | No. Design followed, coded fresh |  |
| Choosing well | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [hero-12](https://21st.dev/@felipemenezes098/components/hero-12) (photo and inscription) | No. Design followed, coded fresh | san-showers |
| A closer look at fit | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [how-it-works](https://21st.dev/@chamaac/components/how-it-works) (alternating illustrated sequence) | No. Design followed, coded fresh | guide-measure, detail-1, detail-2 |
| Look at the light after dark | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [features-8](https://21st.dev/@meschacirung/components/features-8) (round detail study) | No. Design followed, coded fresh | gallery-2 |
| Talk to us | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [multi-button](https://21st.dev/@lucasbassetti/components/multi-button) (contact actions) | No. Design followed, coded fresh |  |
| WhatsApp shortcut | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [pop-button](https://21st.dev/@tom_ui/components/pop-button) (floating action) | No. Design followed, coded fresh |  |
| Footer | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) (responsive folded navigation and fading name) | Yes |  |

## Bathroom & lighting ideas

[bathroom-lighting-ideas.html](bathroom-lighting-ideas.html)

| Section | Awwwards | Component | Code fetched | Photographs |
|---|---|---|---|---|
| Header and menu | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [directional-menu](https://21st.dev/@hyperiux/components/directional-menu) (side drawer) | No. Design followed, coded fresh |  |
| Bathroom & lighting ideas | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [hero-12](https://21st.dev/@felipemenezes098/components/hero-12) (photo and inscription) | No. Design followed, coded fresh | gallery-2 |
| Style inspiration | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [gallery-4](https://21st.dev/@olewandowski1/components/gallery-4) (offset image pairs) | No. Design followed, coded fresh | gallery-1, gallery-4, gallery-3, elec-lighting |
| Which shape suits your counter? | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [features-8](https://21st.dev/@meschacirung/components/features-8) (round detail study) | No. Design followed, coded fresh | san-basins |
| Talk to us | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [multi-button](https://21st.dev/@lucasbassetti/components/multi-button) (contact actions) | No. Design followed, coded fresh |  |
| WhatsApp shortcut | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [pop-button](https://21st.dev/@tom_ui/components/pop-button) (floating action) | No. Design followed, coded fresh |  |
| Footer | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) (responsive folded navigation and fading name) | Yes |  |

## About

[about.html](about.html)

| Section | Awwwards | Component | Code fetched | Photographs |
|---|---|---|---|---|
| Header and menu | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [directional-menu](https://21st.dev/@hyperiux/components/directional-menu) (side drawer) | No. Design followed, coded fresh |  |
| About | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [hero-12](https://21st.dev/@felipemenezes098/components/hero-12) (photo and inscription) | No. Design followed, coded fresh | about-shop |
| The shop in Samnan | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [about-3](https://21st.dev/@shadcnblockscom/components/about-3) (portrait and story) | No. Design followed, coded fresh | step-compare |
| It starts with what stays | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [feature-73](https://21st.dev/@shadcnblockscom/components/feature-73) (scope and explanation) | No. Design followed, coded fresh |  |
| From home to the counter | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [features-8](https://21st.dev/@meschacirung/components/features-8) (round detail study) | No. Design followed, coded fresh | step-shelf |
| Talk to us | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [multi-button](https://21st.dev/@lucasbassetti/components/multi-button) (contact actions) | No. Design followed, coded fresh |  |
| WhatsApp shortcut | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [pop-button](https://21st.dev/@tom_ui/components/pop-button) (floating action) | No. Design followed, coded fresh |  |
| Footer | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) (responsive folded navigation and fading name) | Yes |  |

## FAQ & booking

[faq.html](faq.html)

| Section | Awwwards | Component | Code fetched | Photographs |
|---|---|---|---|---|
| Header and menu | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [directional-menu](https://21st.dev/@hyperiux/components/directional-menu) (side drawer) | No. Design followed, coded fresh |  |
| FAQ & booking | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [hero-12](https://21st.dev/@felipemenezes098/components/hero-12) (photo and inscription) | No. Design followed, coded fresh | detail-1 |
| Common questions | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [a11y-accordion](https://21st.dev/@a11ypros/components/a11y-accordion) (keyboard disclosures) | No. Design followed, coded fresh |  |
| Arrange a visit | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [features-8](https://21st.dev/@meschacirung/components/features-8) (round detail study) | No. Design followed, coded fresh | step-followup |
| Talk to us | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [multi-button](https://21st.dev/@lucasbassetti/components/multi-button) (contact actions) | No. Design followed, coded fresh |  |
| WhatsApp shortcut | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [pop-button](https://21st.dev/@tom_ui/components/pop-button) (floating action) | No. Design followed, coded fresh |  |
| Footer | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) (responsive folded navigation and fading name) | Yes |  |

## Contact

[contact.html](contact.html)

| Section | Awwwards | Component | Code fetched | Photographs |
|---|---|---|---|---|
| Header and menu | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [directional-menu](https://21st.dev/@hyperiux/components/directional-menu) (side drawer) | No. Design followed, coded fresh |  |
| Contact | [IFI Lighting Design](https://www.awwwards.com/sites/ifi-lighting-design) | [hero-12](https://21st.dev/@felipemenezes098/components/hero-12) (photo and inscription) | No. Design followed, coded fresh | closing |
| Al Wasit Street, Samnan, Sharjah | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [about-3](https://21st.dev/@shadcnblockscom/components/about-3) (portrait and story) | No. Design followed, coded fresh | about-shop |
| Before you come in | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [feature-73](https://21st.dev/@shadcnblockscom/components/feature-73) (scope and explanation) | No. Design followed, coded fresh |  |
| Talk to us | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [multi-button](https://21st.dev/@lucasbassetti/components/multi-button) (contact actions) | No. Design followed, coded fresh |  |
| WhatsApp shortcut | [Meteor Lighting](https://www.awwwards.com/sites/meteor-lighting) | [pop-button](https://21st.dev/@tom_ui/components/pop-button) (floating action) | No. Design followed, coded fresh |  |
| Footer | [Zest Bathrooms & Kitchens](https://www.awwwards.com/sites/zest-bathrooms-kitchens) | [wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) (responsive folded navigation and fading name) | Yes |  |
