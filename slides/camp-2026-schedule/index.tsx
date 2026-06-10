import type { DesignSystem, Page, SlideMeta } from "@open-slide/core";
import type { ReactNode } from "react";

// ─── Panel-tweakable design tokens ────────────────────────────────────────────
// Edit live from the Design panel; consumed via `var(--osd-*)` in inline styles.
export const design: DesignSystem = {
  palette: {
    bg: "#f9f5ef",
    text: "#24272d",
    accent: "#b0d34b",
  },
  fonts: {
    display:
      '"LINE Seed TW", "LINE Seed Sans TC", "Noto Sans TC", Arial, sans-serif',
    body: '"LINE Seed TW", "LINE Seed Sans TC", "Noto Sans TC", Arial, sans-serif',
  },
  typeScale: {
    hero: 132,
    body: 56,
  },
  radius: 0,
};

const font =
  '"LINE Seed TW", "LINE Seed Sans TC", "Noto Sans TC", Arial, sans-serif';

// Theme-specific colors outside the DesignSystem shape
const blue = "#60a6d5";
const orange = "#f69876";

// Register web fonts from assets
const lineSeedThin = new URL(
  "@assets/fonts/sitcon-camp-2026/LINESeedTW_OTF_Th.woff2",
  import.meta.url,
).href;
const lineSeedRegular = new URL(
  "@assets/fonts/sitcon-camp-2026/LINESeedTW_OTF_Rg.woff2",
  import.meta.url,
).href;
const lineSeedBold = new URL(
  "@assets/fonts/sitcon-camp-2026/LINESeedTW_OTF_Bd.woff2",
  import.meta.url,
).href;
const lineSeedExtraBold = new URL(
  "@assets/fonts/sitcon-camp-2026/LINESeedTW_OTF_Eb.woff2",
  import.meta.url,
).href;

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

// CampText implementation from sitcon-camp-2026 theme
type CampTextVariant = "title" | "section" | "label" | "body" | "role";

const textVariants: Record<
  CampTextVariant,
  {
    tag: "h1" | "h2" | "div" | "p";
    fontSize: number | string;
    fontWeight: number;
    lineHeight: number;
    letterSpacing?: string;
    background: string;
  }
> = {
  title: {
    tag: "h1",
    fontSize: "var(--osd-size-hero)",
    fontWeight: 900,
    lineHeight: 1,
    letterSpacing: "-0.035em",
    background: "var(--osd-accent)",
  },
  section: {
    tag: "h2",
    fontSize: 76,
    fontWeight: 800,
    lineHeight: 1,
    background: "var(--osd-accent)",
  },
  label: {
    tag: "div",
    fontSize: 42,
    fontWeight: 800,
    lineHeight: 1,
    background: blue,
  },
  body: {
    tag: "p",
    fontSize: "var(--osd-size-body)",
    fontWeight: 800,
    lineHeight: 1.55,
    background: blue,
  },
  role: {
    tag: "div",
    fontSize: 42,
    fontWeight: 800,
    lineHeight: 1,
    background: blue,
  },
};

const CampText = ({
  children,
  variant = "body",
  background,
}: {
  children: ReactNode;
  variant?: CampTextVariant;
  background?: string;
}) => {
  const preset = textVariants[variant];
  const Tag = preset.tag;

  return (
    <div
      style={{
        position: "relative",
        width: "fit-content",
        maxWidth: "100%",
        fontSize: preset.fontSize,
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "0.18em",
          right: "-0.4em",
          bottom: "0.08em",
          height: "0.7em",
          background: background ?? preset.background,
        }}
      />
      <Tag
        style={{
          position: "relative",
          display: "block",
          width: "fit-content",
          maxWidth: "100%",
          margin: 0,
          color: "var(--osd-text)",
          fontFamily: font,
          fontSize: "inherit",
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

// Reusable slide wrapper layout
const SlideLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        background: "var(--osd-bg)",
        color: "var(--osd-text)",
        fontFamily: "var(--osd-font-body)",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      <ThemeFonts />
      {children}
    </div>
  );
};

// Reusable event layout templates
const EventTitlePage = ({
  eventNum,
  title,
  time,
}: {
  eventNum: string;
  title: string;
  time: string;
}) => (
  <SlideLayout>
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingLeft: 104,
        paddingRight: 104,
        height: "100%",
      }}
    >
      <div style={{ marginBottom: 32 }}>
        <CampText variant="label" background={blue}>
          {eventNum}
        </CampText>
      </div>
      <CampText variant="title">{title}</CampText>
      <div style={{ marginTop: 48 }}>
        <CampText variant="role" background={orange}>
          {time}
        </CampText>
      </div>
    </div>
  </SlideLayout>
);

// ─── Slide Pages ─────────────────────────────────────────────────────────────

const Cover: Page = () => (
  <SlideLayout>
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        paddingLeft: 104,
        paddingRight: 104,
        paddingTop: 112,
        paddingBottom: 112,
        height: "100%",
      }}
    >
      <div>
        <div style={{ marginBottom: 24 }}>
          <CampText variant="label" background={blue}>
            SITCON CAMP 2026
          </CampText>
        </div>
        <CampText variant="title">活動組活動日程 Overview</CampText>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          rowGap: 48,
          columnGap: 80,
        }}
      >
        {[
          ["營期間活動", "主題演講與開幕"],
          ["偶數系列", "基礎課程與實作"],
          ["with Each", "社群桌遊與交流"],
          ["EVENT 04", "閃電講與閉幕式"],
        ].map(([label, description]) => (
          <div
            key={label}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 4,
            }}
          >
            <CampText variant="role" background={orange}>
              {label}
            </CampText>
            <CampText variant="body">{description}</CampText>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

const Event1Title: Page = () => (
  <EventTitlePage
    eventNum="營期間活動"
    title="主題演講與開幕"
    time="Day 1 / 09:30 - 11:30"
  />
);

const Event1Detail: Page = () => (
  <SlideLayout>
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        paddingLeft: 104,
        paddingRight: 104,
        paddingTop: 112,
        height: "100%",
      }}
    >
      <div style={{ marginBottom: 64 }}>
        <CampText variant="section">開幕與主題演講</CampText>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
        {[
          "歡迎各位學員來到 SITCON Camp 2026",
          "介紹營隊日程規劃與各項注意事項",
          "主題演講：由資深講者分享開源精神與職涯",
          "開源社群與學生協作的無限可能",
        ].map((item) => (
          <div key={item} style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ width: 16, height: 16, background: blue, flexShrink: 0 }} />
            <CampText variant="body">{item}</CampText>
          </div>
        ))}
      </div>
    </div>
  </SlideLayout>
);

const Event2Title: Page = () => (
  <EventTitlePage eventNum="營期間活動" title="點數系統" time="with Each" />
);

const Event5Title: Page = () => (
  <EventTitlePage
    eventNum="營期間活動"
    title="爐邊夜談"
    time="with Harry"
  />
);

export const meta: SlideMeta = {
  title: "SITCON Camp 2026 活動日程",
  theme: "sitcon-camp-2026",
  createdAt: "2026-06-10T15:43:22.981Z",
};

export default [
  Cover,
  Event1Title,
  Event1Detail,
  Event2Title,
  Event5Title,
] satisfies Page[];
