import type { DesignSystem, Page, SlideMeta } from "@open-slide/core";
import type { CSSProperties, ReactNode } from "react";
import { useEffect, useState } from "react";

export const notes: (string | undefined)[] = [
  undefined,
  undefined,
  undefined,
  undefined,
  undefined,
  undefined,
  "講爐邊夜談等等 Harry 會帶",
];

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

const getCardStyle = (accentColor: string, isBig = false) => ({
  background: white,
  boxSizing: "border-box" as const,
  border: `${isBig ? 4 : 2}px solid ${accentColor}`,
  boxShadow: `${isBig ? 8 : 6}px ${isBig ? 8 : 6}px 0 ${accentColor}`,
});

const DayOverviewBlock = ({
  day,
  subtitle,
  background,
  color = white,
  style,
}: {
  day: string;
  subtitle: string;
  background: string;
  color?: string;
  style?: CSSProperties;
}) => (
  <div
    style={{
      minHeight: 260,
      padding: "34px 38px 40px",
      color: "var(--osd-text)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      ...getCardStyle(background, true),
      ...style,
    }}
  >
    <div
      style={{
        fontSize: 72,
        fontWeight: 900,
        lineHeight: 1,
        letterSpacing: "0.04em",
      }}
    >
      {day}
    </div>
    <div
      style={{
        fontSize: 60,
        fontWeight: 900,
        lineHeight: 1.16,
        letterSpacing: "-0.025em",
      }}
    >
      {subtitle}
    </div>
  </div>
);

