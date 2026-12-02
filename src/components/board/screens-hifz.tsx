import { useState, type ReactNode } from "react";
import { Bell, BellOff, BellRing, BookOpen, Check, ChevronLeft, ChevronRight, Flame, MessageCircle, Mic, Pencil, RefreshCw, Sparkles, Star, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import { Avatar, Btn, Card, Chip, IconBubble, Mascot, MonthCalendar, Screen, SectionLabel, Skeleton, Stat, StatusDot, STUDENTS, Switch, Toast, WEEKDAYS, fa } from "./kit";

/* ---------- L. Student "Today" ---------- */
function CheckCard({ title, sub, icon: Icon, on, onToggle }: { title: string; sub: string; icon: LucideIcon; on: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onToggle}
      className={cn(
        "flex min-h-36 flex-1 flex-col items-start gap-2 rounded-[28px] p-4 text-right transition active:scale-95",
        on ? "bg-gradient-success text-success-foreground shadow-glow-success" : "bg-card shadow-card",
      )}
    >
      <span className={cn("grid size-12 place-items-center rounded-full", on ? "bg-card/25" : "bg-primary-soft text-primary")}>
        {on ? <Check size={24} strokeWidth={3} /> : <Icon size={22} />}
      </span>
      <span className="text-base font-extrabold">{title}</span>
      <span className={cn("text-xs", on ? "opacity-90" : "text-muted-foreground")}>{on ? "انجام شد" : sub}</span>
    </button>
  );
}

export function TodayLog({ submitted, reminder = true }: { submitted?: boolean; reminder?: boolean }) {
  const [done, setDone] = useState(Boolean(submitted));
  const [hifz, setHifz] = useState(Boolean(submitted));
  const [review, setReview] = useState(Boolean(submitted));
  const [note, setNote] = useState(submitted ? "آیات ۱ تا ۱۰ نبأ را حفظ کردم." : "");
  return (
    <Screen
      title="گزارش امروز"
      chip={<Chip icon={Flame} tone="warning">{fa(done ? 7 : 6)} روز پیاپی</Chip>}
      footer={
        done ? (
          <Btn variant="plain" icon={Pencil} full onClick={() => setDone(false)}>ویرایش گزارش امروز</Btn>
        ) : (
          <Btn full className="h-14 text-base" onClick={() => setDone(true)}>ثبت</Btn>
        )
      }
    >
      {done ? (
        <div className="flex flex-col items-center gap-2 rounded-[28px] bg-gradient-success p-5 text-center text-success-foreground shadow-glow-success">
          <Mascot size={96} mood="cheer" />
          <p className="text-xl font-black">آفرین! امروز ثبت شد</p>
          <p className="text-sm opacity-90">استاد گزارشت را می‌بیند.</p>
          <span className="mt-1 flex items-center gap-1.5 rounded-full bg-card/25 px-4 py-2 text-sm font-extrabold">
            <Flame size={16} /> {fa(7)} روز پشت سر هم
          </span>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <Mascot size={80} />
          <div className="min-w-0">
            <p className="text-lg font-black">سلام علی! امروز چه کردی؟</p>
            <p className="text-xs text-muted-foreground">{fa("چهارشنبه ۱۱ آذر ۱۴۰۵")}</p>
          </div>
        </div>
      )}
      <div className="flex gap-3">
        <CheckCard title="حفظ جدید" sub="بزن وقتی انجام دادی" icon={BookOpen} on={hifz} onToggle={() => !done && setHifz((v) => !v)} />
        <CheckCard title="مرور" sub="بزن وقتی انجام دادی" icon={RefreshCw} on={review} onToggle={() => !done && setReview((v) => !v)} />
      </div>
      <label className="block">
        <span className="mb-1.5 block px-1 text-xs font-bold text-muted-foreground">پیام برای استاد</span>
        <textarea
          value={note}
          readOnly={done}
          onChange={(e) => setNote(e.target.value)}
          placeholder="مثلاً: امروز آیات ۱ تا ۱۰ را حفظ کردم…"
          className="min-h-24 w-full resize-none rounded-3xl bg-card p-4 text-sm shadow-card outline-hidden placeholder:text-muted-foreground focus:ring-2 focus:ring-primary"
        />
      </label>
      <Card className="flex min-h-16 items-center gap-3 p-3">
        <IconBubble icon={reminder ? BellRing : BellOff} tone={reminder ? "primary" : "muted"} />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-extrabold">یادآوری</p>
          <p className="text-xs text-muted-foreground">{reminder ? `یادآوری فعال است · هر روز ${fa("06:30")}` : "هنوز یادآوری نگذاشتی؛ یکی بساز!"}</p>
        </div>
        <ChevronLeft size={18} className="text-muted-foreground" />
      </Card>
    </Screen>
  );
}

