import { createFileRoute } from "@tanstack/react-router";
import { Bell, BookOpen, CalendarDays, Check, ClipboardCheck, Clock, Flame, Mic, Plus, Star, Trophy, Users } from "lucide-react";
import type { ReactNode } from "react";

import { BoardHeader } from "@/components/board/board-header";
import {
  AudioPlayer,
  Btn,
  Card,
  Chip,
  IconBubble,
  LeaderRow,
  Mascot,
  MonthCalendar,
  Podium,
  Recorder,
  StatusDot,
  Step,
  Toast,
  WeekStrip,
  fa,
} from "@/components/board/kit";
import { cn } from "@/lib/utils";

const TITLE = "راهنمای سبک — کلاس قرآن";
const DESCRIPTION = "رنگ‌ها، اندازهٔ نوشته، گردی گوشه‌ها، سایه‌ها، نشانک و فهرست اجزای صفحه‌های موبایل کلاس قرآن.";

export const Route = createFileRoute("/style-guide")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StyleGuide,
});

const COLORS = [
  { name: "آبی اصلی", use: "دکمه‌ها، روز امروز، پیوندها", cls: "bg-primary" },
  { name: "آبی روشن", use: "سر شیب دکمه و درخشش", cls: "bg-primary-glow" },
  { name: "آبی کم‌رنگ", use: "برچسب‌ها و دایرهٔ آیکون", cls: "bg-primary-soft" },
  { name: "سبز", use: "موفقیت، نمره، حاضر", cls: "bg-gradient-success" },
  { name: "کهربایی", use: "نیاز به توجه، اصلاح", cls: "bg-warning" },
  { name: "قرمز", use: "غایب، مهلت نزدیک", cls: "bg-destructive" },
  { name: "بنفش", use: "مرور و حفظ", cls: "bg-grape" },
  { name: "فیروزه‌ای", use: "ترتیل و ارسال مجدد", cls: "bg-teal" },
  { name: "زمینه", use: "شیب آبی به سفید", cls: "bg-screen" },
  { name: "نوشته", use: "متن اصلی", cls: "bg-foreground" },
];

const TYPE = [
  { cls: "text-4xl font-black", label: "نمره و عدد بزرگ · ۳۶ / ۹۰۰", sample: "۱۸ از ۲۰" },
  { cls: "text-xl font-black", label: "پیام اصلی · ۲۰ / ۹۰۰", sample: "آفرین! امروز ثبت شد" },
  { cls: "text-lg font-extrabold", label: "عنوان صفحه · ۱۸ / ۸۰۰", sample: "گزارش امروز" },
  { cls: "text-[15px] font-extrabold", label: "عنوان کارت · ۱۵ / ۸۰۰", sample: "مرور سورهٔ نبأ" },
  { cls: "text-sm", label: "متن · ۱۴ / ۴۰۰", sample: "با صدای آرام و شمرده بخوان." },
  { cls: "text-xs text-muted-foreground", label: "توضیح · ۱۲ / ۴۰۰", sample: "چهارشنبه ۱۱ آذر · ۱۶:۳۰" },
  { cls: "text-[11px] font-bold", label: "برچسب · ۱۱ / ۷۰۰", sample: "یادآوری فعال است" },
];

function Block({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn("flex flex-col gap-4", className)}>
      <h2 className="text-xl font-black">{title}</h2>
      {children}
    </section>
  );
}

function Sample({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 rounded-3xl bg-screen p-4">
      <p className="text-xs font-extrabold text-muted-foreground">{name}</p>
      {children}
    </div>
  );
}

