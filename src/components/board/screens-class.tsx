import { useState, type ReactNode } from "react";
import {
  BookOpen,
  BookOpenCheck,
  CalendarDays,
  Check,
  ChevronLeft,
  ClipboardCheck,
  Clock,
  LayoutGrid,
  ListChecks,
  Lock,
  Mic,
  Minus,
  Plus,
  Sparkles,
  Star,
  Trophy,
  Undo2,
  Users,
  type LucideIcon,
} from "lucide-react";

import {
  activityKinds,
  entryCards,
  submissionSubtypes,
  type ActivityKind,
  type ClassType,
  type EntryCard,
  type Subtype,
} from "@/lib/class-rules";
import { cn } from "@/lib/utils";

import {
  AudioPlayer,
  Avatar,
  Btn,
  Card,
  Chip,
  EmptyState,
  IconBubble,
  Mascot,
  Screen,
  SectionLabel,
  Segmented,
  Skeleton,
  Stat,
  Step,
  STUDENTS,
  WeekStrip,
  fa,
  type Tone,
} from "./kit";

export const SUBTYPE_LABEL: Record<Subtype, string> = {
  recitation: "قرائت",
  reading: "روخوانی",
  tavashih: "توشیح",
  tartil: "ترتیل",
  anthem: "سرود",
};

export type TaskStatus = "none" | "submitted" | "change" | "resubmitted" | "closed";
export const STATUS: Record<TaskStatus, { label: string; tone: Tone }> = {
  none: { label: "ارسال‌نشده", tone: "muted" },
  submitted: { label: "ارسال‌شده", tone: "primary" },
  change: { label: "نیاز به اصلاح", tone: "warning" },
  resubmitted: { label: "ارسال مجدد", tone: "teal" },
  closed: { label: "بسته‌شده", tone: "success" },
};

/* ---------- Branch page changes ---------- */
const ENTRY: Record<EntryCard, { title: string; sub: string; icon: LucideIcon; tone: Tone }> = {
  sessions: { title: "جلسات", sub: "فهرست جلسه‌های کلاس", icon: CalendarDays, tone: "primary" },
  attendance: { title: "حضور و غیاب", sub: "ثبت حاضر و غایب", icon: ClipboardCheck, tone: "teal" },
  leaderboard: { title: "جدول امتیازات", sub: "رتبه‌بندی کلاس", icon: Trophy, tone: "warning" },
  dailyLog: { title: "گزارش روزانهٔ حفظ", sub: "حفظ جدید و مرور هر روز", icon: BookOpenCheck, tone: "success" },
  weeklyOverview: { title: "نمای هفتگی کلاس", sub: "کل هفته در یک نگاه", icon: LayoutGrid, tone: "grape" },
  tasks: { title: "تکالیف", sub: "ارسال صوت و بازخورد", icon: ListChecks, tone: "grape" },
};

export function BranchChanges({ type }: { type: ClassType }) {
  const hifz = type === "hifz";
  return (
    <Screen
      title={hifz ? "حفظ جزء سی‌ام" : "قرائت و ترتیل"}
      chip={<Chip tone={hifz ? "success" : "grape"}>{hifz ? "کلاس حفظ" : "کلاس عمومی"}</Chip>}
    >
      <div className="rounded-3xl border-2 border-dashed border-border p-4">
        <p className="mb-3 text-xs font-bold text-muted-foreground">صفحهٔ فعلی کلاس — بدون تغییر</p>
        <div className="flex items-center gap-3">
          <Skeleton className="size-12" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-2/3" />
            <Skeleton className="h-3 w-1/3" />
          </div>
        </div>
        <Skeleton className="mt-4 h-16 w-full rounded-2xl" />
      </div>

      <SectionLabel trailing={<Chip tone="warning" icon={Plus}>اضافه می‌شود</Chip>}>ورودی‌های جدید</SectionLabel>
      <div className="grid grid-cols-2 gap-3">
        {entryCards(type).map((key) => {
          const e = ENTRY[key];
          const typed = key === "dailyLog" || key === "weeklyOverview" || key === "tasks";
          return (
            <div key={key} className="relative flex min-h-32 flex-col gap-2 rounded-3xl bg-card p-4 shadow-card outline-2 outline-dashed outline-warning">
              <IconBubble icon={e.icon} tone={e.tone} />
              <p className="text-sm font-extrabold">{e.title}</p>
              <p className="text-[11px] leading-4 text-muted-foreground">{e.sub}</p>
              <Chip tone={typed ? "warning" : "muted"} className="absolute left-3 top-3">
                {typed ? (hifz ? "فقط حفظ" : "غیر حفظ") : "همیشه"}
              </Chip>
            </div>
          );
        })}
      </div>

      <Card className="bg-warning-soft shadow-none">
        <p className="mb-1 text-xs font-extrabold text-warning-strong">یادداشت طراحی</p>
        <ul className="list-disc space-y-1 pr-4 text-xs leading-5 text-warning-strong">
          {hifz ? (
            <>
              <li>جدول امتیازات فقط گروه «حفظ» را نشان می‌دهد.</li>
              <li>توشیح در کلاس حفظ هیچ‌جا وجود ندارد: نه نوع، نه فیلتر، نه گروه امتیاز.</li>
              <li>کارت «تکالیف» نمایش داده نمی‌شود.</li>
            </>
          ) : (
            <>
              <li>جدول امتیازات دو گروه دارد: «حفظ» و «قرائت».</li>
              <li>گروه قرائت: قرائت، روخوانی، توشیح، ترتیل و سرود.</li>
              <li>گزارش روزانه و نمای هفتگی نمایش داده نمی‌شوند.</li>
            </>
          )}
        </ul>
      </Card>
    </Screen>
  );
}

