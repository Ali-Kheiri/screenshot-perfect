import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Mascot } from "./kit";

const tab = "inline-flex h-12 items-center rounded-full px-5 text-sm font-bold text-muted-foreground transition hover:text-primary";
const tabActive = { className: "inline-flex h-12 items-center rounded-full px-5 text-sm font-bold bg-gradient-primary text-primary-foreground shadow-glow" };

export function BoardHeader({ title, intro, children }: { title: string; intro: string; children?: ReactNode }) {
  return (
    <header className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 pt-8">
      <nav aria-label="بخش‌های اصلی" className="flex w-fit gap-1 rounded-full bg-card p-1 shadow-card">
        <Link to="/" className={tab} activeProps={tabActive} activeOptions={{ exact: true }}>صفحه‌ها</Link>
        <Link to="/style-guide" className={tab} activeProps={tabActive}>راهنمای سبک</Link>
      </nav>
      <div className="flex items-center gap-4">
        <Mascot size={88} />
        <div className="min-w-0">
          <h1 className="text-2xl font-black sm:text-4xl">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">{intro}</p>
        </div>
      </div>
      {children}
    </header>
  );
}

export function BoardSection({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6">
      <div className="mx-auto max-w-7xl px-5">
        <h2 id={`${id}-title`} className="text-xl font-black">{title}</h2>
        {intro && <p className="mt-1 max-w-3xl text-sm leading-7 text-muted-foreground">{intro}</p>}
      </div>
      <div className="no-scrollbar mt-6 overflow-x-auto">
        <div className="mx-auto flex w-max max-w-none gap-10 px-6 pb-16 pt-2 xl:w-full xl:max-w-7xl xl:flex-wrap">{children}</div>
      </div>
    </section>
  );
}
