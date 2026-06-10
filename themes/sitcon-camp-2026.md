---
name: SITCON Camp 2026
description: Sparse warm-white slides with black type, flat lime and blue highlight bars, and square photo cards.
mode: light
---

# SITCON Camp 2026

## Palette

| Role | Value | Notes |
| --- | --- | --- |
| bg | `#f9f5ef` | warm off-white canvas |
| text | `#24272d` | primary black-charcoal text |
| accent | `#b0d34b` | lime title highlight |
| muted | `#777777` | secondary labels and roles |
| blue | `#60a6d5` | subtitle highlight, rules, and image shadows |
| orange | `#f69876` | occasional secondary highlight |
| white | `#ffffff` | image frames |

## Typography

- Display font: `"LINE Seed TW", "LINE Seed Sans TC", "Noto Sans TC", Arial, sans-serif`.
- Font source: copy the bundled files from `@assets/fonts/sitcon-camp-2026/` and register all required weights:

```tsx
const lineSeedThin = new URL('@assets/fonts/sitcon-camp-2026/LINESeedTW_OTF_Th.woff2', import.meta.url).href;
const lineSeedRegular = new URL('@assets/fonts/sitcon-camp-2026/LINESeedTW_OTF_Rg.woff2', import.meta.url).href;
const lineSeedBold = new URL('@assets/fonts/sitcon-camp-2026/LINESeedTW_OTF_Bd.woff2', import.meta.url).href;
const lineSeedExtraBold = new URL('@assets/fonts/sitcon-camp-2026/LINESeedTW_OTF_Eb.woff2', import.meta.url).href;

const ThemeFonts = () => (
  <style>{`
    @font-face {
      font-family: "LINE Seed TW";
      src: url("${lineSeedThin}") format("woff2");
      font-weight: 300;
      font-style: normal;
      font-display: swap;
    }
    @font-face {
      font-family: "LINE Seed TW";
      src: url("${lineSeedRegular}") format("woff2");
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }
    @font-face {
      font-family: "LINE Seed TW";
      src: url("${lineSeedBold}") format("woff2");
      font-weight: 700;
      font-style: normal;
      font-display: swap;
    }
    @font-face {
      font-family: "LINE Seed TW";
      src: url("${lineSeedExtraBold}") format("woff2");
      font-weight: 800 900;
      font-style: normal;
      font-display: swap;
    }
  `}</style>
);
```

- Render `<ThemeFonts />` once on every page so exported and previewed slides do not depend on fonts installed in the browser or operating system.
- All text uses LINE Seed TW ExtraBold at weight 800–900.
- Type-scale overrides:
  - Cover title: 132 px for Latin.
  - Section heading: 76–92 px for Chinese.
  - Page heading: 64–76 px.
  - Body text: 34–40 px.
  - Name / label: 27–32 px.
  - Caption: 22–25 px.

## Layout

- Canvas: 1920 × 1080, always `#f9f5ef`.
- No footer, page number, logo lockup, border, or persistent chrome.
- Content padding: 104 px from the left and right; 96–112 px from the top.
- Alignment: sparse, left-aligned, and deliberately asymmetric.
- Cover alignment: center the combined title and subtitle group horizontally and vertically on the canvas.
- All visible text uses the scoped `CampText` component. Its background is part of the component box, so text and highlight never drift apart.
- Use one `CampText` per visual line. Never place `<br />` inside it; separate lines need separate background blocks.
- Blue bars are used as horizontal structure for schedules, lists, and subtitle highlights. Keep them square-cornered.
- Use large empty areas. Do not fill the canvas with cards or decoration.
- Photos are square or near-square, surrounded by a 10–14 px white frame with a 10–12 px blue shadow offset to the right and bottom.
- Team pages use simple portrait grids. Names sit below the portraits or to their right; roles are lighter gray and use `#` prefixes.

## Fixed components

These are paste-ready. Copy them verbatim into a slide that uses this theme.

### Title