/* ---------- A. Session list ---------- */
const SESSIONS = [
  { title: "جلسهٔ ۱۴ · مرور سورهٔ نبأ", when: "چهارشنبه ۱۱ آذر · ۱۶:۳۰", present: 15, absent: 3, applied: true, acts: 3, mine: "present", due: 2 },
  { title: "جلسهٔ ۱۳ · تمرین ترتیل", when: "دوشنبه ۹ آذر · ۱۶:۳۰", present: 16, absent: 2, applied: true, acts: 2, mine: "absent", due: 0 },
  { title: "جلسهٔ ۱۲ · حفظ سورهٔ نازعات", when: "شنبه ۷ آذر · ۱۶:۳۰", present: 17, absent: 1, applied: false, acts: 1, mine: "present", due: 1 },
] as const;

export function SessionList({ role, empty }: { role: "instructor" | "student"; empty?: boolean }) {
  const instructor = role === "instructor";
  const add = instructor ? <Btn icon={Plus} full>جلسهٔ جدید</Btn> : undefined;
  return (
    <Screen title="جلسات" chip={<Chip>آذر {fa(1405)}</Chip>} footer={empty ? undefined : add}>
      <WeekStrip dots={empty ? [] : [0, 2, 4]} />
      {empty ? (
        <EmptyState
          title="این هفته جلسه‌ای نداریم"
          body={instructor ? "اولین جلسهٔ این هفته را بساز تا حضور و غیاب و فعالیت‌ها شروع شود." : "هر وقت استاد جلسه‌ای بسازد، همین‌جا می‌بینی."}
          action={add}
        />
      ) : (
        SESSIONS.map((s) => (
          <Card key={s.title} className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-[15px] font-extrabold">{fa(s.title)}</p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock size={12} /> {fa(s.when)}
                </p>
              </div>
              <ChevronLeft size={18} className="mt-1 shrink-0 text-muted-foreground" />
            </div>
            {instructor ? (
              <div className="flex flex-wrap gap-1.5">
                <Chip tone="success">{fa(s.present)} حاضر</Chip>
                <Chip tone="danger">{fa(s.absent)} غایب</Chip>
                <Chip tone={s.applied ? "primary" : "muted"} icon={s.applied ? Sparkles : undefined}>
                  {s.applied ? "امتیاز اعمال شد" : "امتیاز اعمال نشده"}
                </Chip>
              </div>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                <Chip tone={s.mine === "present" ? "success" : "danger"}>
                  {s.mine === "present" ? "حاضر بودی" : "غایب بودی"}
                </Chip>
                {s.due > 0 && <Chip tone="warning" icon={Clock}>{fa(s.due)} تکلیف در انتظار</Chip>}
              </div>
            )}
            <div className="flex items-center gap-1.5 border-t border-border pt-3">
              <span className="text-xs font-bold text-muted-foreground">{fa(s.acts)} فعالیت</span>
              <span className="flex-1" />
              <Chip tone="grape">مرور و حفظ</Chip>
              {s.acts > 1 && <Chip tone="teal">ترتیل</Chip>}
              {s.acts > 2 && <Chip tone="warning">توشیح</Chip>}
            </div>
          </Card>
        ))
      )}
    </Screen>
  );
}

