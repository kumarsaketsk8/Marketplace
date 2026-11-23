# PineOne visual reference library

Source: [Agent marketplace — Campaign Analyzer Agent web designs](https://www.figma.com/design/bfAvR3Gc45jZBsx1dbAise/Agent-marketplace?node-id=368-4797). Use this reference for the visual quality, layout and patterns of future Marketplace prototypes.

## Observed foundations

- Inter typography; page title 24px/32px semibold, section title 18px/28px medium, body 14px/20px, card title 16px/24px, status text 12px/16px.
- Warm neutral shell `#f3f3f2`, white content surfaces, subtle surface `#f8f8f6`, muted surface `#f4f4f0`, border `#e8e8e3`, card border `#f0f0f0`, primary text `#0c0c09`, secondary text `#7c7c67`.
- 12px outer shell spacing, 232px desktop sidebar, 12px shell gutter and 20px content padding in the inspected 1440px desktop frame. Use responsive layouts instead of fixing the desktop canvas dimensions.
- Cards use a 1px border, 18px radius, 12px padding and 12px internal gap; two-column cards have a 20px gutter in the reference.
- Compact controls: 32px buttons and search, 8–10px radii; segmented controls have a muted background and white selected state. Status pills are 24px high and fully rounded.
- Use a restrained, operational visual style: sparse shadows, clear hierarchy, generous white space, and small contextual status indicators.

## Reusable components

`components.jsx` provides initial `Button`, `Card`, `SearchField`, `SegmentedControl`, and `StatusPill` primitives. These are starter adaptations of the inspected states, not a complete Figma component library. Supply a label to `SegmentedControl` and use a suitable label for `SearchField`. Apply the tokens through `src/styles/index.css`.

The exact Inter font files, wordmark, artwork and icons are not included. The reference uses Inter; install or provide the approved font locally before claiming pixel-level parity. The search icon is a provisional generic icon, not a Figma asset. Hover, disabled, error, mobile and other variants require further reference inspection and validation. The library has not yet been visually compared in a rendered component showcase.