/* ---------- M. Reminder setup ---------- */
function Wheel({ values, label }: { values: [string, string, string]; label: string }) {
  return (
    <div aria-label={label} className="flex flex-1 flex-col items-center gap-1">
      <span className="text-[11px] font-bold text-muted-foreground">{label}</span>
      <span className="grid h-12 place-items-center text-xl font-bold text-muted-foreground/50">{fa(values[0])}</span>
      <span className="grid h-16 w-full place-items-center rounded-3xl bg-primary-soft text-4xl font-black text-primary">{fa(values[1])}</span>
      <span className="grid h-12 place-items-center text-xl font-bold text-muted-foreground/50">{fa(values[2])}</span>
    </div>
  );
}

export function ReminderSetup() {
  const [on, setOn] = useState(true);
  return (
    <Screen title="یادآوری روزانه" footer={<Btn icon={Check} full>ذخیرهٔ یادآوری</Btn>}>
      <Card className="flex items-center gap-3">
        <IconBubble icon={on ? BellRing : BellOff} tone={on ? "success" : "muted"} />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-extrabold">{on ? "یادآوری فعال است" : "یادآوری خاموش است"}</p>
          <p className="text-xs text-muted-foreground">هر روز یک پیام کوچک برات می‌فرستم.</p>
        </div>
        <Switch on={on} onChange={setOn} label="یادآوری روزانه" />
      </Card>
      <Card className={cn("transition", !on && "opacity-50")}>
        <p className="mb-2 text-sm font-extrabold">چه ساعتی؟</p>
        <div dir="ltr" className="flex items-center gap-3">
          <Wheel label="ساعت" values={["05", "06", "07"]} />
          <span className="mt-5 text-3xl font-black text-primary">:</span>
          <Wheel label="دقیقه" values={["25", "30", "35"]} />
        </div>
      </Card>
      <div className="flex items-end gap-2">
        <Mascot size={64} mood={on ? "happy" : "sleepy"} />
        <div className="mb-4 flex-1 rounded-3xl rounded-br-md bg-card p-4 text-sm font-bold leading-6 shadow-card">
          {on ? `هر روز ساعت ${fa("06:30")} یادآوری می‌کنم.` : "فعلاً یادآوری نمی‌کنم. هر وقت خواستی روشنم کن!"}
        </div>
      </div>
    </Screen>
  );
}

/* ---------- N / P. History ---------- */
const NOTES = [
  { date: "سه‌شنبه ۱۰ آذر", hifz: true, review: true, note: "آیات ۱ تا ۱۰ نبأ را حفظ کردم." },
  { date: "دوشنبه ۹ آذر", hifz: false, review: false, note: "" },
  { date: "یکشنبه ۸ آذر", hifz: false, review: true, note: "فقط مرور نازعات، وقت کم داشتم." },
  { date: "شنبه ۷ آذر", hifz: true, review: true, note: "سورهٔ عبس تمام شد!" },
];

function NoteList() {
  return (
    <>
      {NOTES.map((n) => (
        <Card key={n.date} className="flex flex-col gap-2 p-3">
          <div className="flex items-center gap-1.5">
            <p className="flex-1 text-xs font-extrabold">{fa(n.date)}</p>
            {n.hifz || n.review ? (
              <>
                <Chip tone={n.hifz ? "success" : "muted"} icon={n.hifz ? Check : undefined}>حفظ</Chip>
                <Chip tone={n.review ? "success" : "muted"} icon={n.review ? Check : undefined}>مرور</Chip>
              </>
            ) : (
              <Chip tone="warning">ثبت نشد</Chip>
            )}
          </div>
          {n.note && <p className="text-xs leading-5 text-muted-foreground">{n.note}</p>}
        </Card>
      ))}
    </>
  );
}