function StyleGuide() {
  return (
    <main className="flex min-h-screen flex-col gap-12 pb-20">
      <BoardHeader title="راهنمای سبک" intro="قاعده‌های ظاهری همهٔ صفحه‌ها: دوستانه برای بچه‌ها، آبی و سفید، گوشه‌های گرد و یک نشانک خندان." />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-14 px-5">
        <Block title="رنگ‌ها">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {COLORS.map((c) => (
              <Card key={c.name} className="p-3">
                <div className={cn("h-20 rounded-2xl ring-1 ring-border", c.cls)} />
                <p className="mt-3 text-sm font-extrabold">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.use}</p>
              </Card>
            ))}
          </div>
          <p className="text-xs text-muted-foreground" dir="rtl">آبی اصلی همان <span dir="ltr">#2F6BFF</span> است. هر رنگ یک نسخهٔ کم‌رنگ برای زمینهٔ برچسب دارد.</p>
        </Block>

        <div className="grid gap-14 lg:grid-cols-2">
          <Block title="نوشته — وزیرمتن">
            <Card className="flex flex-col divide-y divide-border">
              {TYPE.map((t) => (
                <div key={t.label} className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                  <p className={t.cls}>{t.sample}</p>
                  <p className="text-[11px] text-muted-foreground">{t.label}</p>
                </div>
              ))}
            </Card>
          </Block>

          <Block title="گردی و سایه">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid h-24 place-items-center rounded-full bg-card text-xs font-bold shadow-card">دکمه و برچسب · کاملاً گرد</div>
              <div className="grid h-24 place-items-center rounded-3xl bg-card text-xs font-bold shadow-card">کارت · {fa(24)}</div>
              <div className="grid h-24 place-items-center rounded-[28px] bg-card text-xs font-bold shadow-card">کارت ویژه و پنجره · {fa(28)}</div>
              <div className="grid h-24 place-items-center rounded-2xl bg-card text-xs font-bold shadow-card">خانهٔ ورودی · {fa(16)}</div>
              <div className="grid h-24 place-items-center rounded-3xl bg-card text-xs font-bold shadow-card">سایهٔ کارت · آبی ملایم</div>
              <div className="grid h-24 place-items-center rounded-3xl bg-gradient-primary text-xs font-bold text-primary-foreground shadow-glow">درخشش دکمهٔ اصلی</div>
            </div>
            <p className="text-xs leading-6 text-muted-foreground">هر چیز قابل لمس دست‌کم {fa(48)} بلندی دارد. نوار پایین و زبانه نداریم؛ فقط نوار بالا با دکمهٔ بازگشت در سمت راست.</p>
          </Block>
        </div>

        <div className="grid gap-14 lg:grid-cols-2">
          <Block title="نشانک">
            <Card className="flex flex-col gap-4">
              <div className="flex justify-around text-center text-xs font-bold">
                <div className="flex flex-col items-center gap-2"><Mascot size={88} />خوش‌آمد و یادآوری</div>
                <div className="flex flex-col items-center gap-2"><Mascot size={88} mood="cheer" />موفقیت و نمره</div>
                <div className="flex flex-col items-center gap-2"><Mascot size={88} mood="sleepy" />حالت خالی</div>
              </div>
              <p className="text-xs leading-6 text-muted-foreground">در هر صفحه حداکثر یک نشانک: سربرگ «امروز»، حالت‌های خالی، موفقیت، یادآوری و «نیاز به اصلاح». هیچ‌وقت در ردیف‌های فهرست یا کنار دکمه‌ها نمی‌آید.</p>
            </Card>
          </Block>

          <Block title="آیکون‌ها">
            <Card className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-3">
                <IconBubble icon={CalendarDays} tone="primary" />
                <IconBubble icon={ClipboardCheck} tone="teal" />
                <IconBubble icon={Trophy} tone="warning" />
                <IconBubble icon={BookOpen} tone="grape" />
                <IconBubble icon={Mic} tone="teal" />
                <IconBubble icon={Bell} tone="primary" />
                <IconBubble icon={Flame} tone="warning" />
                <IconBubble icon={Star} tone="success" />
                <IconBubble icon={Users} tone="muted" />
              </div>
              <p className="text-xs leading-6 text-muted-foreground">آیکون‌های خطی با گوشهٔ گرد، داخل دایرهٔ کم‌رنگ {fa(44)}. رنگ دایره نوع محتوا را نشان می‌دهد.</p>
            </Card>
          </Block>
        </div>

        <Block title="فهرست اجزا">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <Sample name="کارت">
              <Card><p className="text-[15px] font-extrabold">جلسهٔ {fa(14)}</p><p className="text-xs text-muted-foreground">سفید، گوشهٔ {fa(24)}، سایهٔ آبی</p></Card>
            </Sample>
            <Sample name="برچسب‌ها">
              <div className="flex flex-wrap gap-2">
                <Chip tone="success" icon={Check}>حاضر</Chip>
                <Chip tone="danger">غایب</Chip>
                <Chip tone="warning">نیاز به اصلاح</Chip>
                <Chip tone="primary">ارسال‌شده</Chip>
                <Chip tone="teal">ارسال مجدد</Chip>
                <Chip tone="grape">مرور و حفظ</Chip>
                <Chip tone="muted" icon={Clock}>اعمال نشده</Chip>
              </div>
            </Sample>
            <Sample name="دکمه‌ها">
              <div className="flex flex-wrap gap-2">
                <Btn icon={Plus}>اصلی</Btn>
                <Btn variant="success">موفقیت</Btn>
                <Btn variant="soft">کم‌رنگ</Btn>
                <Btn variant="plain">ساده</Btn>
                <Btn variant="warning">اصلاح</Btn>
              </div>
            </Sample>
            <Sample name="نوار هفته"><WeekStrip /></Sample>
            <Sample name="تقویم ماه"><MonthCalendar /></Sample>
            <Sample name="نقطه‌های وضعیت">
              <Card className="grid grid-cols-2 gap-3 text-xs font-bold">
                <span className="flex items-center gap-2"><StatusDot tone="logged" />ثبت کرده</span>
                <span className="flex items-center gap-2"><StatusDot tone="missed" />ثبت نکرده</span>
                <span className="flex items-center gap-2"><StatusDot tone="logged" ring />روز جلسه</span>
                <span className="flex items-center gap-2"><StatusDot tone="logged" ring mark />غایب</span>
              </Card>
            </Sample>
            <Sample name="پخش صدا"><Card><AudioPlayer label="صوت نمونهٔ استاد" dur="1:20" /></Card></Sample>
            <Sample name="ضبط صدا"><Card><Recorder recording /></Card></Sample>
            <Sample name="گام خط زمانی">
              <Card>
                <Step n={1} title="تلاش اول" meta={fa("9 آذر")} tone="warning"><p className="text-xs text-muted-foreground">بازخورد زیر همین گام می‌آید.</p></Step>
                <Step n={2} title="تلاش دوم" meta={fa("10 آذر")} last />
              </Card>
            </Sample>
            <Sample name="سکوی سه نفر اول">
              <Card className="pb-0"><Podium top={[{ name: "علی رضایی", score: 20 }, { name: "محمد حسینی", score: 19 }, { name: "حسین کریمی", score: 18 }]} /></Card>
            </Sample>
            <Sample name="ردیف جدول امتیازات">
              <LeaderRow rank={4} name="مهدی احمدی" score={17} />
              <LeaderRow rank={5} name="علی رضایی" score={16} me />
            </Sample>
            <Sample name="اعلان">
              <Toast icon={Star} tone="success" title="نمره‌ات ثبت شد" body={`${fa(18)} از ${fa(20)} · آفرین!`} />
            </Sample>
          </div>
        </Block>
      </div>
    </main>
  );
}