/* ---------- B. Session detail ---------- */
function PointsRow({ title, amount, applied, tone }: { title: string; amount: string; applied?: string; tone: Tone }) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl bg-muted/60 p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-bold">{title}</p>
        <Chip tone={tone}>{amount}</Chip>
      </div>
      <div className="flex items-center justify-between gap-2">
        <Chip tone={applied ? "success" : "muted"} icon={applied ? Check : undefined}>
          {applied ? `اعمال شد · ${applied}` : "اعمال نشده"}
        </Chip>
        {applied ? (
          <Btn variant="plain" icon={Undo2}>بازگردانی</Btn>
        ) : (
          <Btn variant="soft">اعمال</Btn>
        )}
      </div>
    </div>
  );
}

export function SessionDetail() {
  const acts: { title: string; type: string; meta: string; icon: LucideIcon; tone: Tone }[] = [
    { title: "مرور سورهٔ نبأ", type: "مرور و حفظ", meta: "۱۵ از ۱۸ نمره ثبت شده", icon: BookOpen, tone: "grape" },
    { title: "ترتیل آیات ۱ تا ۱۶", type: "ترتیل", meta: "مهلت: جمعه ۱۳ آذر", icon: Mic, tone: "teal" },
    { title: "توشیح «یا رسول‌الله»", type: "توشیح", meta: "مهلت: یکشنبه ۱۵ آذر", icon: Mic, tone: "warning" },
  ];
  return (
    <Screen title="جلسهٔ ۱۴" chip={<Chip icon={CalendarDays}>{fa("11 آذر · 16:30")}</Chip>} footer={<Btn icon={Plus} full>فعالیت جدید</Btn>}>
      <Card className="flex flex-col gap-3">
        <div className="flex gap-2">
          <Stat value={fa(15)} label="حاضر" tone="success" />
          <Stat value={fa(2)} label="غایب" tone="danger" />
          <Stat value={fa(1)} label="ثبت‌نشده" tone="muted" />
        </div>
        <Btn variant="soft" icon={Users} full>حضور و غیاب</Btn>
      </Card>
      <Card className="flex flex-col gap-2">
        <p className="text-sm font-extrabold">امتیاز گروهی</p>
        <PointsRow title="امتیاز به همهٔ حاضران" amount={fa("+5")} applied={fa("16:45")} tone="success" />
        <PointsRow title="کسر امتیاز از همهٔ غایبان" amount={fa("−3")} tone="danger" />
      </Card>
      <SectionLabel>فعالیت‌های این جلسه</SectionLabel>
      {acts.map((a) => (
        <Card key={a.title} className="flex items-center gap-3 p-3">
          <IconBubble icon={a.icon} tone={a.tone} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-extrabold">{a.title}</p>
            <p className="truncate text-xs text-muted-foreground">{a.meta}</p>
          </div>
          <Chip tone={a.tone}>{a.type}</Chip>
        </Card>
      ))}
    </Screen>
  );
}

/* ---------- C. Attendance sheet ---------- */
type Mark = "present" | "absent" | "unmarked";
export function AttendanceSheet() {
  const [marks, setMarks] = useState<Mark[]>(["present", "present", "absent", "present", "unmarked", "present", "absent", "unmarked"]);
  const count = (m: Mark) => marks.filter((x) => x === m).length;
  const set = (i: number, m: Mark) => setMarks((prev) => prev.map((x, j) => (j === i ? (x === m ? "unmarked" : m) : x)));
  return (
    <Screen title="حضور و غیاب" chip={<Chip>جلسهٔ {fa(14)}</Chip>} footer={<Btn icon={Check} full>ذخیرهٔ حضور و غیاب</Btn>}>
      <Card className="flex items-center gap-2 p-3">
        <div className="flex flex-1 flex-wrap gap-1.5">
          <Chip tone="success">{fa(count("present"))} حاضر</Chip>
          <Chip tone="danger">{fa(count("absent"))} غایب</Chip>
          <Chip tone="muted">{fa(count("unmarked"))} ثبت‌نشده</Chip>
        </div>
        <Btn variant="soft" onClick={() => setMarks((p) => p.map(() => "present"))}>همه حاضر</Btn>
      </Card>
      {STUDENTS.map((name, i) => {
        const m = marks[i] ?? "unmarked";
        return (
          <Card key={name} className="flex items-center gap-3 p-3">
            <Avatar name={name} i={i} />
            <p className="min-w-0 flex-1 truncate text-sm font-bold">{name}</p>
            <div role="group" aria-label={`وضعیت ${name}`} className="flex rounded-full bg-muted p-1">
              <button
                type="button"
                aria-pressed={m === "present"}
                onClick={() => set(i, "present")}
                className={cn("h-12 rounded-full px-4 text-xs font-extrabold transition", m === "present" ? "bg-gradient-success text-success-foreground shadow-glow-success" : "text-muted-foreground")}
              >
                حاضر
              </button>
              <button
                type="button"
                aria-pressed={m === "absent"}
                onClick={() => set(i, "absent")}
                className={cn("h-12 rounded-full px-4 text-xs font-extrabold transition", m === "absent" ? "bg-destructive text-destructive-foreground" : "text-muted-foreground")}
              >
                غایب
              </button>
            </div>
          </Card>
        );
      })}
    </Screen>
  );
}