export function StudentHistory() {
  return (
    <Screen title="سابقهٔ گزارش‌ها" chip={<Chip>آذر</Chip>}>
      <div className="flex gap-2">
        <Stat value={fa(6)} label="روز پیاپی" tone="warning" />
        <Stat value={fa(8)} label="ثبت‌شده" tone="success" />
        <Stat value={fa(2)} label="جامانده" tone="danger" />
      </div>
      <MonthCalendar />
      <SectionLabel>یادداشت‌های قبلی</SectionLabel>
      <NoteList />
    </Screen>
  );
}

export function InstructorStudentHistory() {
  return (
    <Screen title="سابقهٔ دانش‌آموز" chip={<Chip tone="success">کلاس حفظ</Chip>}>
      <Card className="flex items-center gap-3">
        <Avatar name="علی رضایی" i={0} className="size-14 text-xl" />
        <div className="min-w-0 flex-1">
          <p className="text-base font-extrabold">علی رضایی</p>
          <p className="text-xs text-muted-foreground">حفظ جزء سی‌ام</p>
        </div>
        <Chip tone="warning" icon={Flame}>{fa(6)} روز پیاپی</Chip>
      </Card>
      <Card className="flex items-center gap-3 p-3">
        <IconBubble icon={Bell} tone="primary" />
        <p className="flex-1 text-sm font-bold">زمان یادآوری</p>
        <Chip>هر روز {fa("06:30")}</Chip>
      </Card>
      <MonthCalendar />
      <SectionLabel>یادداشت‌های روزانه</SectionLabel>
      <NoteList />
    </Screen>
  );
}

/* ---------- O. Instructor daily overview ---------- */
function Ring({ value, active, children }: { value: number; active?: boolean; children: ReactNode }) {
  const c = 2 * Math.PI * 17;
  return (
    <span className="relative grid size-11 place-items-center">
      <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="20" cy="20" r="17" fill="none" strokeWidth="4" className={active ? "stroke-primary-foreground/30" : "stroke-primary-soft"} />
        <circle cx="20" cy="20" r="17" fill="none" strokeWidth="4" strokeLinecap="round" strokeDasharray={`${c * value} ${c}`} className={active ? "stroke-primary-foreground" : "stroke-success"} />
      </svg>
      <span className="text-[10px] font-black">{children}</span>
    </span>
  );
}

const DAY_ROWS = [
  { logged: true, hifz: true, review: true, note: "آیات ۱ تا ۱۰ نبأ را حفظ کردم.", bell: true },
  { logged: true, hifz: false, review: true, note: "فقط مرور کردم.", bell: true },
  { logged: true, hifz: true, review: true, note: "", bell: false },
  { logged: true, hifz: true, review: false, note: "سورهٔ عبس تمام شد!", bell: true },
  { logged: false, hifz: false, review: false, note: "", bell: true },
  { logged: false, hifz: false, review: false, note: "", bell: false },
  { logged: true, hifz: true, review: true, note: "امروز خیلی خوب بود.", bell: true },
  { logged: false, hifz: false, review: false, note: "", bell: false },
];
const FILTERS = ["همه", "ثبت کرده‌اند", "ثبت نکرده‌اند", "بدون یادآوری"] as const;

