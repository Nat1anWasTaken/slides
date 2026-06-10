import { type DesignSystem, type Page } from "@open-slide/core";

const lineSeedThin = new URL(
  "../assets/fonts/sitcon-camp-2026/LINESeedTW_OTF_Th.woff2",
  import.meta.url,
).href;
const lineSeedRegular = new URL(
  "../assets/fonts/sitcon-camp-2026/LINESeedTW_OTF_Rg.woff2",
  import.meta.url,
).href;
const lineSeedBold = new URL(
  "../assets/fonts/sitcon-camp-2026/LINESeedTW_OTF_Bd.woff2",
  import.meta.url,
).href;
const lineSeedExtraBold = new URL(
  "../assets/fonts/sitcon-camp-2026/LINESeedTW_OTF_Eb.woff2",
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

export const design: DesignSystem = {
  palette: { bg: "#f9f5ef", text: "#24272d", accent: "#b0d34b" },
  fonts: {
    display:
      '"LINE Seed TW", "LINE Seed Sans TC", "Noto Sans TC", Arial, sans-serif',
    body: '"LINE Seed TW", "LINE Seed Sans TC", "Noto Sans TC", Arial, sans-serif',
  },
  typeScale: { hero: 132, body: 36 },
  radius: 0,
};

const font =
  '"LINE Seed TW", "LINE Seed Sans TC", "Noto Sans TC", Arial, sans-serif';

type CampTextVariant = "title" | "section" | "label" | "body" | "name" | "role";

const textVariants: Record<
  CampTextVariant,
  {
    tag: "h1" | "h2" | "div" | "p";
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
  title: {
    tag: "h1",
    fontSize: 132,
    fontWeight: 900,
    lineHeight: 1,
    letterSpacing: "-0.035em",
    background: "#b0d34b",
    block: { left: -18, right: -28, bottom: 8, height: 54 },
  },
  section: {
    tag: "h2",
    fontSize: 76,
    fontWeight: 800,
    lineHeight: 1,
    background: "#b0d34b",
    block: { left: 10, right: -18, bottom: 2, height: 38 },
  },
  label: {
    tag: "div",
    fontSize: 42,
    fontWeight: 800,
    lineHeight: 1,
    background: "#60a6d5",
    block: { left: 12, right: -18, bottom: -2, height: 34 },
  },
  body: {
    tag: "p",
    fontSize: 38,
    fontWeight: 800,
    lineHeight: 1.55,
    background: "#60a6d5",
    block: { left: -10, right: -24, bottom: 5, height: 34 },
  },
  name: {
    tag: "div",
    fontSize: 45,
    fontWeight: 800,
    lineHeight: 1,
    background: "#b0d34b",
    block: { left: 8, right: -14, bottom: 0, height: 25 },
  },
  role: {
    tag: "div",
    fontSize: 31,
    fontWeight: 800,
    lineHeight: 1,
    background: "#60a6d5",
    block: { left: 8, right: -14, bottom: -1, height: 22 },
  },
};

const CampText = ({
  children,
  variant = "body",
  background,
}: {
  children: React.ReactNode;
  variant?: CampTextVariant;
  background?: string;
}) => {
  const preset = textVariants[variant];
  const Tag = preset.tag;

  return (
    <div
      style={{ position: "relative", width: "fit-content", maxWidth: "100%" }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: preset.block.left,
          right: preset.block.right,
          bottom: preset.block.bottom,
          height: preset.block.height,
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
          color: "#24272d",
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

const Cover: Page = () => (
  <div
    style={{
      width: "100%",
      height: "100%",
      position: "relative",
      overflow: "hidden",
      background: "#f9f5ef",
      color: "#24272d",
      fontFamily: font,
      display: "grid",
      placeItems: "center",
    }}
  >
    <ThemeFonts />
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: "translateY(-18px)",
      }}
    >
      <Title>SITCON Camp 2026</Title>
      <div style={{ marginTop: 66 }}>
        <CampText variant="label">工人相見歡</CampText>
      </div>
    </div>
  </div>
);

const Schedule: Page = () => (
  <div
    style={{
      width: "100%",
      height: "100%",
      position: "relative",
      overflow: "hidden",
      background: "#f9f5ef",
      color: "#24272d",
      padding: "104px 108px",
      fontFamily: font,
    }}
  >
    <ThemeFonts />
    <CampText variant="section">Schedule</CampText>
    <CampText variant="role">要敲課活的時程表（蹦蹦蹦</CampText>
  </div>
);

const Team: Page = () => {
  const people = [
    { name: "Windless", role: "# 總召", color: "#b0d34b" },
    { name: "Fearnot", role: "# 副召", color: "#f69876" },
  ];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        background: "#f9f5ef",
        color: "#24272d",
        padding: "104px 108px",
        fontFamily: font,
      }}
    >
      <ThemeFonts />
      <CampText variant="section">總召組</CampText>
      <div style={{ display: "flex", gap: 160, marginTop: 86, marginLeft: 84 }}>
        {people.map((person) => (
          <div
            key={person.name}
            style={{ display: "flex", alignItems: "flex-start", gap: 48 }}
          >
            <div
              style={{
                width: 290,
                height: 290,
                display: "grid",
                placeItems: "center",
                background: person.color,
                border: "14px solid #ffffff",
                boxShadow: "12px 12px 0 #60a6d5",
              }}
            >
              <CampText variant="section" background={person.color}>
                {person.name.slice(0, 1)}
              </CampText>
            </div>
            <div style={{ paddingTop: 28 }}>
              <CampText variant="name">{person.name}</CampText>
              <div style={{ marginTop: 38 }}>
                <CampText variant="role">{person.role}</CampText>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 112, marginLeft: 84 }}>
        <CampText variant="body">
          掌握營隊整體籌備進度，主持核心討論與決策，
        </CampText>
        <div style={{ marginTop: 10 }}>
          <CampText variant="body">協調各組之間的溝通與合作。</CampText>
        </div>
      </div>
    </div>
  );
};

export default [Cover, Schedule, Team] satisfies Page[];
