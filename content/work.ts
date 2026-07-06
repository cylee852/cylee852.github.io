export type WorkItem = {
  slug: string;
  title: string;
  summary: string;
  painPoints: string[];
  solutions: string[];
  liveUrl: string;
  liveLabel: string;
  liveNote: string;
  imageSrc: string;
  imageAlt: string;
};

export const workItems: WorkItem[] = [
  {
    slug: "factsheet-app",
    title: "Impact Analysis of Events on stock market",
    summary:
      "Analyze how market events affect stock prices based on history.",
    painPoints: [
      "When market event occurs (e.g. Trump said something on twitter), traders want to know how stock market reacted in the past for their trading decisions.",
      "Backtesting cannot be done quickly because these events are not stored in databases."
    ],
    solutions: [
      "A workflow that ask LLM to query web data that creates an ad-hoc event database for backtesting.",
      "Shows the sector returns, charts, and tables needed for quick review."
    ],
    liveUrl: "https://factsheet-backend-v1-317528908224.us-central1.run.app/app",
    liveLabel: "Open app",
    liveNote: "[Cloud Run / refresh if frozen]",
    imageSrc: "/w1.png",
    imageAlt: "Impact analysis of events on the financial markets dashboard",
  },
  {
    slug: "factsheet-sheets",
    title: "SEC Document Processor",
    summary:
      "Scans anomalies from 100+ 8/K or 10/K SEC filings automatically.",
    painPoints: [
      "Research firm / Hedge funds need to read 100+ 8-Ks and 10-Ks a day, which translate to expensive man-hour.",
      "Hidden or unusual disclosures are easy to miss in manual review."
    ],
    solutions: [
      "Fully customisable agentic columns that scales your question to 100+ documents at the same time",
      "Add data sources ranges from financial data to filings data.",
    ],
    liveUrl: "https://factsheet-backend-v3-317528908224.us-central1.run.app/sheets/gWp6MC09v8DtYAHdSQPZ",
    liveLabel: "Open work",
    liveNote: "[Cloud Run / register required / refresh if frozen]",
    imageSrc: "/w2.jpg",
    imageAlt: "Executive change review sheet interface",
  },
];

export function getWorkBySlug(slug: string) {
  return workItems.find((item) => item.slug === slug);
}
