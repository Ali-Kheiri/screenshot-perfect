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

/* ---------- Class home (after instructor / student login) ---------- */
export type Role = "instructor" | "student";

const ENTRY: Record<EntryCard, { title: string; icon: LucideIcon; tone: Tone }> = {
  sessions: { title: "جلسات", icon: CalendarDays, tone: "primary" },
  attendance: { title: "حضور و غیاب", icon: ClipboardCheck, tone: "teal" },
  leaderboard: { title: "جدول امتیازات", icon: Trophy, tone: "warning" },
  dailyLog: { title: "گزارش روزانهٔ حفظ", icon: BookOpenCheck, tone: "success" },
  weeklyOverview: { title: "نمای هفتگی کلاس", icon: LayoutGrid, tone: "grape" },
  tasks: { title: "تکالیف", icon: ListChecks, tone: "grape" },
};

type EntryInfo = { sub: string; badge?: string; badgeTone?: Tone };
const ENTRY_INFO: Record<Role, Record<EntryCard, EntryInfo>> = {
  instructor: {
    sessions: { sub: "جلسهٔ بعد: شنبه 17:00", badge: "12 جلسه" },
    attendance: { sub: "ثبت حاضر و غایب هر جلسه", badge: "امروز ثبت‌نشده", badgeTone: "warning" },
    leaderboard: { sub: "رتبه‌بندی بچه‌های کلاس" },
    dailyLog: { sub: "گزارش حفظ و مرور بچه‌ها", badge: "8 از 12", badgeTone: "success" },
    weeklyOverview: { sub: "گزارش همهٔ بچه‌ها در هفت روز، در یک نگاه" },
    tasks: { sub: "ساخت تکلیف و بررسی ارسال‌ها", badge: "3 منتظر بررسی", badgeTone: "primary" },
  },
  student: {
    sessions: { sub: "جلسهٔ بعد: شنبه 17:00", badge: "12 جلسه" },
    attendance: { sub: "حضور من در جلسه‌ها", badge: "10 از 12", badgeTone: "success" },
    leaderboard: { sub: "ببین کجای جدول هستی", badge: "رتبهٔ 4", badgeTone: "warning" },
    dailyLog: { sub: "حفظ جدید و مرور هر روز", badge: "7 روز پیاپی", badgeTone: "success" },
    weeklyOverview: { sub: "گزارش هفت روز کلاس، در یک نگاه" },
    tasks: { sub: "ارسال صوت و دیدن بازخورد", badge: "4 فعال", badgeTone: "primary" },
  },
};

function homeStats(type: ClassType, role: Role): { value: string; label: string }[] {
  const hifz = type === "hifz";
  return role === "instructor"
    ? [
        { value: "12", label: "دانش‌آموز" },
        { value: "10", label: "حاضر امروز" },
        hifz ? { value: "8", label: "گزارش امروز" } : { value: "3", label: "منتظر بررسی" },
      ]
    : [
        { value: "102", label: "امتیاز من" },
        { value: "4", label: "رتبهٔ من" },
        hifz ? { value: "7", label: "روز پیاپی" } : { value: "4", label: "تکلیف فعال" },
      ];
}

function TodayCard({ type, role }: { type: ClassType; role: Role }) {
  if (role === "instructor") {
    const hifz = type === "hifz";
    return (
      <Card className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <IconBubble icon={hifz ? BookOpenCheck : Mic} tone={hifz ? "success" : "primary"} />
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-extrabold">{hifz ? "گزارش امروز کلاس" : fa("3 ارسال منتظر بررسی")}</p>
            <p className="text-xs leading-5 text-muted-foreground">
              {hifz ? fa("8 از 12 نفر ثبت کرده‌اند؛ 4 نفر هنوز مانده‌اند.") : fa("روخوانی صفحهٔ 582 و 2 تکلیف دیگر")}
            </p>
          </div>
        </div>
        {hifz && (
          <div className="h-2 overflow-hidden rounded-full bg-success-soft" role="img" aria-label={fa("8 از 12")}>
            <div className="h-full w-2/3 rounded-full bg-success" />
          </div>
        )}
        <Btn full icon={hifz ? CalendarDays : Check}>{hifz ? "دیدن گزارش‌های امروز" : "بررسی ارسال‌ها"}</Btn>
      </Card>
    );
  }
  const hifz = type === "hifz";
  return (
    <div className="flex flex-col gap-3 rounded-3xl bg-warning-soft p-4 ring-2 ring-warning">
      <div className="flex items-center gap-3">
        <Mascot size={56} />
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-extrabold">{hifz ? "گزارش امروز هنوز ثبت نشده" : "یک تکلیف نیاز به اصلاح دارد"}</p>
          <p className="text-xs leading-5 text-warning-strong">
            {hifz ? "حفظ جدید و مرورت را بنویس تا زنجیره‌ات نشکند." : fa("ترتیل آیات 1 تا 16 — 2 روز مانده")}
          </p>
        </div>
      </div>
      <Btn full icon={hifz ? BookOpenCheck : Mic}>{hifz ? "ثبت گزارش امروز" : "دیدن تکلیف"}</Btn>
    </div>
  );
}

