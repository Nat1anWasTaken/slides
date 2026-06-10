import type { DesignSystem, Page, SlideMeta } from "@open-slide/core";
import type { ReactNode } from "react";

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

const blue = "#60a6d5";
const orange = "#f69876";
const scheduleBlue = "#2464ea";
const scheduleSoftBlue = "#60a7d5";
const scheduleOrange = "#f69977";
const scheduleDarkGreen = "#2d4219";
const scheduleLavender = "color-mix(in srgb, #24272e 86%, #2464ea)";
const white = "#ffffff";
const muted = "#777777";
const font =
  '"LINE Seed TW", "LINE Seed Sans TC", "Noto Sans TC", Arial, sans-serif';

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

const SlideLayout = ({ children }: { children: ReactNode }) => (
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

const ScheduleLayout = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      width: "100%",
      height: "100%",
      position: "relative",
      boxSizing: "border-box",
      overflow: "hidden",
      background: "var(--osd-bg)",
      color: "#24272e",
      fontFamily: font,
      padding: "58px 104px 52px",
    }}
  >
    <ThemeFonts />
    {children}
  </div>
);

const HighlightText = ({
  children,
  color = "var(--osd-accent)",
  size = 74,
}: {
  children: ReactNode;
  color?: string;
  size?: number;
}) => (
  <div style={{ position: "relative", width: "fit-content", fontSize: size }}>
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        left: "0.18em",
        right: "-0.38em",
        bottom: "0.08em",
        height: "0.68em",
        background: color,
      }}
    />
    <div
      style={{
        position: "relative",
        fontSize: "inherit",
        fontWeight: 900,
        lineHeight: 1,
        letterSpacing: "-0.025em",
      }}
    >
      {children}
    </div>
  </div>
);

type EventCategory = "啟程" | "主線課程" | "活動" | "生活" | "其他" | "總結";

const categoryColors: Record<EventCategory, string> = {
  啟程: "var(--osd-accent)",
  主線課程: scheduleBlue,
  活動: scheduleOrange,
  生活: "color-mix(in srgb, #60a7d5 70%, white)",
  其他: scheduleLavender,
  總結: scheduleDarkGreen,
};

const Event = ({
  time,
  name,
  category,
  width,
}: {
  time: string;
  name: string;
  category: EventCategory;
  width?: number;
}) => (
  <div
    style={{
      width: "100%",
      gridColumn: width && width >= 500 ? "span 2" : "span 1",
      minWidth: 0,
      height: 132,
      position: "relative",
      background: white,
      padding: "20px 22px 16px",
      boxSizing: "border-box",
      boxShadow: `9px 9px 0 ${categoryColors[category]}`,
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
        marginBottom: 12,
      }}
    >
      <span
        style={{
          fontSize: 24,
          fontWeight: 900,
          lineHeight: 1,
          color: muted,
          whiteSpace: "nowrap",
        }}
      >
        {time}
      </span>
      <span
        style={{
          padding: "6px 10px",
          background: categoryColors[category],
          color:
            category === "主線課程" ||
            category === "其他" ||
            category === "總結"
              ? white
              : "#24272e",
          fontSize: 19,
          fontWeight: 900,
          lineHeight: 1,
          whiteSpace: "nowrap",
        }}
      >
        {category}
      </span>
    </div>
    <div
      style={{
        fontSize: 32,
        fontWeight: 900,
        lineHeight: 1.14,
        whiteSpace: "nowrap",
      }}
    >
      {name}
    </div>
  </div>
);

const DaySchedule = ({
  day,
  title,
  accent,
  children,
}: {
  day: string;
  title: string;
  accent: string;
  children: ReactNode;
}) => (
  <section>
    <div style={{ display: "flex", alignItems: "baseline", gap: 28 }}>
      <h2
        style={{
          margin: 0,
          color: "#24272e",
          fontSize: 54,
          fontWeight: 900,
          lineHeight: 1,
          letterSpacing: "-0.025em",
        }}
      >
        {title}
      </h2>
      <div
        style={{
          color: accent,
          fontSize: 29,
          fontWeight: 900,
          letterSpacing: "0.08em",
        }}
      >
        {day}
      </div>
    </div>
    <div
      style={{
        height: 14,
        marginTop: 20,
        marginBottom: 22,
        background: accent,
      }}
    />
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
        gap: 24,
      }}
    >
      {children}
    </div>
  </section>
);

