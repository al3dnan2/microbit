import React, { useState } from 'react';
import { BookOpen, Code2, Sparkles, UserCheck, ChevronLeft } from 'lucide-react';
import { LabTab, StudentProgressRecord } from '../types';
import { CURRICULUM_UNITS } from '../data/curriculum';

interface HomeViewProps {
  student: StudentProgressRecord;
  onOpenLab: (unitId: string, tab: LabTab) => void;
  onOpenEnrichment: () => void;
  onUpdateStudentProfile: (updates: {
    studentName: string;
    schoolName: string;
    gradeSection: string;
  }) => Promise<void>;
}

export const HomeView: React.FC<HomeViewProps> = ({
  student,
  onOpenLab,
  onOpenEnrichment,
  onUpdateStudentProfile,
}) => {
  const [editingProfile, setEditingProfile] = useState(false);
  const [nameInput, setNameInput] = useState(student.studentName);
  const [schoolInput, setSchoolInput] = useState(student.schoolName);
  const [sectionInput, setSectionInput] = useState(student.gradeSection);
  const [saving, setSaving] = useState(false);

  const scoresList = Object.values(student.unitScores);
  const avgCodingScore =
    scoresList.length > 0
      ? Math.round(scoresList.reduce((acc, s) => acc + s, 0) / CURRICULUM_UNITS.length)
      : 0;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onUpdateStudentProfile({
        studentName: nameInput.trim() || student.studentName,
        schoolName: schoolInput.trim() || student.schoolName,
        gradeSection: sectionInput.trim() || student.gradeSection,
      });
      setEditingProfile(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-7">
      {/* Clean Hero Banner with Exact Requested Title Only */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        <div className="xl:col-span-7 flex flex-col justify-center rounded-xl border border-slate-200 bg-white p-7 sm:p-9">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold leading-[1.25] text-slate-900">
            البرمجة بالمايكروبت
          </h1>
        </div>

        <div className="xl:col-span-5">
          <div className="relative h-60 xl:h-full min-h-[220px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
            <img
              src="/src/assets/images/hero_microbit_lab_1794657294552.jpg"
              alt="لوح المايكروبت التعليمي التفاعلي"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-4 right-4 left-4 text-white">
              <p className="text-xs font-medium text-emerald-300">المبرمج الماهر</p>
              <p className="font-display text-base font-bold mt-0.5">
                6 دروس تفاعلية · أمثلة الكتاب والإثرائية · MakeCode
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clean 4-Column Progress Strip */}
      <section aria-label="ملخص تقدم الطالب" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">الدروس المنجزة</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {student.completedUnits.length} / {CURRICULUM_UNITS.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">خطة الحصص الست</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">نسبة الإتقان البرمجي</p>
          <p className="mt-2 font-display text-2xl font-bold text-emerald-700 tabular-nums">
            {avgCodingScore}%
          </p>
          <p className="mt-1 text-xs text-slate-500">تقييم التطبيق العملي</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">حوارات الوكيل الذكي</p>
          <p className="mt-2 font-display text-2xl font-bold text-sky-700 tabular-nums">
            {student.agentInteractionsCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">أسئلة واستفسارات الطالب</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">تجارب تشغيل المحاكي</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {student.codeRunsCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">محاولات الاختبار</p>
        </div>
      </section>

      {/* 3 Clean Functional Entry Cards */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Card 1: Lessons & Book + Enrichment Examples */}
        <article className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>مساحة عرض الدروس والأمثلة</span>
            </div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              أمثلة الكتاب والأمثلة الإثرائية
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              تصفّح شرح كل حصة مع أمثلة الكتاب المدرسي وأمثلة إثرائية تحاكيها مع إمكانية تشغيلها مباشرة في المحاكي.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLab('unit-1', 'lesson')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-900"
            >
              <span>أمثلة الكتاب والمحاكي</span>
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenEnrichment}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-800 hover:text-sky-900"
            >
              <span>تبويب إثرائي</span>
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* Card 2: Dedicated MakeCode Section */}
        <article className="rounded-xl border border-sky-200 bg-white p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-800">
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>بيئة Microsoft MakeCode</span>
            </div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              قسم MakeCode التفاعلي
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              تطبيق عملي باللبنات وبايثون داخل محرر MakeCode الرسمي مع نسخ سريع لأكواد أمثلة الكتاب ومرافقة الوكيل الذكي.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenLab('unit-1', 'makecode')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-800 hover:text-sky-900"
          >
            <span>فتح قسم MakeCode</span>
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        </article>

        {/* Card 3: Dedicated Intelligent Agent & Active Student */}
        <article className="rounded-xl border border-emerald-200 bg-white p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>مساحة الوكيل الذكي</span>
            </div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              الوكيل الذكي المرشد
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              مساحة جانبية مخصصة داخل كل درس يطرح فيها الطالب أسئلته ويحصل على تلميحات ذكية ومراجعة فورية للكود.
            </p>

            {/* Active Student Compact Card */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="inline-flex items-center gap-1 font-medium">
                  <UserCheck className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  الطالب النشط
                </span>
                <button
                  type="button"
                  onClick={() => setEditingProfile((v) => !v)}
                  className="font-semibold text-emerald-800 hover:underline"
                >
                  {editingProfile ? 'إغلاق' : 'تعديل'}
                </button>
              </div>
              <p className="font-display text-xs font-bold text-slate-900">{student.studentName}</p>
              <p className="text-[11px] text-slate-600">
                {student.schoolName} · {student.gradeSection}
              </p>
            </div>
          </div>
        </article>
      </section>

      {editingProfile && (
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <form onSubmit={handleSaveProfile} className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label htmlFor="student-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                اسم الطالب
              </label>
              <input
                id="student-name"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
                required
              />
            </div>
            <div>
              <label htmlFor="school-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                المدرسة
              </label>
              <input
                id="school-name"
                type="text"
                value={schoolInput}
                onChange={(e) => setSchoolInput(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
                required
              />
            </div>
            <div>
              <label htmlFor="grade-section" className="block text-xs font-medium text-slate-700 mb-1.5">
                الصف والشعبة
              </label>
              <input
                id="grade-section"
                type="text"
                value={sectionInput}
                onChange={(e) => setSectionInput(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
                required
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={saving}
                className="w-full rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
              >
                {saving ? 'جارٍ الحفظ...' : 'حفظ البيانات'}
              </button>
            </div>
          </form>
        </section>
      )}
    </div>
  );
};