const EventTitlePage = ({
  category,
  title,
  time,
}: {
  category: EventCategory;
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
        <CategoryBadge category={category} />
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

const EventDetailPage = ({
  category,
  title,
  bullets,
  time,
  day,
}: {
  category: EventCategory;
  title: string;
  bullets: string[];
  time?: string;
  day?: string;
}) => (
  <SlideLayout>
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        padding: "112px 104px",
        height: "100%",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          marginBottom: 24,
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <CategoryBadge category={category} />
        {time && (
          <div
            style={{
              padding: "8px 22px",
              border: `2px solid ${categoryColors[category]}`,
              color: "#24272e",
              fontSize: 24,
              fontWeight: 900,
              fontFamily: font,
              whiteSpace: "nowrap",
              boxSizing: "border-box",
            }}
          >
            {day ? `${day} ｜ ${time}` : time}
          </div>
        )}
      </div>
      <CampText variant="section">{title}</CampText>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 28,
          marginTop: 56,
        }}
      >
        {bullets.map((bullet, index) => (
          <div
            key={index}
            style={{ display: "flex", alignItems: "center", gap: 24 }}
          >
            <div
              style={{
                width: 16,
                height: 16,
                background: categoryColors[category],
                flexShrink: 0,
              }}
            />
            <CampText variant="body">{bullet}</CampText>
          </div>
        ))}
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

type EventCategory = "啟程" | "主線課程" | "活動" | "生活" | "其他" | "總結";

const categoryColors: Record<EventCategory, string> = {
  啟程: "var(--osd-accent)",
  主線課程: scheduleBlue,
  活動: scheduleOrange,
  生活: "color-mix(in srgb, #60a7d5 70%, white)",
  其他: scheduleLavender,
  總結: scheduleDarkGreen,
};

const CategoryBadge = ({ category }: { category: EventCategory }) => (
  <div
    style={{
      display: "inline-block",
      padding: "10px 24px",
      background: categoryColors[category],
      color:
        category === "主線課程" || category === "其他" || category === "總結"
          ? white
          : "#24272e",
      fontSize: 24,
      fontWeight: 900,
      borderRadius: 0,
      whiteSpace: "nowrap",
      fontFamily: font,
    }}
  >
    {category}
  </div>
);

const Event = ({
  time,
  name,
  category,
}: {
  time: string;
  name: string;
  category: EventCategory;
  width?: number;
}) => (
  <div
    style={{
      width: "100%",
      height: 80,
      position: "relative",
      display: "flex",
      alignItems: "center",
      padding: "0 28px",
      ...getCardStyle(categoryColors[category]),
    }}
  >
    <div
      style={{
        fontSize: 22,
        fontWeight: 900,
        color: muted,
        width: 160,
        flexShrink: 0,
      }}
    >
      {time}
    </div>
    <div
      style={{
        width: 2,
        height: 40,
        background: "#e2e8f0",
        marginRight: 28,
      }}
    />
    <div
      style={{
        fontSize: 28,
        fontWeight: 900,
        color: "#24272e",
        flex: 1,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
      }}
    >
      {name}
    </div>
    <div
      style={{
        padding: "6px 14px",
        background: categoryColors[category],
        color:
          category === "主線課程" || category === "其他" || category === "總結"
            ? white
            : "#24272e",
        fontSize: 16,
        fontWeight: 900,
        borderRadius: 0,
        whiteSpace: "nowrap",
      }}
    >
      {category}
    </div>
  </div>
);

const TwoDayPage = ({
  dayA,
  titleA,
  accentA,
  childrenA,
  dayB,
  titleB,
  accentB,
  childrenB,
}: {
  dayA: string;
  titleA: string;
  accentA: string;
  childrenA: ReactNode;
  dayB?: string;
  titleB?: string;
  accentB?: string;
  childrenB?: ReactNode;
}) => (
  <ScheduleLayout>
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Top Header */}
      <header style={{ marginBottom: 24 }}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
            <CampText variant="label" background="var(--osd-accent)">
              活動日程表
            </CampText>
          </div>
        </div>
      </header>

      {/* Main split content */}
      <div style={{ display: "flex", gap: 64, flex: 1, minHeight: 0 }}>
        {/* Column A (Day A) */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 16,
              marginBottom: 12,
            }}
          >
            <span
              style={{
                fontSize: 42,
                fontWeight: 900,
                color: "#24272e",
                fontFamily: font,
              }}
            >
              {dayA}
            </span>
            <span
              style={{
                fontSize: 30,
                fontWeight: 900,
                color: "#24272e",
                fontFamily: font,
              }}
            >
              {titleA}
            </span>
          </div>
          <div style={{ height: 6, background: accentA, marginBottom: 20 }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {childrenA}
          </div>
        </div>

        {/* Column B (Day B) */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {dayB && (
            <>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 16,
                  marginBottom: 12,
                }}
              >
                <span
                  style={{
                    fontSize: 42,
                    fontWeight: 900,
                    color: "#24272e",
                    fontFamily: font,
                  }}
                >
                  {dayB}
                </span>
                <span
                  style={{
                    fontSize: 30,
                    fontWeight: 900,
                    color: "#24272e",
                    fontFamily: font,
                  }}
                >
                  {titleB}
                </span>
              </div>
              <div
                style={{ height: 6, background: accentB, marginBottom: 20 }}
              />
              <div
                style={{ display: "flex", flexDirection: "column", gap: 12 }}
              >
                {childrenB}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  </ScheduleLayout>
);

const Cover: Page = () => (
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
      <div style={{ marginBottom: 24 }}>
        <CampText variant="label" background={blue}>
          SITCON CAMP 2026
        </CampText>
      </div>
      <CampText variant="title">課活組活動日程 Overview</CampText>
    </div>
  </SlideLayout>
);

const FiveDayOverview: Page = () => (
  <SlideLayout>
    <div
      style={{
        height: "100%",
        padding: "92px 104px",
        display: "flex",
        flexDirection: "column",
        gap: 48,
        boxSizing: "border-box",
      }}
    >
      <CampText variant="section">五日總覽</CampText>

      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gridTemplateRows: "repeat(2, 1fr)",
          gap: 20,
        }}
      >
        <DayOverviewBlock
          day="DAY 1"
          subtitle="主線課程先導日"
          background={scheduleSoftBlue}
          color="#24272e"
          style={{ gridColumn: "span 2" }}
        />
        <DayOverviewBlock
          day="DAY 2"
          subtitle="軟體工程主題日"
          background="var(--osd-accent)"
          color="#24272e"
          style={{ gridColumn: "span 2" }}
        />
        <DayOverviewBlock
          day="DAY 3"
          subtitle="人工智慧主題日"
          background={scheduleOrange}
          color="#24272e"
          style={{ gridColumn: "span 2" }}
        />
        <DayOverviewBlock
          day="DAY 4"
          subtitle="資訊安全主題日"
          background={scheduleBlue}
          style={{ gridColumn: "span 3" }}
        />
        <DayOverviewBlock
          day="DAY 5"
          subtitle="資訊交流探索日"
          background={scheduleDarkGreen}
          style={{ gridColumn: "span 3" }}
        />
      </div>
    </div>
  </SlideLayout>
);