/* ---------- D. Create activity ---------- */
function Field({ label, value, placeholder, trailing, tall }: { label: string; value?: string; placeholder?: string; trailing?: ReactNode; tall?: boolean }) {
  return (
    <div>
      <p className="mb-1.5 px-1 text-xs font-bold text-muted-foreground">{label}</p>
      <div className={cn("flex gap-2 rounded-2xl bg-card px-4 text-sm shadow-card", tall ? "min-h-20 items-start py-3" : "min-h-13 items-center")}>
        <span className={cn("min-w-0 flex-1", value ? "font-bold" : "text-muted-foreground")}>{value ?? placeholder}</span>
        {trailing}
      </div>
    </div>
  );
}

const KIND: Record<ActivityKind, { title: string; sub: string; icon: LucideIcon; tone: Tone }> = {
  memorization: { title: "مرور و حفظ", sub: "استاد نمره می‌دهد", icon: BookOpen, tone: "grape" },
  submission: { title: "تکلیف ارسالی", sub: "دانش‌آموز صوت می‌فرستد", icon: Mic, tone: "teal" },
};

export function CreateActivity({ type, initial }: { type: ClassType; initial: ActivityKind }) {
  const kinds = activityKinds(type);
  const [kind, setKind] = useState<ActivityKind>(kinds.includes(initial) ? initial : "memorization");
  const subtypes = submissionSubtypes(type);
  const [sub, setSub] = useState<Subtype>("tartil");
  return (
    <Screen title="فعالیت جدید" chip={<Chip tone={type === "hifz" ? "success" : "grape"}>{type === "hifz" ? "کلاس حفظ" : "کلاس عمومی"}</Chip>} footer={<Btn icon={Check} full>ساخت فعالیت</Btn>}>
      <SectionLabel>نوع فعالیت</SectionLabel>
      <div className="grid grid-cols-2 gap-3">
        {kinds.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={k === kind}
            onClick={() => setKind(k)}
            className={cn("flex min-h-28 flex-col items-start gap-2 rounded-3xl bg-card p-4 text-right shadow-card", k === kind && "ring-2 ring-primary")}
          >
            <IconBubble icon={KIND[k].icon} tone={KIND[k].tone} />
            <span className="text-sm font-extrabold">{KIND[k].title}</span>
            <span className="text-[11px] text-muted-foreground">{KIND[k].sub}</span>
          </button>
        ))}
        {kinds.length === 1 && (
          <div className="flex min-h-28 flex-col justify-center gap-1 rounded-3xl border-2 border-dashed border-border p-4 text-xs leading-5 text-muted-foreground">
            <Lock size={16} />
            در کلاس حفظ تکلیف ارسالی نداریم.
          </div>
        )}
      </div>
      {kind === "memorization" ? (
        <>
          <Field label="عنوان" value="مرور سورهٔ نبأ" />
          <Field label="تاریخ" value={fa("چهارشنبه ۱۱ آذر ۱۴۰۵")} trailing={<Chip tone="muted">خودکار · قابل ویرایش</Chip>} />
          <Card className="flex items-center gap-3 bg-primary-soft shadow-none">
            <Mascot size={48} />
            <p className="text-xs leading-5 text-primary">بعد از ساخت، برای هر دانش‌آموز نمره و یادداشت کوتاه ثبت می‌کنی.</p>
          </Card>
        </>
      ) : (
        <>
          <Field label="عنوان" value="ترتیل آیات ۱ تا ۱۶" />
          <div>
            <p className="mb-1.5 px-1 text-xs font-bold text-muted-foreground">نوع تکلیف</p>
            <div className="flex flex-wrap gap-2">
              {subtypes.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={s === sub}
                  onClick={() => setSub(s)}
                  className={cn("h-12 rounded-full px-4 text-sm font-bold", s === sub ? "bg-gradient-primary text-primary-foreground shadow-glow" : "bg-card text-muted-foreground shadow-card")}
                >
                  {SUBTYPE_LABEL[s]}
                </button>
              ))}
            </div>
          </div>
          <Field label="توضیحات" tall placeholder="مثلاً: با صدای آرام و شمرده بخوان و وقف‌ها را رعایت کن." />
          <div className="grid grid-cols-2 gap-3">
            <Field label="مهلت ارسال" value={fa("جمعه ۱۳ آذر · ۲۰:۰۰")} />
            <Field label="حداکثر نمره" value={fa(20)} />
          </div>
          <Field label="صوت نمونهٔ استاد (اختیاری)" placeholder="ضبط یا انتخاب فایل" trailing={<IconBubble icon={Mic} tone="primary" className="size-10" />} />
        </>
      )}
    </Screen>
  );
}