const PageHeader = ({ title }: { title: string }) => (
  <header
    style={{
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between",
      marginBottom: 32,
    }}
  >
    <HighlightText>{title}</HighlightText>
  </header>
);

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
        <CampText variant="title">課活組活動日程 Overview</CampText>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 36,
        }}
      >
        {[
          ["日程 Overview", "活動日程介紹"],
          ["營期間活動", "點數系統 with Each"],
          ["營期間活動", "爐邊夜談 with Harry"],
        ].map(([label, description], index) => (
          <div
            key={index}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 8,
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

const Event2Title: Page = () => (
  <EventTitlePage eventNum="營期間活動" title="點數系統" time="with Each" />
);

const Event5Title: Page = () => (
  <EventTitlePage eventNum="營期間活動" title="爐邊夜談" time="with Harry" />
);

const DaysOneTwo: Page = () => (
  <ScheduleLayout>
    <PageHeader title="活動日程" />
    <div style={{ display: "flex", flexDirection: "column", gap: 64 }}>
      <DaySchedule day="DAY 1" title="主線課程先導日" accent={scheduleSoftBlue}>
        <Event time="09:00" name="開幕" category="啟程" width={170} />
        <Event time="10:00–12:00" name="先導課程" category="啟程" width={224} />
        <Event time="12:00" name="午餐" category="生活" width={160} />
        <Event time="13:00–15:00" name="廣度課程" category="其他" width={224} />
        <Event time="15:00–18:00" name="闖關活動" category="活動" width={224} />
        <Event time="18:00" name="晚餐" category="生活" width={160} />
        <Event
          time="19:00–21:00"
          name="Agent 戰鬥"
          category="活動"
          width={224}
        />
        <Event time="21:00" name="爐邊夜談" category="活動" width={190} />
      </DaySchedule>
      <DaySchedule
        day="DAY 2"
        title="軟體工程主題日"
        accent="var(--osd-accent)"
      >
        <Event
          time="09:00–12:00"
          name="軟工主線課程"
          category="主線課程"
          width={350}
        />
        <Event time="12:00" name="午餐" category="生活" width={170} />
        <Event
          time="13:00–19:00"
          name="軟工主線課程"
          category="主線課程"
          width={610}
        />
        <Event time="19:00" name="晚餐" category="生活" width={170} />
        <Event
          time="20:00"
          name="AI 寫程式交流"
          category="主線課程"
          width={250}
        />
        <Event time="21:00" name="爐邊夜談" category="活動" width={190} />
      </DaySchedule>
    </div>
  </ScheduleLayout>
);

const DaysThreeFour: Page = () => (
  <ScheduleLayout>
    <PageHeader title="活動日程" />
    <div style={{ display: "flex", flexDirection: "column", gap: 64 }}>
      <DaySchedule day="DAY 3" title="人工智慧主題日" accent={scheduleOrange}>
        <Event
          time="09:00–12:00"
          name="人工智慧主線"
          category="主線課程"
          width={350}
        />
        <Event time="12:00" name="午餐" category="生活" width={170} />
        <Event
          time="13:00–16:00"
          name="人工智慧主線"
          category="主線課程"
          width={350}
        />
        <Event
          time="16:00–18:00"
          name="破解位元城"
          category="活動"
          width={250}
        />
        <Event time="18:00" name="晚餐" category="生活" width={170} />
        <Event
          time="19:00–21:00"
          name="人工智慧主線"
          category="主線課程"
          width={250}
        />
        <Event time="21:00" name="爐邊夜談" category="活動" width={190} />
      </DaySchedule>
      <DaySchedule day="DAY 4" title="資訊安全主題日" accent={scheduleBlue}>
        <Event
          time="09:00–12:00"
          name="資安主線課程"
          category="主線課程"
          width={350}
        />
        <Event time="12:00" name="午餐" category="生活" width={170} />
        <Event
          time="13:00–16:00"
          name="資安主線課程"
          category="主線課程"
          width={350}
        />
        <Event time="16:00–19:00" name="實境解謎" category="活動" width={350} />
        <Event time="19:00" name="晚餐" category="生活" width={170} />
        <Event
          time="20:00"
          name="資安主線課程"
          category="主線課程"
          width={220}
        />
        <Event time="21:00" name="爐邊夜談" category="活動" width={190} />
      </DaySchedule>
    </div>
  </ScheduleLayout>
);

const DayFive: Page = () => (
  <ScheduleLayout>
    <PageHeader title="活動日程" />
    <div style={{ marginTop: 110 }}>
      <DaySchedule
        day="DAY 5"
        title="資訊交流探索日"
        accent={scheduleDarkGreen}
      >
        <Event time="10:00" name="開源理念分享" category="其他" width={240} />
        <Event
          time="11:00–13:00"
          name="社群博覽會"
          category="活動"
          width={300}
        />
        <Event
          time="13:00–15:00"
          name="視界咖啡館"
          category="活動"
          width={300}
        />
        <Event time="15:00–17:00" name="閉幕" category="總結" width={280} />
        <Event time="17:00" name="賦歸" category="總結" width={230} />
      </DaySchedule>
    </div>
    <div
      style={{
        position: "absolute",
        left: 104,
        right: 104,
        bottom: 94,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          width: 340,
          height: 18,
          background: "var(--osd-accent)",
          boxShadow: `150px -32px 0 ${scheduleOrange}, 54px 34px 0 ${scheduleSoftBlue}`,
        }}
      />
    </div>
  </ScheduleLayout>
);

export const meta: SlideMeta = {
  title: "SITCON Camp 2026 活動日程",
  theme: "sitcon-camp-2026",
  createdAt: "2026-06-10T15:43:22.981Z",
};

export default [
  Cover,
  DaysOneTwo,
  DaysThreeFour,
  DayFive,
  Event2Title,
  Event5Title,
] satisfies Page[];