const DayOneAndTwo: Page = () => (
  <TwoDayPage
    dayA="DAY 1"
    titleA="主線課程先導日"
    accentA={scheduleSoftBlue}
    childrenA={
      <>
        <Event time="09:00" name="開幕" category="啟程" />
        <Event time="10:00–12:00" name="先導課程" category="啟程" />
        <Event time="12:00" name="午餐" category="生活" />
        <Event time="13:00–15:00" name="廣度課程" category="其他" />
        <Event time="15:00–18:00" name="闖關活動" category="活動" />
        <Event time="18:00" name="晚餐" category="生活" />
        <Event time="19:00–21:00" name="Web 系統入門" category="啟程" />
        <Event time="21:00" name="爐邊夜談" category="活動" />
      </>
    }
    dayB="DAY 2"
    titleB="軟體工程主題日"
    accentB="var(--osd-accent)"
    childrenB={
      <>
        <Event time="09:00–12:00" name="軟工主線課程" category="主線課程" />
        <Event time="12:00" name="午餐" category="生活" />
        <Event time="13:00–19:00" name="軟工主線課程" category="主線課程" />
        <Event time="19:00" name="晚餐" category="生活" />
        <Event time="20:00" name="AI 寫程式經驗交流" category="主線課程" />
        <Event time="21:00" name="爐邊夜談" category="活動" />
      </>
    }
  />
);

const DayThreeAndFour: Page = () => (
  <TwoDayPage
    dayA="DAY 3"
    titleA="人工智慧主題日"
    accentA={scheduleOrange}
    childrenA={
      <>
        <Event time="09:00–12:00" name="人工智慧主線課程" category="主線課程" />
        <Event time="12:00" name="午餐" category="生活" />
        <Event time="13:00–16:00" name="人工智慧主線課程" category="主線課程" />
        <Event time="16:00–18:00" name="破解位元城的都市傳說" category="活動" />
        <Event time="18:00" name="晚餐" category="生活" />
        <Event time="19:00–21:00" name="人工智慧主線課程" category="主線課程" />
        <Event time="21:00" name="爐邊夜談" category="活動" />
      </>
    }
    dayB="DAY 4"
    titleB="資訊安全主題日"
    accentB={scheduleBlue}
    childrenB={
      <>
        <Event time="09:00–12:00" name="資安主線課程" category="主線課程" />
        <Event time="12:00" name="午餐" category="生活" />
        <Event time="13:00–16:00" name="資安主線課程" category="主線課程" />
        <Event time="16:00–19:00" name="實境解謎" category="活動" />
        <Event time="19:00" name="晚餐" category="生活" />
        <Event time="20:00" name="資安主線課程" category="主線課程" />
        <Event time="21:00" name="爐邊夜談" category="活動" />
      </>
    }
  />
);

const BitCityLegendBrief: Page = () => (
  <EventDetailPage
    category="活動"
    title="破解位元城的都市傳說"
    day="DAY 3"
    time="16:00–18:00"
    bullets={[
      "小隊分流，不同小隊在不同時間玩不同關卡",
      "第一關：五人協作控制彩色筆完成圖形",
      "第二關：找不同，避開關主送出答案",
      "第三關：用紫外線燈線索找密碼、改寫資料",
      "隊輔負責帶入劇情、帶隊輪轉、控時與規則提醒",
    ]}
  />
);

const SecurityPuzzleBrief: Page = () => (
  <EventDetailPage
    category="活動"
    title="實境解謎"
    day="DAY 4"
    time="16:00–19:00"
    bullets={[
      "類闖關活動，會是資安課程的延伸",
      "小隊分流，不同小隊在不同時間玩不同關卡",
    ]}
  />
);

const DayFive: Page = () => (
  <TwoDayPage
    dayA="DAY 5"
    titleA="資訊交流探索日"
    accentA={scheduleDarkGreen}
    childrenA={
      <>
        <Event time="10:00" name="開源理念分享" category="其他" />
        <Event time="11:00–15:00" name="社群博覽會" category="活動" />
        <Event time="11:00–15:00" name="視界咖啡館" category="活動" />
        <Event time="15:00–17:00" name="閉幕" category="總結" />
        <Event time="17:00" name="賦歸" category="總結" />
      </>
    }
  />
);

const OpenSourcePhilosophyBrief: Page = () => (
  <EventDetailPage
    category="其他"
    title="開源理念分享"
    day="DAY 5"
    time="10:00–11:00"
    bullets={[
      "全體一起聽約一小時短講，不是實作課或分組競賽",
      "用故事認識資訊社群文化，以及成員如何分享與協作",
      "介紹找學習資源、參與社群與貢獻專案的入門方式",
    ]}
  />
);

const CommunityExpoAndWorldCafeBrief: Page = () => (
  <EventDetailPage
    category="活動"
    title="社群博覽會 × 視界咖啡館"
    day="DAY 5"
    time="11:00–15:00"
    bullets={[
      "全體小隊會分成兩邊，同時參加不同活動",
      "咖啡館有兩位講者，各自在一間小房間與小隊聊天",
      "另一邊留在社群博覽會，自由逛攤、交流與用餐",
      "小隊依安排進其中一間；一段時間後與博覽會小隊交換",
      "隊輔全程跟隊：準備問題、掌握時間、清點並帶隊換場",
    ]}
  />
);