/* ---------- E. Memorization scoring grid ---------- */
export function ScoringGrid() {
  const scores = [19, 17, 20, 15, null, 18, 16, null];
  const notes = ["عالی و روان", "دو اشتباه در آیهٔ ۱۲", "بدون غلط", "نیاز به مرور بیشتر", "", "خوب بود", "وقف‌ها دقیق‌تر", ""];
  return (
    <Screen title="مرور سورهٔ نبأ" chip={<Chip tone="grape">از {fa(20)}</Chip>}>
      <Card className="flex items-center justify-between p-3">
        <p className="text-xs font-bold text-muted-foreground">{fa(6)} از {fa(8)} نمره ثبت شده</p>
        <Chip tone="success" icon={Check}>همه‌چیز ذخیره شد</Chip>
      </Card>
      {STUDENTS.map((name, i) => {
        const score = scores[i] ?? null;
        return (
          <Card key={name} className="flex flex-col gap-2 p-3">
            <div className="flex items-center gap-3">
              <Avatar name={name} i={i} />
              <p className="min-w-0 flex-1 truncate text-sm font-bold">{name}</p>
              {score !== null ? <Chip tone="success" icon={Check}>ذخیره شد</Chip> : <Chip tone="muted">بدون نمره</Chip>}
              <span className={cn("grid h-12 w-14 place-items-center rounded-2xl text-lg font-black", score !== null ? "bg-primary-soft text-primary" : "border-2 border-dashed border-border text-muted-foreground")}>
                {score !== null ? fa(score) : "—"}
              </span>
            </div>
            <div className={cn("flex min-h-12 items-center rounded-2xl bg-muted/60 px-3 text-xs", !notes[i] && "text-muted-foreground")}>
              {notes[i] || "یادداشت کوتاه…"}
            </div>
          </Card>
        );
      })}
    </Screen>
  );
}

/* ---------- F. Submission activity overview ---------- */
export function SubmissionOverview() {
  const rows: TaskStatus[] = ["closed", "resubmitted", "change", "submitted", "none", "closed", "submitted", "none"];
  return (
    <Screen title="ترتیل آیات ۱ تا ۱۶" chip={<Chip tone="teal">ترتیل</Chip>}>
      <Card className="flex flex-col gap-3">
        <p className="flex items-center gap-1 text-xs font-bold text-muted-foreground">
          <Clock size={12} /> مهلت: {fa("جمعه ۱۳ آذر · ۲۰:۰۰")} · حداکثر نمره {fa(20)}
        </p>
        <div className="flex gap-2">
          <Stat value={fa(3)} label="منتظر بررسی" tone="primary" />
          <Stat value={fa(1)} label="نیاز به اصلاح" tone="warning" />
          <Stat value={fa(2)} label="بسته‌شده" tone="success" />
        </div>
      </Card>
      {STUDENTS.map((name, i) => {
        const st = rows[i] ?? "none";
        return (
          <Card key={name} className="flex min-h-16 items-center gap-3 p-3">
            <Avatar name={name} i={i} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">{name}</p>
              <p className="text-[11px] text-muted-foreground">
                {st === "none" ? "هنوز چیزی نفرستاده" : `${fa(st === "resubmitted" || st === "closed" ? 2 : 1)} تلاش`}
              </p>
            </div>
            <Chip tone={STATUS[st].tone}>{st === "closed" ? `بسته‌شده · ${fa(18)}` : STATUS[st].label}</Chip>
            <ChevronLeft size={16} className="shrink-0 text-muted-foreground" />
          </Card>
        );
      })}
    </Screen>
  );
}

