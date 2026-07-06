import type { ComponentType, SVGProps } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaLinkedinIn } from "react-icons/fa6";

import { workItems } from "@/content/work";

type SocialIcon = ComponentType<SVGProps<SVGSVGElement>>;

const socialLinks = [
  {
    href: "https://www.linkedin.com/in/roger-cy-lee/",
    label: "LinkedIn",
    icon: LinkedInIcon,
  },
  {
    href: "https://github.com/cylee852",
    label: "GitHub",
    icon: GitHubIcon,
  },
] as const satisfies ReadonlyArray<{
  href: string;
  label: string;
  icon: SocialIcon;
}>;

type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  impact: string;
  location?: string;
};

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <FaLinkedinIn {...props} className={`h-5 w-5 ${props.className ?? ""}`} />
  );
}

function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="0 0 98 96"
      aria-hidden="true"
      className={`h-5 w-5 fill-current ${props.className ?? ""}`}
    >
      <path d="M41.4395 69.3848C28.8066 67.8535 19.9062 58.7617 19.9062 46.9902C19.9062 42.2051 21.6289 37.0371 24.5 33.5918C23.2559 30.4336 23.4473 23.7344 24.8828 20.959C28.7109 20.4805 33.8789 22.4902 36.9414 25.2656C40.5781 24.1172 44.4062 23.543 49.0957 23.543C53.7852 23.543 57.6133 24.1172 61.0586 25.1699C64.0254 22.4902 69.2891 20.4805 73.1172 20.959C74.457 23.543 74.6484 30.2422 73.4043 33.4961C76.4668 37.1328 78.0937 42.0137 78.0937 46.9902C78.0937 58.7617 69.1934 67.6621 56.3691 69.2891C59.623 71.3945 61.8242 75.9883 61.8242 81.252V91.2051C61.8242 94.0762 64.2168 95.7031 67.0879 94.5547C84.4102 87.9512 98 70.6289 98 49.1914C98 22.1074 75.9883 6.69539e-7 48.9043 4.309e-7C21.8203 1.92261e-7 -1.9479e-7 22.1074 -4.3343e-7 49.1914C-6.20631e-7 70.4375 13.4941 88.0469 31.6777 94.6504C34.2617 95.6074 36.75 93.8848 36.75 91.3008V83.6445C35.4102 84.2188 33.6875 84.6016 32.1562 84.6016C25.8398 84.6016 22.1074 81.1563 19.4277 74.7441C18.375 72.1602 17.2266 70.6289 15.0254 70.3418C13.877 70.2461 13.4941 69.7676 13.4941 69.1934C13.4941 68.0449 15.4082 67.1836 17.3223 67.1836C20.0977 67.1836 22.4902 68.9063 24.9785 72.4473C26.8926 75.2227 28.9023 76.4668 31.2949 76.4668C33.6875 76.4668 35.2187 75.6055 37.4199 73.4043C39.0469 71.7773 40.291 70.3418 41.4395 69.3848Z" />
    </svg>
  );
}

const experienceItems: ExperienceItem[] = [
  {
    role: "Engineering Founder",
    company: "factsheet.ai",
    period: "May 2024 - Present",
    impact:
      "Deployed an agentic workflow used by 5 investment research firms and hedge funds to review filings, analyze market reactions faster, and backtest sector moves from web data.",
  },
  {
    role: "Consulting Director",
    company: "Advanced Insights Ltd.",
    period: "2022 - Present",
    impact:
      "Built a streamlined financial model for NEOM The Line, cutting a 2-hour McKinsey workflow to 30 minutes, and completed financial modelling for multiple M&A and fundraising projects across pharmacy and space deals in the UK.",
  },
  {
    role: "Private Equity Investor",
    company: "Ocean Equity Partners",
    period: "Past",
    impact:
      "Supported a $200m growth-stage portfolio, helping source and diligence stronger leads and take 5+ companies to IPO on HKEX and Nasdaq.",
  },
  {
    role: "Fixed Income Specialist",
    company: "Bloomberg LP",
    period: "2014 - 2015",
    location: "Hong Kong SAR",
    impact:
      "Supported fixed income clients in Hong Kong by helping them use market data and analytics tools to move faster from data to action.",
  },
];

const achievementItems = [
  "Champion in ACM Hong Kong Programming Contest (2014).",
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 items-center justify-center px-6 py-16 sm:px-8 lg:px-10">
      <section className="flex w-full flex-col items-center text-center">
        <Image
          src="/Roger-headshot.png"
          alt="Roger Lee headshot"
          width={224}
          height={224}
          priority
          className="h-48 w-48 rounded-full border border-stone-200 object-cover object-[50%_44%] shadow-[0_12px_28px_rgba(0,0,0,0.08)] sm:h-52 sm:w-52"
        />
        <div className="mt-6">
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
            Roger Lee
          </h1>
          <div className="mx-auto mt-5 h-px w-14 bg-stone-900" />
          <p className="mt-5 text-[0.68rem] font-medium tracking-[0.22em] text-stone-600">
            Ex-PE Investor turned{" "}
            <span className="block">Data & Software Engineer</span>
          </p>
          <div className="mt-4 flex items-center justify-center gap-4">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="text-stone-700 transition hover:text-stone-950"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-7 max-w-xl text-sm leading-6 text-stone-700">
          I enjoy building things people love.
        </p>
        <p className="mt-3 max-w-xl text-sm leading-6 text-stone-700">
          Self-taught software engineer, with the blog in the top nav and the
          rest of the site focused on the profile.
        </p>

        <section className="mt-14 w-full text-left">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-stone-500">
            Highlight Portfolio
          </p>
          <ul className="mt-5 list-disc space-y-4 pl-5">
            {workItems.map((item) => (
              <li key={item.slug} className="text-sm leading-6 text-stone-700">
                <Link
                  href={`/work/${item.slug}`}
                  className="font-medium text-stone-950 underline underline-offset-4"
                >
                  {item.title}
                </Link>{" "}
                {item.summary}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 w-full text-left">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-stone-500">
            Experience
          </p>
          <ul className="mt-5 list-disc space-y-4 pl-5 text-sm leading-6 text-stone-700">
            {experienceItems.map((item) => (
              <li key={`${item.company}-${item.role}`} className="text-stone-700">
                <span className="font-medium text-stone-950">
                  {item.role} · {item.company}
                </span>{" "}
                <span className="text-stone-500">({item.period})</span>
                {item.location ? (
                  <>
                    {" "}
                    <span className="text-stone-500">{item.location}</span>
                  </>
                ) : null}
                <> {item.impact}</>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 w-full text-left">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-stone-500">
            Achievements
          </p>
          <ul className="mt-5 list-disc space-y-4 pl-5 text-sm leading-6 text-stone-700">
            {achievementItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </section>
    </main>
  );
}
