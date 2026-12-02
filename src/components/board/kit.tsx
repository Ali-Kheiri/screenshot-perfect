import type { ButtonHTMLAttributes, ReactNode } from "react";
import {
  BatteryFull,
  ChevronLeft,
  ChevronRight,
  Mic,
  Play,
  Signal,
  Wifi,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
/** Persian digits for anything shown on a screen. */
export const fa = (v: string | number) =>
  String(v).replace(/\d/g, (d) => FA_DIGITS[Number(d)] ?? d);

export const STUDENTS = [
  "علی رضایی",
  "محمد حسینی",
  "حسین کریمی",
  "مهدی احمدی",
  "رضا موسوی",
  "امیر جعفری",
  "یوسف نوری",
  "سجاد اکبری",
];

export type Tone = "primary" | "success" | "warning" | "danger" | "grape" | "teal" | "muted";

export const toneSoft: Record<Tone, string> = {
  primary: "bg-primary-soft text-primary",
  success: "bg-success-soft text-success-strong",
  warning: "bg-warning-soft text-warning-strong",
  danger: "bg-destructive-soft text-destructive",
  grape: "bg-grape-soft text-grape",
  teal: "bg-teal-soft text-teal",
  muted: "bg-muted text-muted-foreground",
};

/* ---------- Mascot ---------- */
export function Mascot({
  size = 72,
  mood = "happy",
  className,
}: {
  size?: number;
  mood?: "happy" | "cheer" | "sleepy";
  className?: string;
}) {
  const ink = "var(--primary-foreground)";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      className={cn("shrink-0", className)}
      role="img"
      aria-label="نشانک، دوست همراه"
    >
      <defs>
        <linearGradient id="mascot-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--primary-glow)" }} />
          <stop offset="1" style={{ stopColor: "var(--primary)" }} />
        </linearGradient>
      </defs>
      <path
        d="M22 10h52a16 16 0 0 1 16 16v32a16 16 0 0 1-16 16H52L35 88c-2 2-6 .6-6-2.4V74h-7A16 16 0 0 1 6 58V26a16 16 0 0 1 16-16Z"
        fill="url(#mascot-body)"
      />
      <path d="M30 20h18" stroke={ink} strokeOpacity=".45" strokeWidth="4" strokeLinecap="round" />
      {mood === "happy" && (
        <>
          <circle cx="35" cy="38" r="6" fill={ink} />
          <circle cx="61" cy="38" r="6" fill={ink} />
          <circle cx="36" cy="39" r="3" style={{ fill: "var(--foreground)" }} />
          <circle cx="62" cy="39" r="3" style={{ fill: "var(--foreground)" }} />
          <path d="M37 53q11 10 22 0" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
        </>
      )}
      {mood === "cheer" && (
        <>
          <path d="M29 40q6-8 12 0M55 40q6-8 12 0" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
          <path d="M36 50q12 16 24 0Z" fill={ink} />
          <path d="M82 4l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" style={{ fill: "var(--warning)" }} />
        </>
      )}
      {mood === "sleepy" && (
        <>
          <path d="M29 39h12M55 39h12" stroke={ink} strokeWidth="4" strokeLinecap="round" />
          <circle cx="48" cy="55" r="4" fill={ink} />
        </>
      )}
      <circle cx="25" cy="51" r="4.5" style={{ fill: "var(--warning)" }} opacity=".75" />
      <circle cx="71" cy="51" r="4.5" style={{ fill: "var(--warning)" }} opacity=".75" />
    </svg>
  );
}

/* ---------- Phone frame and screen shell ---------- */
export function Phone({
  code,
  label,
  note,
  children,
}: {
  code: string;
  label: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <figure className="flex w-[393px] shrink-0 flex-col gap-4" data-testid={`phone-${code}`}>
      <figcaption className="flex min-h-12 items-start gap-2 px-2">
        <span
          dir="ltr"
          className="grid h-7 min-w-7 shrink-0 place-items-center rounded-full bg-primary px-2 text-xs font-bold text-primary-foreground"
        >
          {code}
        </span>
        <div className="min-w-0">
          <p className="text-sm font-bold">{label}</p>
          {note && <p className="text-xs leading-5 text-muted-foreground">{note}</p>}
        </div>
      </figcaption>
      <div className="relative h-[852px] w-[393px] overflow-hidden rounded-[52px] bg-screen shadow-phone ring-[7px] ring-foreground">
        <div aria-hidden className="pointer-events-none absolute -left-16 -top-16 size-56 rounded-full bg-primary/20 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-20 top-72 size-48 rounded-full bg-primary-glow/25 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-10 left-10 size-52 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative flex h-full flex-col">
          <div dir="ltr" aria-hidden className="relative flex h-[52px] shrink-0 items-end justify-between px-8 pb-1 text-[13px] font-bold">
            <span>9:41</span>
            <span className="absolute left-1/2 top-3 h-7 w-28 -translate-x-1/2 rounded-full bg-foreground" />
            <span className="flex items-center gap-1">
              <Signal size={14} />
              <Wifi size={14} />
              <BatteryFull size={18} />
            </span>
          </div>
          {children}
        </div>
      </div>
    </figure>
  );
}