export function InstructorDaily() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("همه");
  const days = [12, 14, 16, 18, 12, 0, 0];
  const rows = STUDENTS.map((name, i) => ({ name, i, ...(DAY_ROWS[i] ?? { logged: false, hifz: false, review: false, note: "", bell: false }) })).filter((r) =>
    filter === "همه" ? true : filter === "ثبت کرده‌اند" ? r.logged : filter === "ثبت نکرده‌اند" ? !r.logged : !r.bell,
  );
  const group = (logged: boolean) => rows.filter((r) => r.logged === logged);
  return (
    <Screen title="گزارش روزانهٔ حفظ" chip={<Chip>آذر {fa(1405)}</Chip>}>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1">
        {WEEKDAYS.map((d, i) => {
          const active = i === 4;
          const future = i > 4;
          return (
            <button
              key={d}
              type="button"
              aria-current={active ? "date" : undefined}
              className={cn(
                "flex min-h-28 w-16 shrink-0 flex-col items-center justify-center gap-1 rounded-3xl text-xs font-bold",
                active ? "bg-gradient-primary text-primary-foreground shadow-glow" : "bg-card shadow-card",
                future && "opacity-50",
              )}
            >
              <span>{d}</span>
              <span className="text-base font-black">{fa(7 + i)}</span>
              <Ring value={(days[i] ?? 0) / 18} active={active}>{future ? "—" : fa(`${days[i] ?? 0}/18`)}</Ring>
            </button>
          );
        })}
      </div>
      <Card className="flex gap-2">
        <Stat value={fa(12)} label="ثبت کرده‌اند" tone="success" />
        <Stat value={fa(6)} label="ثبت نکرده‌اند" tone="warning" />
        <Stat value={fa(5)} label="بدون یادآوری" tone="muted" />
      </Card>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={f === filter}
            onClick={() => setFilter(f)}
            className={cn("h-12 shrink-0 rounded-full px-4 text-xs font-bold", f === filter ? "bg-gradient-primary text-primary-foreground shadow-glow" : "bg-card text-muted-foreground shadow-card")}
          >
            {f}
          </button>
        ))}
      </div>
      {[true, false].map((logged) =>
        group(logged).length === 0 ? null : (
          <div key={String(logged)} className="flex flex-col gap-2">
            <SectionLabel trailing={<Chip tone={logged ? "success" : "warning"}>{fa(group(logged).length)} نفر</Chip>}>
              {logged ? "ثبت کرده‌اند" : "ثبت نکرده‌اند"}
            </SectionLabel>
            {group(logged).map((r) => (
              <Card key={r.name} className="flex min-h-16 items-center gap-3 p-3">
                <Avatar name={r.name} i={r.i} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="min-w-0 truncate text-sm font-bold">{r.name}</p>
                    {logged && (
                      <>
                        <Chip tone={r.hifz ? "success" : "muted"}>حفظ</Chip>
                        <Chip tone={r.review ? "success" : "muted"}>مرور</Chip>
                      </>
                    )}
                  </div>
                  <p className="truncate text-xs text-muted-foreground">{logged ? r.note || "بدون یادداشت" : "هنوز گزارشی نفرستاده"}</p>
                </div>
                {r.bell ? (
                  <Bell size={18} className="shrink-0 text-primary" aria-label="یادآوری دارد" />
                ) : (
                  <BellOff size={18} className="shrink-0 text-muted-foreground/60" aria-label="یادآوری ندارد" />
                )}
              </Card>
            ))}
          </div>
        ),
      )}
    </Screen>
  );
}

/* ---------- Q. Instructor weekly overview ---------- */
const WEEK_LOGS = ["11111", "11011", "10010", "11111", "01101", "11110", "00110", "11111"];
const SESSION_DAYS = [0, 2, 4];
const ABSENT = new Set(["2-2", "6-0", "4-4"]);

