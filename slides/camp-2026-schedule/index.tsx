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
const muted = "#777777";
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
type CampTextVariant = "title" | "section" | "label" | "body" | "name" | "role";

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
    background: "#60a6d5",
  },
  body: {
    tag: "p",
    fontSize: "var(--osd-size-body)",
    fontWeight: 800,
    lineHeight: 1.55,
    background: "#60a6d5",
  },
  name: {
    tag: "div",
    fontSize: 45,
    fontWeight: 800,
    lineHeight: 1,
    background: "var(--osd-accent)",
  },
  role: {
    tag: "div",
    fontSize: 42,
    fontWeight: 800,
    lineHeight: 1,
    background: "#60a6d5",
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

// Reusable list components
const BulletList = ({ children }: { children: ReactNode }) => (
  <div
    style={{ display: "flex", flexDirection: "column", gap: 32, marginTop: 64 }}
  >
    {children}
  </div>
);

const BulletItem = ({ children }: { children: ReactNode }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
    <div
      style={{ width: 16, height: 16, background: "#60a6d5", flexShrink: 0 }}
    />
    <CampText variant="body">{children}</CampText>
  </div>
);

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
        <CampText variant="label" background="#60a6d5">
          {eventNum}
        </CampText>
      </div>
      <CampText variant="title">{title}</CampText>
      <div style={{ marginTop: 48 }}>
        <CampText variant="role" background="#f69876">
          {time}
        </CampText>
      </div>
    </div>
  </SlideLayout>
);

const EventDetailPage = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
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
        <CampText variant="section">{title}</CampText>
      </div>
      {children}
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
          <CampText variant="label" background="#60a6d5">
            SITCON CAMP 2026
          </CampText>
        </div>
        <CampText variant="title">活動日程總覽</CampText>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          rowGap: 48,
          columnGap: 80,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 4,
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 900,
              color: "#f69876",
              borderBottom: "4px solid #f69876",
              fontFamily: font,
            }}
          >
            EVENT 01
          </div>
          <CampText variant="body">Test</CampText>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 4,
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 900,
              color: "#f69876",
              borderBottom: "4px solid #f69876",
              fontFamily: font,
            }}
          >
            EVENT 02
          </div>
          <CampText variant="body">基礎課程與實作</CampText>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 4,
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 900,
              color: "#f69876",
              borderBottom: "4px solid #f69876",
              fontFamily: font,
            }}
          >
            EVENT 03
          </div>
          <CampText variant="body">社群桌遊與交流</CampText>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 4,
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 900,
              color: "#f69876",
              borderBottom: "4px solid #f69876",
              fontFamily: font,
            }}
          >
            EVENT 04
          </div>
          <CampText variant="body">閃電講與閉幕式</CampText>
        </div>
      </div>
    </div>
  </SlideLayout>
);

const Event1Title: Page = () => (
  <EventTitlePage
    eventNum="EVENT 01"
    title="主題演講與開幕"
    time="Day 1 / 09:30 - 11:30"
  />
);

const Event1Detail: Page = () => (
  <EventDetailPage title="開幕與主題演講">
    <BulletList>
      <BulletItem>歡迎各位學員來到 SITCON Camp 2026</BulletItem>
      <BulletItem>介紹營隊日程規劃與各項注意事項</BulletItem>
      <BulletItem>主題演講：由資深講者分享開源精神與職涯</BulletItem>
      <BulletItem>開源社群與學生協作的無限可能</BulletItem>
    </BulletList>
  </EventDetailPage>
);

const Event2Title: Page = () => (
  <EventTitlePage
    eventNum="EVENT 02"
    title="基礎課程與實作"
    time="Day 1 - Day 3 / 全天課程"
  />
);

const Event2Detail: Page = () => (
  <EventDetailPage title="核心課程與動手實作">
    <BulletList>
      <BulletItem>從零開始的 Git 與 GitHub 版本控制</BulletItem>
      <BulletItem>網頁前端開發基礎：HTML、CSS 與 JS</BulletItem>
      <BulletItem>實作工作坊：打造你的第一個個人網站</BulletItem>
      <BulletItem>助教群全程手把手輔導與解惑</BulletItem>
    </BulletList>
  </EventDetailPage>
);

const Event3Title: Page = () => (
  <EventTitlePage
    eventNum="EVENT 03"
    title="社群桌遊與交流"
    time="Day 2 / 19:00 - 21:30"
  />
);

const Event3Detail: Page = () => (
  <EventDetailPage title="桌遊之夜與交流活動">
    <BulletList>
      <BulletItem>破冰遊戲：快速認識身旁的夥伴與隊友</BulletItem>
      <BulletItem>社群桌遊派對：在輕鬆氛圍中交流技術</BulletItem>
      <BulletItem>閃電小聚：自由分享有興趣的小專案</BulletItem>
      <BulletItem>與現場講師、助教進行零距離對談</BulletItem>
    </BulletList>
  </EventDetailPage>
);

const Event4Title: Page = () => (
  <EventTitlePage
    eventNum="EVENT 04"
    title="閃電講與閉幕式"
    time="Day 4 / 14:00 - 16:30"
  />
);

const Event4Detail: Page = () => (
  <EventDetailPage title="閃電講與精彩閉幕">
    <BulletList>
      <BulletItem>學員成果發表：各組專案 Demo 秀</BulletItem>
      <BulletItem>閃電講挑戰：三分鐘限時自由主題短講</BulletItem>
      <BulletItem>頒獎典禮：表揚優秀專案與傑出學員</BulletItem>
      <BulletItem>閉幕合影留念與下一次年會相約</BulletItem>
    </BulletList>
  </EventDetailPage>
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
  Event2Detail,
  Event3Title,
  Event3Detail,
  Event4Title,
  Event4Detail,
] satisfies Page[];
