import { createFileRoute } from "@tanstack/react-router";

import { BoardHeader, BoardSection } from "@/components/board/board-header";
import { Phone } from "@/components/board/kit";
import {
  AttendanceSheet,
  ClassHome,
  CreateActivity,
  ScoringGrid,
  SessionDetail,
  SessionList,
  SubmissionOverview,
  SubmissionReview,
} from "@/components/board/screens-class";
import {
  InstructorDaily,
  InstructorStudentHistory,
  LoadingState,
  ReminderSetup,
  StudentHistory,
  TodayLog,
  ToastExamples,
  WeeklyOverview,
} from "@/components/board/screens-hifz";
import { ClosedTask, Leaderboard, StudentTaskDetail, StudentTasks } from "@/components/board/screens-student";

const TITLE = "کلاس قرآن — صفحه‌های موبایل";
const DESCRIPTION =
  "همهٔ صفحه‌های اپ داخلی مدیریت کلاس قرآن در قاب آیفون ۱۶: جلسات، حضور و غیاب، تکالیف، جدول امتیازات و گزارش روزانهٔ حفظ.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

const SECTIONS = [
  { id: "branch", label: "صفحهٔ کلاس" },
  { id: "sessions", label: "جلسات و فعالیت‌ها" },
  { id: "tasks", label: "تکالیف و امتیازات" },
  { id: "hifz", label: "گزارش روزانهٔ حفظ" },
  { id: "states", label: "حالت‌ها و اعلان‌ها" },
];