export function Screen({
  title,
  chip,
  children,
  footer,
  overlay,
}: {
  title: string;
  chip?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  overlay?: ReactNode;
}) {
  return (
    <>
      <header className="flex shrink-0 items-center gap-3 px-5 pb-3 pt-2">
        <button
          type="button"
          aria-label="بازگشت"
          className="grid size-12 shrink-0 place-items-center rounded-full bg-card shadow-card"
        >
          <ChevronRight size={22} />
        </button>
        <h3 className="min-w-0 flex-1 truncate text-lg font-extrabold">{title}</h3>
        {chip}
      </header>
      <div className="no-scrollbar flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-5 pb-6 pt-1 *:shrink-0">
        {children}
      </div>
      {footer && <div className="shrink-0 px-5 pb-7 pt-2">{footer}</div>}
      {overlay}
    </>
  );
}

/* ---------- Basics ---------- */
export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-3xl bg-card p-4 shadow-card", className)}>{children}</div>;
}

export function Chip({
  tone = "primary",
  icon: Icon,
  children,
  className,
}: {
  tone?: Tone;
  icon?: LucideIcon | undefined;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold",
        toneSoft[tone],
        className,
      )}
    >
      {Icon && <Icon size={12} strokeWidth={2.5} />}
      {children}
    </span>
  );
}

const btnVariant = {
  primary: "bg-gradient-primary text-primary-foreground shadow-glow",
  success: "bg-gradient-success text-success-foreground shadow-glow-success",
  soft: "bg-primary-soft text-primary",
  plain: "bg-card text-foreground shadow-card",
  warning: "bg-warning-soft text-warning-strong",
  danger: "bg-destructive-soft text-destructive",
} as const;

export function Btn({
  variant = "primary",
  icon: Icon,
  full,
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof btnVariant;
  icon?: LucideIcon | undefined;
  full?: boolean;
}) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        "inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition active:scale-95",
        btnVariant[variant],
        full && "w-full",
        className,
      )}
    >
      {Icon && <Icon size={18} strokeWidth={2.5} />}
      {children}
    </button>
  );
}

export function IconBubble({
  icon: Icon,
  tone = "primary",
  className,
}: {
  icon: LucideIcon;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span className={cn("grid size-11 shrink-0 place-items-center rounded-full", toneSoft[tone], className)}>
      <Icon size={20} strokeWidth={2.25} />
    </span>
  );
}

const AVATAR_TONES: Tone[] = ["primary", "grape", "teal", "warning", "success"];
export function Avatar({ name, i = 0, className }: { name: string; i?: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full text-base font-extrabold",
        toneSoft[AVATAR_TONES[i % AVATAR_TONES.length] ?? "primary"],
        className,
      )}
    >
      {name.slice(0, 1)}
    </span>
  );
}

export function SectionLabel({ children, trailing }: { children: ReactNode; trailing?: ReactNode }) {
  return (
    <div className="mt-1 flex items-center justify-between px-1">
      <p className="text-sm font-extrabold">{children}</p>
      {trailing}
    </div>
  );
}

export function Stat({ value, label, tone = "primary" }: { value: string; label: string; tone?: Tone }) {
  return (
    <div className={cn("flex-1 rounded-2xl px-2 py-3 text-center", toneSoft[tone])}>
      <p className="text-xl font-black">{value}</p>
      <p className="text-[11px] font-bold opacity-80">{label}</p>
    </div>
  );
}