const PrepCourseTitle: Page = () => (
  <EventDetailPage
    category="啟程"
    title="先導課程"
    day="DAY 1"
    time="10:00–12:00"
    bullets={[
      "2 小時在電腦教室",
      "測試環境",
      "登入常用帳號、簡介 Codex 等課程工具的使用方法",
    ]}
  />
);

const BroadCourseTitle: Page = () => (
  <EventDetailPage
    category="其他"
    title="廣度課程"
    day="DAY 1"
    time="13:00–15:00"
    bullets={[
      "兩小時在主教室聽課",
      "讓學員看見「資訊領域原來還有這條路」",
      "預計邀請展佑，分享 HPC／超級電腦，以應用案例與經驗為主",
    ]}
  />
);

const WebSystemIntroTitle: Page = () => (
  <EventDetailPage
    category="啟程"
    title="Web 系統入門"
    day="DAY 1"
    time="19:00–21:00"
    bullets={[
      "2 小時在電腦教室",
      "為資安課程鋪路",
      "拆解瀏覽器、伺服器與資料庫互動",
      "剖析前端請求與後端處理流程",
      "理解 HTTP, API, Cookie 與 Session",
      "掌握常見網站功能的背後原理",
    ]}
  />
);

const Event2Title: Page = () => (
  <EventTitlePage category="活動" title="點數系統" time="with Each" />
);

const Event5Title: Page = () => (
  <EventTitlePage category="活動" title="爐邊夜談" time="with Harry" />
);

const CurrentTimeClock = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const hourAngle = (hours % 12) * 30 + minutes * 0.5;
  const minuteAngle = minutes * 6 + seconds * 0.1;
  const secondAngle = seconds * 6;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 34,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      <div
        style={{
          position: "relative",
          width: 560,
          height: 560,
          border: `24px solid ${blue}`,
          borderRadius: "50%",
          background: white,
          boxShadow: `24px 24px 0 ${orange}`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 16,
            height: 146,
            marginLeft: -8,
            marginTop: -146,
            background: "var(--osd-text)",
            transformOrigin: "50% 100%",
            transform: `rotate(${hourAngle}deg)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 12,
            height: 206,
            marginLeft: -6,
            marginTop: -206,
            background: "var(--osd-text)",
            transformOrigin: "50% 100%",
            transform: `rotate(${minuteAngle}deg)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 6,
            height: 227,
            marginLeft: -3,
            marginTop: -227,
            background: scheduleOrange,
            transformOrigin: "50% 100%",
            transform: `rotate(${secondAngle}deg)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 40,
            height: 40,
            marginLeft: -20,
            marginTop: -20,
            borderRadius: "50%",
            background: scheduleOrange,
          }}
        />
      </div>
      <div
        style={{
          fontSize: 72,
          fontWeight: 900,
          lineHeight: 1,
          letterSpacing: "0.02em",
        }}
      >
        {String(hours).padStart(2, "0")}:{String(minutes).padStart(2, "0")}
      </div>
    </div>
  );
};

const OpenNetworking: Page = () => (
  <SlideLayout>
    <div
      style={{
        height: "100%",
        padding: "0 104px",
        display: "grid",
        gridTemplateColumns: "1fr 660px",
        alignItems: "center",
        gap: 110,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        <CampText variant="title">自由交流</CampText>
        <div style={{ marginTop: 48 }}>
          <CampText variant="role" background={orange}>
            結束時間 13:30
          </CampText>
        </div>
      </div>
      <CurrentTimeClock />
    </div>
  </SlideLayout>
);

const BitCityLegendEventTitle: Page = () => (
  <EventTitlePage category="活動" title="破解位元城的都市傳說" time="with Each" />
);

const CheckpointActivityEventTitle: Page = () => (
  <EventTitlePage category="活動" title="闖關活動" time="with 艾洛" />
);

export const meta: SlideMeta = {
  title: "SITCON Camp 2026 活動日程",
  theme: "sitcon-camp-2026",
  createdAt: "2026-06-10T15:43:22.981Z",
};

export default [
  Cover,
  FiveDayOverview,
  DayOneAndTwo,
  PrepCourseTitle,
  BroadCourseTitle,
  WebSystemIntroTitle,
  DayOneAndTwo,
  DayThreeAndFour,
  BitCityLegendBrief,
  SecurityPuzzleBrief,
  DayFive,
  OpenSourcePhilosophyBrief,
  CommunityExpoAndWorldCafeBrief,
  Event2Title,
  Event5Title,
  OpenNetworking,
  BitCityLegendEventTitle,
  CheckpointActivityEventTitle,
] satisfies Page[];