function Index() {
  return (
    <main className="flex min-h-screen flex-col gap-12 pb-16">
      <BoardHeader
        title="صفحه‌های موبایل کلاس قرآن"
        intro="همهٔ صفحه‌ها در قاب آیفون ۱۶ (۳۹۳ در ۸۵۲)، فارسی و راست‌به‌چپ. داخل هر قاب می‌شود پیمایش کرد و بعضی دکمه‌ها کار می‌کنند."
      >
        <nav aria-label="بخش‌های این صفحه" className="flex flex-wrap gap-2">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="inline-flex h-12 items-center rounded-full bg-card px-4 text-sm font-bold shadow-card hover:text-primary">
              {s.label}
            </a>
          ))}
        </nav>
      </BoardHeader>

      <BoardSection id="branch" title="صفحهٔ کلاس پس از ورود" intro="اولین صفحه‌ای که استاد یا دانش‌آموز بعد از «ورود معلم» یا «ورود دانش‌آموز» می‌بیند. صفحهٔ اطلاعات کلی کلاس جداست و اینجا نیامده.">
        <Phone code="۰۱" label="کلاس حفظ — استاد" note="خلاصهٔ کلاس، گزارش امروز بچه‌ها و پنج بخش کلاس">
          <ClassHome type="hifz" role="instructor" />
        </Phone>
        <Phone code="۰۲" label="کلاس حفظ — دانش‌آموز" note="امتیاز، رتبه و روزهای پیاپی؛ یادآوری ثبت گزارش امروز">
          <ClassHome type="hifz" role="student" />
        </Phone>
        <Phone code="۰۳" label="کلاس‌های دیگر — استاد" note="ارسال‌های منتظر بررسی و بخش تکالیف به‌جای گزارش روزانه">
          <ClassHome type="other" role="instructor" />
        </Phone>
        <Phone code="۰۴" label="کلاس‌های دیگر — دانش‌آموز" note="تکلیف نیازمند اصلاح بالای صفحه برجسته می‌شود">
          <ClassHome type="other" role="student" />
        </Phone>
      </BoardSection>

      <BoardSection id="sessions" title="جلسات و فعالیت‌ها">
        <Phone code="A1" label="فهرست جلسات — استاد" note="نوار هفته، خلاصهٔ حضور، نشان امتیاز، دکمهٔ جلسهٔ جدید">
          <SessionList role="instructor" />
        </Phone>
        <Phone code="A2" label="فهرست جلسات — دانش‌آموز" note="فقط وضعیت حضور خودش و تکلیف‌های در انتظار">
          <SessionList role="student" />
        </Phone>
        <Phone code="A3" label="فهرست جلسات — خالی" note="حالت بدون جلسه با نشانک">
          <SessionList role="instructor" empty />
        </Phone>
        <Phone code="B" label="جزئیات جلسه — استاد" note="شمار حضور، امتیاز گروهی با اعمال و بازگردانی، فعالیت‌ها">
          <SessionDetail />
        </Phone>
        <Phone code="C" label="برگهٔ حضور و غیاب" note="دوباره زدن روی یک حالت، آن را «ثبت‌نشده» می‌کند">
          <AttendanceSheet />
        </Phone>
        <Phone code="D1" label="فعالیت جدید — مرور و حفظ" note="در کلاس حفظ فقط همین نوع وجود دارد">
          <CreateActivity type="hifz" initial="memorization" />
        </Phone>
        <Phone code="D2" label="فعالیت جدید — تکلیف ارسالی" note="در کلاس‌های دیگر فقط همین نوع وجود دارد؛ مرور و حفظ ندارند">
          <CreateActivity type="other" initial="submission" />
        </Phone>
        <Phone code="E" label="ثبت نمرهٔ مرور و حفظ" note="فقط کلاس حفظ: نمره، یادداشت کوتاه و نشان ذخیره برای هر نفر">
          <ScoringGrid />
        </Phone>
        <Phone code="F" label="نمای کلی تکلیف ارسالی" note="وضعیت هر دانش‌آموز با برچسب رنگی">
          <SubmissionOverview />
        </Phone>
        <Phone code="G1" label="بررسی ارسال — استاد" note="خط زمانی تلاش‌ها، بازخورد متنی یا صوتی، نمرهٔ نهایی">
          <SubmissionReview />
        </Phone>
        <Phone code="G2" label="تأیید ثبت نمره و بستن" note="پنجرهٔ تأیید پیش از بستن تکلیف">
          <SubmissionReview confirm />
        </Phone>
      </BoardSection>

      <BoardSection id="tasks" title="تکالیف و امتیازات دانش‌آموز">
        <Phone code="H" label="تکالیف فعال" note="شمارش معکوس مهلت و حالت برجستهٔ «نیاز به اصلاح»">
          <StudentTasks />
        </Phone>
        <Phone code="I1" label="جزئیات تکلیف" note="بازخورد زیر همان تلاشی که به آن مربوط است">
          <StudentTaskDetail />
        </Phone>
        <Phone code="I2" label="ضبط ارسال جدید" note="میکروفون بزرگ، حلقهٔ تپنده و موج زنده">
          <StudentTaskDetail recording />
        </Phone>
        <Phone code="J" label="تکلیف بسته‌شده" note="کارت جشن با نمره؛ تلاش‌ها فقط خواندنی">
          <ClosedTask />
        </Phone>
        <Phone code="K1" label="جدول امتیازات — کلاس‌های دیگر" note="یک جدول برای کل کلاس، بدون گروه‌بندی">
          <Leaderboard type="other" />
        </Phone>
        <Phone code="K2" label="جدول امتیازات — کلاس حفظ" note="همان جدول؛ هر کلاس جدول جدای خودش را دارد">
          <Leaderboard type="hifz" />
        </Phone>
      </BoardSection>

      <BoardSection id="hifz" title="گزارش روزانهٔ حفظ" intro="فقط در کلاس‌های حفظ.">
        <Phone code="L1" label="امروز — پیش از ثبت" note="دو کارت بزرگ، پیام برای استاد و ردیف یادآوری">
          <TodayLog />
        </Phone>
        <Phone code="L2" label="امروز — پس از ثبت" note="حالت موفقیت با شمار روزهای پیاپی؛ همان روز قابل ویرایش">
          <TodayLog submitted />
        </Phone>
        <Phone code="L3" label="امروز — بدون یادآوری" note="ردیف یادآوری دعوت به ساختن می‌کند">
          <TodayLog reminder={false} />
        </Phone>
        <Phone code="M" label="تنظیم یادآوری" note="چرخ ساعت و دقیقه، کلید روشن و خاموش، پیش‌نمایش">
          <ReminderSetup />
        </Phone>
        <Phone code="N" label="سابقهٔ دانش‌آموز" note="تقویم ماه و یادداشت‌های قبلی">
          <StudentHistory />
        </Phone>
        <Phone code="O" label="نمای روزانهٔ استاد" note="تقویم افقی با حلقهٔ تکمیل، فیلترها و دو گروه">
          <InstructorDaily />
        </Phone>
        <Phone code="P" label="سابقهٔ دانش‌آموز — استاد" note="از ردیف دانش‌آموز در O یا Q باز می‌شود">
          <InstructorStudentHistory />
        </Phone>
        <Phone code="Q" label="نمای هفتگی کلاس" note="ردیف‌ها دانش‌آموزان، ستون‌ها هفت روز از راست به چپ">
          <WeeklyOverview />
        </Phone>
      </BoardSection>

      <BoardSection id="states" title="حالت‌ها و اعلان‌ها">
        <Phone code="S1" label="در حال بارگذاری">
          <LoadingState />
        </Phone>
        <Phone code="S2" label="حالت خالی — دانش‌آموز">
          <SessionList role="student" empty />
        </Phone>
        <Phone code="S3" label="نمونهٔ اعلان‌ها" note="یادآوری، بازخورد، نمره، ارسال جدید، امتیاز حضور">
          <ToastExamples />
        </Phone>
      </BoardSection>
    </main>
  );
}
