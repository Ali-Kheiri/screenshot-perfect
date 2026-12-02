import { useState } from "react";
import { BookOpen, Check, Clock, Lock, Mic, Music, RefreshCw, Send, Star, type LucideIcon } from "lucide-react";

import { leaderboardGroups, type ClassType, type LeaderboardGroup } from "@/lib/class-rules";
import { cn } from "@/lib/utils";

import { AudioPlayer, Btn, Card, Chip, IconBubble, LeaderRow, Mascot, Podium, Recorder, Screen, SectionLabel, Segmented, Step, STUDENTS, fa, type Tone } from "./kit";
import { STATUS, type TaskStatus } from "./screens-class";

/* ---------- H. Student active tasks ---------- */
const TASKS: { title: string; type: string; icon: LucideIcon; tone: Tone; left: string; urgent?: boolean; status: TaskStatus }[] = [
  { title: "روخوانی صفحهٔ ۵۸۲", type: "روخوانی", icon: BookOpen, tone: "primary", left: "۵ ساعت مانده", urgent: true, status: "none" },
  { title: "توشیح «یا رسول‌الله»", type: "توشیح", icon: Music, tone: "warning", left: "۴ روز مانده", status: "submitted" },
  { title: "سرود «سلام فرمانده»", type: "سرود", icon: Music, tone: "grape", left: "۶ روز مانده", status: "resubmitted" },
];

export function StudentTasks() {
  return (
    <Screen title="تکالیف من" chip={<Chip>{fa(4)} فعال</Chip>}>
      <div className="flex flex-col gap-3 rounded-3xl bg-warning-soft p-4 ring-2 ring-warning">
        <div className="flex items-center gap-3">
          <Mascot size={56} />
          <div className="min-w-0 flex-1">
            <Chip tone="warning" icon={RefreshCw} className="bg-card">نیاز به اصلاح</Chip>
            <p className="mt-1 text-[15px] font-extrabold">ترتیل آیات {fa("1 تا 16")}</p>
            <p className="text-xs leading-5 text-warning-strong">استاد یک نکته برات گذاشته؛ گوش کن و دوباره بفرست.</p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-2">
          <Chip tone="warning" icon={Clock} className="bg-card">{fa("2 روز و 5 ساعت مانده")}</Chip>
          <Btn icon={Mic}>ارسال دوباره</Btn>
        </div>
      </div>
      {TASKS.map((t) => (
        <Card key={t.title} className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <IconBubble icon={t.icon} tone={t.tone} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-extrabold">{fa(t.title)}</p>
              <p className="text-xs text-muted-foreground">{t.type} · حداکثر نمره {fa(20)}</p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2">
            <Chip tone={t.urgent ? "danger" : "muted"} icon={Clock}>{t.left}</Chip>
            <Chip tone={STATUS[t.status].tone}>{STATUS[t.status].label}</Chip>
          </div>
        </Card>
      ))}
    </Screen>
  );
}

/* ---------- I. Student task detail ---------- */
function Attempts({ closed }: { closed?: boolean }) {
  return (
    <Card>
      <Step n={1} title="تلاش اول" meta={fa("9 آذر · 18:10")} tone="warning">
        <AudioPlayer label="صدای من" dur="0:42" />
        <div className="rounded-2xl bg-warning-soft p-3">
          <p className="mb-1 text-[11px] font-extrabold text-warning-strong">بازخورد استاد برای همین تلاش</p>
          <p className="mb-2 text-xs leading-5 text-warning-strong">آیهٔ ۷ را آهسته‌تر بخوان و مدّها را کامل بکش.</p>
          <AudioPlayer label="صدای استاد" dur="0:15" />
        </div>
      </Step>
      <Step n={2} title="تلاش دوم" meta={fa("10 آذر · 19:40")} tone={closed ? "success" : "primary"} last>
        <AudioPlayer label="صدای من" dur="0:47" />
        {closed ? (
          <div className="rounded-2xl bg-success-soft p-3 text-xs leading-5 text-success-strong">
            <p className="mb-1 text-[11px] font-extrabold">بازخورد استاد برای همین تلاش</p>
            خیلی بهتر شد، آفرین! همین‌طور ادامه بده.
          </div>
        ) : (
          <Chip tone="primary">منتظر بررسی استاد</Chip>
        )}
      </Step>
    </Card>
  );
}

export function StudentTaskDetail({ recording }: { recording?: boolean }) {
  const [rec, setRec] = useState(Boolean(recording));
  return (
    <Screen
      title="ترتیل آیات ۱ تا ۱۶"
      chip={<Chip tone="warning" icon={Clock}>{fa("2 روز مانده")}</Chip>}
      footer={<Btn icon={Mic} full onClick={() => setRec(true)}>ارسال جدید</Btn>}
      overlay={
        rec && (
          <div className="absolute inset-0 flex items-end bg-foreground/40">
            <div className="flex w-full flex-col gap-4 rounded-t-[32px] bg-card px-5 pb-8 pt-5">
              <div className="mx-auto h-1.5 w-12 rounded-full bg-border" />
              <p className="text-center text-base font-extrabold">تلاش سوم</p>
              <div>
                <Recorder recording />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Btn variant="plain" onClick={() => setRec(false)}>انصراف</Btn>
                <Btn icon={Send}>ارسال</Btn>
              </div>
            </div>
          </div>
        )
      }
    >
      <Card className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Chip tone="teal">ترتیل</Chip>
          <Chip tone="muted">حداکثر نمره {fa(20)}</Chip>
        </div>
        <p className="text-sm leading-6">با صدای آرام و شمرده بخوان و وقف‌ها را رعایت کن. اول صوت نمونه را گوش بده.</p>
        <AudioPlayer label="صوت نمونهٔ استاد" dur="1:20" />
      </Card>
      <SectionLabel trailing={<Chip tone="muted">تلاش‌های قبلی می‌مانند</Chip>}>تلاش‌های من</SectionLabel>
      <Attempts />
    </Screen>
  );
}

