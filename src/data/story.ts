export type StoryStep =
  | { type: "intro"; text: string; button: string }
  | { type: "question"; question: string; answers: string[]; hint?: string }
  | { type: "memory"; title: string; lines: string[] }
  | { type: "emotion"; lines: string[] }
  | { type: "fake_end"; text: string }
  | { type: "gift"; title: string; text: string; image?: string };

export type YearStoryConfig = {
  year: string;
  steps: StoryStep[];
};

const baseStoryTemplate: StoryStep[] = [
  {
    type: "intro",
    text: "เราตั้งใจทำสิ่งนี้ให้เธอ",
    button: "เริ่มเลื่อนลง",
  },
  {
    type: "question",
    question: "จำได้ไหมว่าเราเจอกันครั้งแรกที่ไหน?",
    answers: [
      "ที่เดิมที่เราแอบยิ้มให้กัน",
      "ตอนคุยกันครั้งแรก",
      "จำไม่ได้ แต่จำความรู้สึกได้",
    ],
    hint: "เลื่อนลงเพื่อให้คำถามค่อย ๆ เปิดออก",
  },
  {
    type: "question",
    question: "ใครงอนเก่งกว่ากัน?",
    answers: ["เธอ", "เรา", "พอ ๆ กัน"],
  },
  {
    type: "question",
    question: "เวลาไหนที่เรามีความสุขที่สุด?",
    answers: ["ตอนกินข้าวด้วยกัน", "ตอนเดินเล่น", "ตอนอยู่เฉย ๆ ด้วยกัน"],
  },
  {
    type: "question",
    question: "ทริปไหนที่เธอจำได้มากที่สุด?",
    answers: [
      "ทริปที่เหนื่อยแต่มีความสุข",
      "ทริปที่เต็มไปด้วยรูปถ่าย",
      "ทริปที่หัวเราะทั้งวัน",
    ],
  },
  {
    type: "memory",
    title: "{YEAR_LABEL} ที่ผ่านมา...",
    lines: [
      "เราหัวเราะด้วยกัน",
      "เราเหนื่อยด้วยกัน",
      "แต่เราก็เติบโตไปด้วยกัน",
    ],
  },
  {
    type: "emotion",
    lines: [
      "ขอบคุณที่อยู่ตรงนี้",
      "ขอบคุณทุกวันที่ผ่านมาด้วยกัน",
      "และขอบคุณอนาคตที่กำลังจะมา",
    ],
  },
  {
    type: "fake_end",
    text: "เดี๋ยวก่อน... ยังมีอีกอย่าง",
  },
  {
    type: "gift",
    title: "มองไปข้างหลังเธอ",
    text: "Digital + Reality merge moment.",
    image: "/gifts/{YEAR}.png",
  },
];

const yearLabelConfig: Record<string, string> = {
  "2026": "3 ปี",
};

export const supportedStoryYears = Object.keys(yearLabelConfig);

const resolvePlaceholders = (
  step: StoryStep,
  year: string,
  yearLabel: string,
): StoryStep => {
  if (step.type === "memory") {
    return {
      ...step,
      title: step.title
        .replaceAll("{YEAR_LABEL}", yearLabel)
        .replaceAll("{YEAR}", year),
    };
  }

  if (step.type === "gift") {
    return {
      ...step,
      image: step.image?.replaceAll("{YEAR}", year),
    };
  }

  return step;
};

export const getYearStoryConfig = (year: string): YearStoryConfig => {
  const fallbackYear = "2026";
  const targetYear = yearLabelConfig[year] ? year : fallbackYear;
  const yearLabel = yearLabelConfig[targetYear];

  return {
    year: targetYear,
    steps: baseStoryTemplate.map((step) =>
      resolvePlaceholders(step, targetYear, yearLabel),
    ),
  };
};

export const isSupportedStoryYear = (year: string) =>
  supportedStoryYears.includes(year);

export const defaultYearStoryConfig = getYearStoryConfig("2026");