export function WeeklyOverview() {
  return (
    <Screen title="نمای هفتگی کلاس" chip={<Chip tone="success">کلاس حفظ</Chip>}>
      <Card className="flex items-center justify-between p-2">
        <button type="button" aria-label="هفتهٔ قبل" className="grid size-12 place-items-center rounded-full bg-primary-soft text-primary"><ChevronRight size={20} /></button>
        <div className="text-center">
          <p className="text-sm font-extrabold">{fa("7 تا 13 آذر")}</p>
          <p className="text-[11px] text-muted-foreground">این هفته</p>
        </div>
        <button type="button" aria-label="هفتهٔ بعد" className="grid size-12 place-items-center rounded-full bg-primary-soft text-primary"><ChevronLeft size={20} /></button>
      </Card>
      <div className="grid grid-cols-2 gap-2">
        <Stat value={fa("78٪")} label="نرخ ثبت هفتگی" tone="success" />
        <Stat value={fa(3)} label="جلسهٔ این هفته" tone="primary" />
        <Stat value={fa("88٪")} label="نرخ حضور" tone="teal" />
        <Stat value={fa(3)} label="بدون یادآوری" tone="warning" />
      </div>
      <Card className="flex flex-col gap-1 p-3">
        <div className="grid grid-cols-[minmax(0,1fr)_repeat(7,28px)] items-center gap-1 pb-1">
          <span className="text-[11px] font-bold text-muted-foreground">دانش‌آموز</span>
          {WEEKDAYS.map((d, i) => (
            <button key={d} type="button" aria-label={`روز ${d}`} className={cn("grid h-12 place-items-center rounded-xl text-xs font-extrabold", i === 4 ? "bg-primary-soft text-primary" : "text-muted-foreground")}>
              {d}
            </button>
          ))}
        </div>
        {STUDENTS.map((name, s) => {
          const log = WEEK_LOGS[s] ?? "";
          const missed = [...log].filter((c) => c === "0").length;
          return (
            <div key={name} className={cn("grid min-h-12 grid-cols-[minmax(0,1fr)_repeat(7,28px)] items-center gap-1 rounded-2xl px-1", missed >= 2 && "bg-warning-soft")}>
              <span className="flex min-w-0 items-center gap-1">
                <span className="truncate text-xs font-bold">{name}</span>
                {missed >= 2 && <span className="shrink-0 rounded-full bg-warning px-1.5 text-[10px] font-black text-warning-strong">{fa(missed)}</span>}
              </span>
              {WEEKDAYS.map((d, i) => (
                <StatusDot key={d} tone={i > 4 ? "future" : log[i] === "1" ? "logged" : "missed"} ring={SESSION_DAYS.includes(i)} mark={ABSENT.has(`${s}-${i}`)} />
              ))}
            </div>
          );
        })}
      </Card>
      <Card className="grid grid-cols-2 gap-2 p-3 text-[11px] font-bold text-muted-foreground">
        <span className="flex items-center gap-2"><StatusDot tone="logged" /> ثبت کرده</span>
        <span className="flex items-center gap-2"><StatusDot tone="missed" /> ثبت نکرده</span>
        <span className="flex items-center gap-2"><StatusDot tone="logged" ring /> روز جلسه</span>
        <span className="flex items-center gap-2"><StatusDot tone="logged" ring mark /> غایب در جلسه</span>
        <span className="col-span-2 flex items-center gap-2"><i className="h-4 w-7 rounded-full bg-warning-soft ring-1 ring-warning" /> دو روز یا بیشتر جامانده</span>
      </Card>
    </Screen>
  );
}

/* ---------- Loading and toasts ---------- */
export function LoadingState() {
  return (
    <Screen title="جلسات">
      <Skeleton className="h-36 w-full rounded-3xl" />
      {[0, 1, 2].map((i) => (
        <Card key={i} className="flex flex-col gap-3">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-3 w-1/3" />
          <div className="flex gap-2">
            <Skeleton className="h-6 w-16" />
            <Skeleton className="h-6 w-16" />
            <Skeleton className="h-6 w-24" />
          </div>
        </Card>
      ))}
      <div className="flex flex-col items-center gap-2 pt-4">
        <Mascot size={64} className="animate-bounce motion-reduce:animate-none" />
        <p className="text-sm font-bold text-muted-foreground">یک لحظه، دارم آماده می‌کنم…</p>
      </div>
    </Screen>
  );
}

export function ToastExamples() {
  return (
    <Screen title="اعلان‌ها">
      <p className="px-1 text-xs leading-5 text-muted-foreground">اعلان‌ها از بالای صفحه می‌آیند و بعد از چند ثانیه می‌روند.</p>
      <Toast icon={BellRing} tone="primary" title="وقت گزارش امروزه!" body="حفظ و مرور امروزت را ثبت کن." />
      <Toast icon={MessageCircle} tone="grape" title="بازخورد جدید از استاد" body="برای تلاش اول «ترتیل آیات ۱ تا ۱۶»" />
      <Toast icon={Star} tone="success" title="نمره‌ات ثبت شد" body={`${fa(18)} از ${fa(20)} · آفرین!`} />
      <Toast icon={Mic} tone="teal" title="ارسال جدید" body="محمد حسینی تلاش دوم را فرستاد." />
      <Toast icon={Sparkles} tone="warning" title="امتیاز حاضران اعمال شد" body={`جلسهٔ ${fa(14)} · ساعت ${fa("16:45")}`} />
    </Screen>
  );
}