/* ---------- G. Submission review ---------- */
export function SubmissionReview({ confirm }: { confirm?: boolean }) {
  const [mode, setMode] = useState("هر دو");
  return (
    <Screen
      title="بررسی ارسال"
      chip={<Chip tone="teal">ارسال مجدد</Chip>}
      overlay={
        confirm && (
          <div className="absolute inset-0 flex items-end bg-foreground/40 p-4">
            <div role="alertdialog" aria-label="تأیید بستن تکلیف" className="flex w-full flex-col items-center gap-3 rounded-[28px] bg-card p-6 text-center shadow-card">
              <Mascot size={72} />
              <p className="text-lg font-extrabold">نمرهٔ {fa(18)} ثبت و تکلیف بسته شود؟</p>
              <p className="text-sm leading-6 text-muted-foreground">بعد از بستن، محمد دیگر نمی‌تواند ارسال جدیدی داشته باشد.</p>
              <Btn variant="success" icon={Lock} full>بله، ثبت کن و ببند</Btn>
              <Btn variant="plain" full>فعلاً نه</Btn>
            </div>
          </div>
        )
      }
    >
      <Card className="flex items-center gap-3 p-3">
        <Avatar name="محمد حسینی" i={1} />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-extrabold">محمد حسینی</p>
          <p className="text-xs text-muted-foreground">ترتیل آیات {fa("1 تا 16")}</p>
        </div>
        <Chip tone="muted">{fa(2)} تلاش</Chip>
      </Card>
      <Card>
        <Step n={1} title="تلاش اول" meta={fa("9 آذر · 18:10")} tone="warning">
          <AudioPlayer label="صوت دانش‌آموز" dur="0:42" />
          <div className="rounded-2xl bg-warning-soft p-3">
            <p className="mb-1 text-[11px] font-extrabold text-warning-strong">بازخورد شما · درخواست اصلاح</p>
            <p className="mb-2 text-xs leading-5 text-warning-strong">آیهٔ ۷ را آهسته‌تر بخوان و مدّها را کامل بکش.</p>
            <AudioPlayer label="بازخورد صوتی" dur="0:15" />
          </div>
        </Step>
        <Step n={2} title="تلاش دوم" meta={fa("10 آذر · 19:40")} tone="primary" last>
          <AudioPlayer label="صوت دانش‌آموز" dur="0:47" />
          <Chip tone="primary">جدید · منتظر بررسی</Chip>
        </Step>
      </Card>
      <Card className="flex flex-col gap-3">
        <p className="text-sm font-extrabold">بازخورد برای تلاش دوم</p>
        <Segmented options={["متن", "صوت", "هر دو"]} value={mode} onChange={setMode} />
        {mode !== "صوت" && (
          <div className="min-h-16 rounded-2xl bg-muted/60 p-3 text-xs text-muted-foreground">بازخوردت را بنویس…</div>
        )}
        {mode !== "متن" && <Btn variant="soft" icon={Mic} full>ضبط بازخورد صوتی</Btn>}
        <Btn variant="warning" full>درخواست اصلاح</Btn>
      </Card>
      <div className="flex flex-col gap-3 rounded-3xl bg-gradient-success p-4 text-success-foreground shadow-glow-success">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-sm font-extrabold"><Star size={16} fill="currentColor" /> نمرهٔ نهایی</p>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="کم کردن نمره" className="grid size-12 place-items-center rounded-full bg-card/25"><Minus size={18} /></button>
            <span className="text-3xl font-black">{fa(18)}</span>
            <span className="text-sm font-bold opacity-80">از {fa(20)}</span>
            <button type="button" aria-label="زیاد کردن نمره" className="grid size-12 place-items-center rounded-full bg-card/25"><Plus size={18} /></button>
          </div>
        </div>
        <Btn variant="plain" icon={Lock} full>ثبت نمره و بستن</Btn>
      </div>
    </Screen>
  );
}