```tsx
const font = '"LINE Seed TW", "LINE Seed Sans TC", "Noto Sans TC", Arial, sans-serif';

type CampTextVariant = 'title' | 'section' | 'label' | 'body' | 'name' | 'role';

const textVariants: Record<
  CampTextVariant,
  {
    tag: 'h1' | 'h2' | 'div' | 'p';
    fontSize: number;
    fontWeight: number;
    lineHeight: number;
    letterSpacing?: string;
    background: string;
    block: {
      left: number;
      right: number;
      bottom: number;
      height: number;
    };
  }
> = {
  title: { tag: 'h1', fontSize: 132, fontWeight: 900, lineHeight: 1, letterSpacing: '-0.035em', background: '#b0d34b', block: { left: -18, right: -28, bottom: 8, height: 54 } },
  section: { tag: 'h2', fontSize: 76, fontWeight: 800, lineHeight: 1, background: '#b0d34b', block: { left: 10, right: -18, bottom: 2, height: 38 } },
  label: { tag: 'div', fontSize: 42, fontWeight: 800, lineHeight: 1, background: '#60a6d5', block: { left: 12, right: -18, bottom: -2, height: 34 } },
  body: { tag: 'p', fontSize: 38, fontWeight: 800, lineHeight: 1.55, background: '#60a6d5', block: { left: -10, right: -24, bottom: 5, height: 34 } },
  name: { tag: 'div', fontSize: 45, fontWeight: 800, lineHeight: 1, background: '#b0d34b', block: { left: 8, right: -14, bottom: 0, height: 25 } },
  role: { tag: 'div', fontSize: 31, fontWeight: 800, lineHeight: 1, background: '#60a6d5', block: { left: 8, right: -14, bottom: -1, height: 22 } },
};

const CampText = ({
  children,
  variant = 'body',
  background,
}: {
  children: React.ReactNode;
  variant?: CampTextVariant;
  background?: string;
}) => {
  const preset = textVariants[variant];
  const Tag = preset.tag;

  return (
    <div style={{ position: 'relative', width: 'fit-content', maxWidth: '100%' }}>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: preset.block.left,
          right: preset.block.right,
          bottom: preset.block.bottom,
          height: preset.block.height,
          background: background ?? preset.background,
        }}
      />
      <Tag
        style={{
          position: 'relative',
          display: 'block',
          width: 'fit-content',
          maxWidth: '100%',
          margin: 0,
          color: '#24272d',
          fontFamily: font,
          fontSize: preset.fontSize,
          fontWeight: preset.fontWeight,
          lineHeight: preset.lineHeight,
          letterSpacing: preset.letterSpacing,
        }}
      >
        {children}
      </Tag>
    </div>
  );
};

const Title = ({ children }: { children: React.ReactNode }) => (
  <CampText variant="title">{children}</CampText>
);
```

For multi-line copy, compose separate components:

```tsx
<CampText variant="body">掌握營隊整體籌備進度，主持核心討論與決策，</CampText>
<div style={{ marginTop: 10 }}>
  <CampText variant="body">協調各組之間的溝通與合作。</CampText>
</div>
```

### Footer

This theme has no footer. Do not render page numbers, deck names, logos, or persistent bottom bars.

### Eyebrow / accents

Use `<CampText variant="label">…</CampText>`. Override only the block color with the optional `background` prop.

## Motion

- Philosophy: static — match the source deck's plain presentation layout.
- If a reveal is necessary, use only a short opacity fade. Do not animate bars, portraits, shadows, or page furniture.

## Aesthetic

Minimal community presentation design taken directly from the supplied SITCON Camp 2026 deck: warm off-white background, black text, simple rectangular lime and blue highlights, long blue rules, and unrounded portrait frames with blue offset shadows. The deck feels informal and handmade through imperfect bar widths, mixed light Chinese and bold Latin typography, and generous unused space. Avoid footers, page numbers, dark panels, rounded cards, gradients, outlines, pills, icons, dense grids, and decorative interface elements.

## Example usage

```tsx
const Cover: Page = () => (
  <div
    style={{
      width: '100%',
      height: '100%',
      position: 'relative',
      background: '#f9f5ef',
      color: '#24272d',
      fontFamily: '"LINE Seed TW", "LINE Seed Sans TC", "Noto Sans TC", Arial, sans-serif',
      display: 'grid',
      placeItems: 'center',
    }}
  >
    <ThemeFonts />
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transform: 'translateY(-18px)' }}>
      <Title>SITCON Camp 2026</Title>
      <div style={{ marginTop: 66 }}>
        <CampText variant="label">工人相見歡</CampText>
      </div>
    </div>
  </div>
);
```