/* ---------- J. Closed task ---------- */
export function ClosedTask() {
  return (
    <Screen title="ترتیل آیات ۱ تا ۱۶" chip={<Chip tone="success" icon={Lock}>بسته‌شده</Chip>}>
      <div className="relative flex flex-col items-center gap-2 overflow-hidden rounded-[28px] bg-gradient-success p-5 text-center text-success-foreground shadow-glow-success">
        <Star size={20} fill="currentColor" className="absolute right-6 top-6 opacity-60" />
        <Star size={14} fill="currentColor" className="absolute left-8 top-10 opacity-50" />
        <Star size={12} fill="currentColor" className="absolute bottom-16 left-5 opacity-40" />
        <Mascot size={88} mood="cheer" />
        <p className="text-lg font-extrabold">آفرین علی! نمره‌ات ثبت شد</p>
        <p className="flex items-baseline gap-1">
          <span className="text-5xl font-black">{fa(18)}</span>
          <span className="text-sm font-bold opacity-80">از {fa(20)}</span>
        </p>
        <span className="rounded-full bg-card/25 px-3 py-1 text-xs font-bold">نمرهٔ نهایی · {fa("11 آذر")}</span>
      </div>
      <Card className="flex items-center gap-2 bg-muted shadow-none">
        <Lock size={16} className="shrink-0 text-muted-foreground" />
        <p className="text-xs leading-5 text-muted-foreground">این تکلیف بسته شده و دیگر نمی‌شود ارسال جدیدی داشت.</p>
      </Card>
      <SectionLabel trailing={<Chip tone="muted">فقط خواندنی</Chip>}>تلاش‌های من</SectionLabel>
      <Attempts closed />
    </Screen>
  );
}

/* ---------- K. Leaderboards ---------- */
const GROUP_LABEL: Record<LeaderboardGroup, string> = { memorization: "حفظ", recitation: "قرائت" };
const SCORES = [20, 19, 18, 17, 16, 15, 14, 12];

export function Leaderboard({ type }: { type: ClassType }) {
  const groups = leaderboardGroups(type).map((g) => GROUP_LABEL[g]);
  const [group, setGroup] = useState(groups[0] ?? "حفظ");
  const [scope, setScope] = useState("کل کلاس");
  const shift = group === "قرائت" ? 5 : 4;
  const ranked = STUDENTS.map((_, i) => STUDENTS[(i + shift) % STUDENTS.length] ?? "").map((name, i) => ({
    name,
    score: (SCORES[i] ?? 0) * (scope === "کل کلاس" ? 6 : 1),
  }));
  const me = ranked.findIndex((r) => r.name === "علی رضایی");
  return (
    <Screen title="جدول امتیازات" chip={<Chip tone={type === "hifz" ? "success" : "grape"}>{type === "hifz" ? "کلاس حفظ" : "کلاس عمومی"}</Chip>}>
      {groups.length > 1 ? (
        <Segmented options={groups} value={group} onChange={setGroup} />
      ) : (
        <Card className="flex items-center gap-2 p-3">
          <IconBubble icon={BookOpen} tone="grape" className="size-10" />
          <p className="flex-1 text-sm font-extrabold">گروه حفظ</p>
          <Chip tone="muted">تنها گروه این کلاس</Chip>
        </Card>
      )}
      <div className="flex gap-2">
        {["این فعالیت", "کل کلاس"].map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={s === scope}
            onClick={() => setScope(s)}
            className={cn("h-12 flex-1 rounded-full text-xs font-bold", s === scope ? "bg-primary-soft text-primary ring-2 ring-primary" : "bg-card text-muted-foreground shadow-card")}
          >
            {s}
          </button>
        ))}
      </div>
      <Card className="pb-0">
        <Podium top={ranked.slice(0, 3)} />
      </Card>
      {me >= 0 && (
        <>
          <SectionLabel trailing={<Chip tone="muted" icon={Check}>بر اساس نمره‌های ثبت‌شده</Chip>}>رتبهٔ من</SectionLabel>
          <LeaderRow rank={me + 1} name="علی رضایی" score={ranked[me]?.score ?? 0} me />
        </>
      )}
      <SectionLabel>همهٔ بچه‌ها</SectionLabel>
      {ranked.slice(3).map((r, i) => (
        <LeaderRow key={r.name} rank={i + 4} name={r.name} score={r.score} />
      ))}
    </Screen>
  );
}
