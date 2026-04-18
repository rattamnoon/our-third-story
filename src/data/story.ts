export type StoryStep =
  | { type: "intro"; text: string; button: string }
  | { type: "question"; question: string; answers: string[]; hint?: string }
  | { type: "memory"; title: string; lines: string[] }
  | { type: "emotion"; lines: string[] }
  | { type: "fake_end"; text: string }
  | { type: "gift"; title: string; text: string; image?: string };

export const storySteps: StoryStep[] = [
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
    title: "3 ปีที่ผ่านมา...",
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
    image:
      "/gifts/2026.png",
  },
];