export function Segmented({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange?: (v: string) => void;
}) {
  return (
    <div className="flex rounded-full bg-card p-1 shadow-card">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={o === value}
          onClick={() => onChange?.(o)}
          className={cn(
            "h-12 flex-1 rounded-full text-sm font-bold transition",
            o === value ? "bg-gradient-primary text-primary-foreground shadow-glow" : "text-muted-foreground",
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export function Switch({ on, onChange, label }: { on: boolean; onChange?: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange?.(!on)}
      className={cn(
        "flex h-12 w-20 shrink-0 items-center rounded-full p-1.5 transition",
        on ? "justify-end bg-gradient-success shadow-glow-success" : "justify-start bg-muted",
      )}
    >
      <span className="size-9 rounded-full bg-card shadow-card" />
    </button>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-full bg-primary/10 motion-reduce:animate-none", className)} />;
}

export function StatusDot({ tone, ring, mark }: { tone: "logged" | "missed" | "future"; ring?: boolean; mark?: boolean }) {
  return (
    <span className={cn("relative grid size-7 place-items-center rounded-full", ring && "ring-2 ring-primary")}>
      <span
        className={cn(
          "size-4 rounded-full",
          tone === "logged" && "bg-success",
          tone === "missed" && "bg-muted-foreground/30",
          tone === "future" && "border-2 border-dashed border-border",
        )}
      />
      {mark && <span className="absolute -left-0.5 -top-0.5 size-2.5 rounded-full bg-destructive ring-2 ring-card" />}
    </span>
  );
}

/* ---------- Week strip ---------- */
export const WEEKDAYS = ["ش", "ی", "د", "س", "چ", "پ", "ج"];

export function WeekStrip({
  start = 7,
  today = 4,
  dots = [0, 2, 4],
}: {
  start?: number;
  today?: number;
  dots?: number[];
}) {
  return (
    <Card className="p-3">
      <div className="mb-2 flex items-center justify-between px-1">
        <button type="button" aria-label="هفتهٔ قبل" className="grid size-12 place-items-center rounded-full text-muted-foreground">
          <ChevronRight size={20} />
        </button>
        <p className="text-sm font-bold">
          {fa(start)} تا {fa(start + 6)} آذر
        </p>
        <button type="button" aria-label="هفتهٔ بعد" className="grid size-12 place-items-center rounded-full text-muted-foreground">
          <ChevronLeft size={20} />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((d, i) => (
          <button
            key={d}
            type="button"
            aria-current={i === today ? "date" : undefined}
            className={cn(
              "flex min-h-16 flex-col items-center justify-center gap-0.5 rounded-2xl text-xs font-bold",
              i === today ? "bg-gradient-primary text-primary-foreground shadow-glow" : "text-muted-foreground",
            )}
          >
            <span>{d}</span>
            <span className={cn("text-base font-black", i !== today && "text-foreground")}>{fa(start + i)}</span>
            <span
              className={cn(
                "size-1.5 rounded-full",
                !dots.includes(i) && "opacity-0",
                i === today ? "bg-primary-foreground" : "bg-primary",
              )}
            />
          </button>
        ))}
      </div>
    </Card>
  );
}

/* ---------- Month calendar (Azar starts on Sunday) ---------- */
export function MonthCalendar({ missed = [4, 9], today = 11 }: { missed?: number[]; today?: number }) {
  const cells: (number | null)[] = [null, ...Array.from({ length: 30 }, (_, i) => i + 1)];
  return (
    <Card>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-extrabold">آذر {fa(1405)}</p>
        <div className="flex gap-2 text-[11px] font-bold text-muted-foreground">
          <span className="flex items-center gap-1"><i className="size-2.5 rounded-full bg-success" />ثبت‌شده</span>
          <span className="flex items-center gap-1"><i className="size-2.5 rounded-full bg-warning" />جامانده</span>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-y-1.5 text-center">
        {WEEKDAYS.map((d) => (
          <span key={d} className="text-[11px] font-bold text-muted-foreground">{d}</span>
        ))}
        {cells.map((n, i) => (
          <span key={i} className="grid place-items-center">
            {n !== null && (
              <span
                className={cn(
                  "grid size-9 place-items-center rounded-full text-xs font-bold",
                  n > today && "text-muted-foreground",
                  n < today && !missed.includes(n) && "bg-success-soft text-success-strong",
                  n < today && missed.includes(n) && "bg-warning-soft text-warning-strong",
                  n === today && "bg-card text-primary ring-2 ring-primary",
                )}
              >
                {fa(n)}
              </span>
            )}
          </span>
        ))}
      </div>
    </Card>
  );
}

/* ---------- Audio ---------- */
const BARS = [6, 12, 18, 10, 22, 14, 8, 20, 16, 10, 24, 12, 18, 8, 14, 20, 10, 16, 6, 12, 18, 22, 10, 14];

export function Waveform({ played = 9, live }: { played?: number; live?: boolean }) {
  return (
    <span aria-hidden className="flex h-7 min-w-0 flex-1 items-center gap-[3px] overflow-hidden">
      {BARS.map((h, i) => (
        <i
          key={i}
          style={{ height: h, animationDelay: `${i * 70}ms` }}
          className={cn(
            "w-[3px] shrink-0 rounded-full",
            i < played ? "bg-primary" : "bg-primary/25",
            live && "animate-pulse bg-destructive motion-reduce:animate-none",
          )}
        />
      ))}
    </span>
  );
}

export function AudioPlayer({ label, dur = "0:42" }: { label?: string; dur?: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-primary-soft/60 p-2">
      <button
        type="button"
        aria-label={label ? `پخش ${label}` : "پخش"}
        className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow"
      >
        <Play size={18} fill="currentColor" />
      </button>
      <div className="min-w-0 flex-1">
        {label && <p className="mb-0.5 truncate text-[11px] font-bold text-muted-foreground">{label}</p>}
        <Waveform />
      </div>
      <span className="pl-2 text-xs font-bold text-muted-foreground">{fa(dur)}</span>
    </div>
  );
}

export function Recorder({ recording }: { recording: boolean }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative grid size-40 place-items-center">
        {recording && (
          <>
            <span className="absolute size-32 animate-ping rounded-full bg-destructive/20 motion-reduce:animate-none" />
            <span className="absolute size-36 rounded-full bg-destructive/10" />
          </>
        )}
        <button
          type="button"
          aria-label={recording ? "پایان ضبط" : "شروع ضبط"}
          className={cn(
            "relative grid size-24 place-items-center rounded-full text-primary-foreground",
            recording ? "bg-destructive" : "bg-gradient-primary shadow-glow",
          )}
        >
          <Mic size={40} />
        </button>
      </div>
      <p className="text-2xl font-black tabular-nums">{fa(recording ? "00:18" : "00:00")}</p>
      <div className="flex w-full justify-center px-6">
        <Waveform played={0} live={recording} />
      </div>
      <p className="text-xs font-bold text-muted-foreground">
        {recording ? "دارم گوش می‌دم… برای پایان دوباره بزن" : "برای شروع ضبط، میکروفون را بزن"}
      </p>
    </div>
  );
}

/* ---------- Timeline, podium, leaderboard, toast ---------- */
export function Step({
  n,
  title,
  meta,
  tone = "primary",
  last,
  children,
}: {
  n: number;
  title: string;
  meta?: string;
  tone?: Tone;
  last?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center">
        <span className={cn("grid size-9 shrink-0 place-items-center rounded-full text-sm font-black", toneSoft[tone])}>
          {fa(n)}
        </span>
        {!last && <span className="mt-1 w-0.5 flex-1 rounded-full bg-border" />}
      </div>
      <div className={cn("flex min-w-0 flex-1 flex-col gap-2", !last && "pb-4")}>
        <div className="flex min-h-9 items-center justify-between gap-2">
          <p className="text-sm font-extrabold">{title}</p>
          {meta && <p className="text-[11px] font-bold text-muted-foreground">{meta}</p>}
        </div>
        {children}
      </div>
    </div>
  );
}

export function Podium({ top }: { top: { name: string; score: number }[] }) {
  const slots = [
    { rank: 2, h: "h-20", tone: "bg-primary-soft text-primary" },
    { rank: 1, h: "h-28", tone: "bg-gradient-primary text-primary-foreground shadow-glow" },
    { rank: 3, h: "h-14", tone: "bg-warning-soft text-warning-strong" },
  ];
  return (
    <div className="flex items-end justify-center gap-2 px-2 pt-2">
      {slots.map((s) => {
        const p = top[s.rank - 1];
        if (!p) return null;
        return (
          <div key={s.rank} className="flex flex-1 flex-col items-center gap-1.5">
            <Avatar name={p.name} i={s.rank} className={s.rank === 1 ? "size-14 ring-4 ring-warning" : ""} />
            <p className="w-full truncate text-center text-xs font-bold">{p.name}</p>
            <div className={cn("flex w-full flex-col items-center justify-center rounded-t-3xl", s.h, s.tone)}>
              <span className="text-lg font-black">{fa(p.score)}</span>
              <span className="text-[11px] font-bold opacity-80">رتبهٔ {fa(s.rank)}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function LeaderRow({ rank, name, score, me }: { rank: number; name: string; score: number; me?: boolean }) {
  return (
    <div
      className={cn(
        "flex min-h-14 items-center gap-3 rounded-3xl px-3 py-2",
        me ? "bg-gradient-primary text-primary-foreground shadow-glow" : "bg-card shadow-card",
      )}
    >
      <span className="w-6 text-center text-sm font-black">{fa(rank)}</span>
      <Avatar name={name} i={rank} className="size-10" />
      <p className="min-w-0 flex-1 truncate text-sm font-bold">{me ? `${name} (من)` : name}</p>
      <span className="text-base font-black">{fa(score)}</span>
    </div>
  );
}

export function Toast({
  icon: Icon,
  tone,
  title,
  body,
}: {
  icon: LucideIcon;
  tone: Tone;
  title: string;
  body: string;
}) {
  return (
    <div role="status" className="flex items-center gap-3 rounded-3xl bg-card p-3 shadow-card">
      <IconBubble icon={Icon} tone={tone} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-extrabold">{title}</p>
        <p className="truncate text-xs text-muted-foreground">{body}</p>
      </div>
    </div>
  );
}

export function EmptyState({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
      <Mascot size={120} mood="sleepy" />
      <p className="text-lg font-extrabold">{title}</p>
      <p className="text-sm leading-6 text-muted-foreground">{body}</p>
      {action}
    </div>
  );
}
