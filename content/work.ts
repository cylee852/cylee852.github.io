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
      "When a market event occurs (e.g. Trump said something on Twitter), traders want to know how the stock market reacted in the past to inform trading decisions.",
      "Backtesting cannot be done quickly because these events are not stored in databases.",
    ],
    solutions: [
      "A workflow that asks an LLM to query web data and create an ad hoc event database for backtesting.",
      "Shows sector returns, charts, and tables needed for quick review.",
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
      "Research firms and hedge funds need to read 100+ 8-Ks and 10-Ks a day, which translates to expensive manual effort.",
      "Hidden or unusual disclosures are easy to miss in manual review.",
    ],
    solutions: [
      "Fully customizable agentic columns that scale your questions across 100+ documents at the same time.",
      "Add data sources ranging from financial data to filings data.",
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