export function ClassHome({ type, role }: { type: ClassType; role: Role }) {
  const hifz = type === "hifz";
  const cards = entryCards(type);
  return (
    <Screen
      title={hifz ? "حفظ جزء سی‌ام" : "قرائت و ترتیل"}
      chip={<Chip tone={hifz ? "success" : "grape"}>{hifz ? "کلاس حفظ" : "کلاس عمومی"}</Chip>}
    >
      <div className="flex flex-col gap-4 rounded-[28px] bg-gradient-primary p-5 text-primary-foreground shadow-glow">
        <div className="flex items-center gap-3">
          <Mascot size={64} mood="cheer" />
          <div className="min-w-0 flex-1">
            <span className="inline-flex rounded-full bg-card/25 px-2.5 py-1 text-[11px] font-bold">
              {role === "instructor" ? "استاد کلاس" : "دانش‌آموز"}
            </span>
            <p className="mt-1 text-lg font-extrabold">{role === "instructor" ? "سلام استاد احمدی!" : "سلام علی!"}</p>
            <p className="text-xs leading-5 opacity-90">
              {role === "instructor" ? "امروز کلاس چه خبر است؟" : "خوش برگشتی؛ امروز هم بدرخش."}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {homeStats(type, role).map((s) => (
            <div key={s.label} className="rounded-2xl bg-card/20 px-2 py-2.5 text-center">
              <p className="text-xl font-black">{fa(s.value)}</p>
              <p className="text-[11px] font-bold opacity-90">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <SectionLabel>امروز</SectionLabel>
      <TodayCard type={type} role={role} />

      <SectionLabel>بخش‌های کلاس</SectionLabel>
      <div className="grid grid-cols-2 gap-3">
        {cards.map((key, i) => {
          const e = ENTRY[key];
          const info = ENTRY_INFO[role][key];
          const wide = cards.length % 2 === 1 && i === cards.length - 1;
          return (
            <button
              key={key}
              type="button"
              className={cn(
                "flex min-h-32 gap-2 rounded-3xl bg-card p-4 text-right shadow-card",
                wide ? "col-span-2 min-h-0 items-center gap-3" : "flex-col",
              )}
            >
              <IconBubble icon={e.icon} tone={e.tone} />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-extrabold">{e.title}</span>
                <span className="mt-0.5 block text-[11px] leading-4 text-muted-foreground">{fa(info.sub)}</span>
              </span>
              {info.badge ? (
                <Chip tone={info.badgeTone ?? "muted"} className="self-start">{fa(info.badge)}</Chip>
              ) : (
                <ChevronLeft size={18} className={cn("text-muted-foreground", !wide && "self-end")} />
              )}
            </button>
          );
        })}
      </div>
    </Screen>
  );
}

/* ---------- A. Session list ---------- */
const SESSIONS = [
  { title: "جلسهٔ ۱۴ · روخوانی سورهٔ نبأ", when: "چهارشنبه ۱۱ آذر · ۱۶:۳۰", present: 15, absent: 3, applied: true, acts: 3, mine: "present", due: 2 },
  { title: "جلسهٔ ۱۳ · تمرین ترتیل", when: "دوشنبه ۹ آذر · ۱۶:۳۰", present: 16, absent: 2, applied: true, acts: 2, mine: "absent", due: 0 },
  { title: "جلسهٔ ۱۲ · قرائت سورهٔ نازعات", when: "شنبه ۷ آذر · ۱۶:۳۰", present: 17, absent: 1, applied: false, acts: 1, mine: "present", due: 1 },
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
              <Chip tone="primary">روخوانی</Chip>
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
    { title: "روخوانی صفحهٔ ۵۸۲", type: "روخوانی", meta: "مهلت: پنجشنبه ۱۲ آذر", icon: Mic, tone: "primary" },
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
  const [kind, setKind] = useState<ActivityKind>(kinds.includes(initial) ? initial : (kinds[0] ?? "memorization"));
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
            {type === "hifz" ? "در کلاس حفظ تکلیف ارسالی نداریم." : "در کلاس عمومی مرور و حفظ نداریم."}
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
