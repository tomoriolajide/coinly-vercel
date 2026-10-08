import type { ReactNode } from "react";

type Props = {
  title: ReactNode;
  body?: ReactNode;
  before?: ReactNode;
  action: ReactNode;
  headingLevel?: "h2" | "h3";
  titleClassName?: string;
};

/** Blue CTA banner with the cyan orbit rings (Content Cards → CTA Banner). */
export function CtaBanner({ title, body, before, action, headingLevel = "h2", titleClassName = "cta__title" }: Props) {
  const Heading = headingLevel;
  return (
    <section className="cta">
      <svg className="cta__rings" viewBox="0 0 1458 430" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="none" stroke="var(--cyan-500)" strokeWidth="3">
          <ellipse cx="1330" cy="40" rx="240" ry="150" />
          <ellipse cx="1270" cy="60" rx="420" ry="250" />
          <ellipse cx="1200" cy="90" rx="640" ry="380" />
          <ellipse cx="560" cy="380" rx="360" ry="420" />
          <ellipse cx="320" cy="420" rx="520" ry="560" />
          <ellipse cx="120" cy="470" rx="660" ry="680" />
        </g>
      </svg>
      {before}
      <Heading className={titleClassName}>{title}</Heading>
      {body ? <p className="cta__body">{body}</p> : null}
      {action}
    </section>
  );
}
