import React, { useMemo, useState } from 'react';
import { CheckCircle2, BookMarked } from 'lucide-react';
import { CURRICULUM_UNITS, MOTIVATION_ITEMS } from '../data/curriculum';
import {
  MotivationAssessment,
  MotivationDimension,
  ReflectionEntry,
  StudentProgressRecord,
} from '../types';

interface MotivationModuleProps {
  student: StudentProgressRecord;
  onSaveProgress: (patch: Partial<StudentProgressRecord>) => Promise<void>;
}

const LIKERT_LABELS = [
  { val: 1, label: 'لا أوافق بشدة' },
  { val: 2, label: 'لا أوافق' },
  { val: 3, label: 'محايد' },
  { val: 4, label: 'أوافق' },
  { val: 5, label: 'أوافق بشدة' },
];

const DIMENSION_TITLES: Record<MotivationDimension, string> = {
  autonomy: 'الاستقلالية والتوجيه الذاتي',
  competence: 'الكفاءة البرمجية الذاتية',
  interest: 'الفضول المعرفي والاستمتاع',
};

export const MotivationModule: React.FC<MotivationModuleProps> = ({
  student,
  onSaveProgress,
}) => {
  const [phase, setPhase] = useState<'pre' | 'post'>(
    student.preMotivation ? 'post' : 'pre'
  );

  const existingAssessment =
    phase === 'pre' ? student.preMotivation : student.postMotivation;

  const [answers, setAnswers] = useState<Record<string, number>>(
    () => existingAssessment?.answers ?? {}
  );
  const [savingScale, setSavingScale] = useState(false);
  const [scaleSavedMsg, setScaleSavedMsg] = useState<string | null>(null);

  // Reflection Journal state
  const [selectedUnitId, setSelectedUnitId] = useState<string>(CURRICULUM_UNITS[0].id);
  const [goalText, setGoalText] = useState('');
  const [reflectionText, setReflectionText] = useState('');
  const [confidenceRating, setConfidenceRating] = useState<number>(4);
  const [savingJournal, setSavingJournal] = useState(false);

  const switchPhase = (nextPhase: 'pre' | 'post') => {
    setPhase(nextPhase);
    setScaleSavedMsg(null);
    const saved = nextPhase === 'pre' ? student.preMotivation : student.postMotivation;
    setAnswers(saved?.answers ?? {});
  };

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === MOTIVATION_ITEMS.length;

  const computeAverages = (ans: Record<string, number>) => {
    const byDim: Record<MotivationDimension, number[]> = {
      autonomy: [],
      competence: [],
      interest: [],
    };
    for (const item of MOTIVATION_ITEMS) {
      if (typeof ans[item.id] === 'number') {
        byDim[item.dimension].push(ans[item.id]);
      }
    }
    const avg = (arr: number[]) =>
      arr.length > 0 ? Number((arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(2)) : 0;
    const autonomy = avg(byDim.autonomy);
    const competence = avg(byDim.competence);
    const interest = avg(byDim.interest);
    const overall = Number(((autonomy + competence + interest) / 3).toFixed(2));
    return { autonomy, competence, interest, overall };
  };

  const handleSubmitScale = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!allAnswered) return;
    setSavingScale(true);
    setScaleSavedMsg(null);
    try {
      const assessment: MotivationAssessment = {
        phase,
        answers,
        submittedAt: new Date().toISOString(),
        averages: computeAverages(answers),
      };
      if (phase === 'pre') {
        await onSaveProgress({ preMotivation: assessment });
      } else {
        await onSaveProgress({ postMotivation: assessment });
      }
      setScaleSavedMsg(
        phase === 'pre'
          ? 'تم حفظ استجابات القياس القبلي للدافعية الذاتية بنجاح.'
          : 'تم حفظ استجابات القياس البعدي وحساب أثر التعلم بنجاح.'
      );
    } finally {
      setSavingScale(false);
    }
  };

  const handleSaveReflection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalText.trim() || !reflectionText.trim()) return;
    setSavingJournal(true);
    try {
      const unitObj = CURRICULUM_UNITS.find((u) => u.id === selectedUnitId) ?? CURRICULUM_UNITS[0];
      const entry: ReflectionEntry = {
        id: `ref-${Date.now()}`,
        unitId: unitObj.id,
        unitTitle: unitObj.title,
        goalText: goalText.trim(),
        reflectionText: reflectionText.trim(),
        confidenceRating,
        createdAt: new Date().toISOString(),
      };
      await onSaveProgress({
        reflections: [entry, ...student.reflections],
      });
      setGoalText('');
      setReflectionText('');
    } finally {
      setSavingJournal(false);
    }
  };

  const comparisonData = useMemo(() => {
    const dims: MotivationDimension[] = ['autonomy', 'competence', 'interest'];
    return dims.map((d) => ({
      key: d,
      label: DIMENSION_TITLES[d],
      pre: student.preMotivation?.averages[d] ?? 0,
      post: student.postMotivation?.averages[d] ?? 0,
    }));
  }, [student.preMotivation, student.postMotivation]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 space-y-10">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-slate-500">
            البعد الوجداني والدافعي · نظرية تقرير المصير (SDT)
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            مقياس الدافعية الذاتية ومفكرة التأمل البرمجي
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            أداة قياس قبلية وبعدية لمتابعة نمو الاستقلالية والكفاءة البرمجية والفضول المعرفي أثناء تعلم البرمجة بالمايكروبت.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 self-start">
          <button
            type="button"
            onClick={() => switchPhase('pre')}
            className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              phase === 'pre' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }`}
          >
            القياس القبلي {student.preMotivation ? '✓' : ''}
          </button>
          <button
            type="button"
            onClick={() => switchPhase('post')}
            className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              phase === 'post' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }`}
          >
            القياس البعدي {student.postMotivation ? '✓' : ''}
          </button>
        </div>
      </div>

      {/* Comparative Visual Results (when at least one assessment exists) */}
      {(student.preMotivation || student.postMotivation) && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                نتائج أبعاد الدافعية الذاتية (من 5 درجات)
              </h2>
              <p className="text-xs text-slate-500">
                مقارنة مباشرة بين القياس القبلي والقياس البعدي من استجابات الطالب الفعلية
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="inline-flex items-center gap-1.5 text-slate-600">
                <span className="h-2.5 w-2.5 rounded-sm bg-slate-400" aria-hidden="true" />
                القياس القبلي
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-800 font-semibold">
                <span className="h-2.5 w-2.5 rounded-sm bg-emerald-700" aria-hidden="true" />
                القياس البعدي
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {comparisonData.map((item) => (
              <div key={item.key} className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                <p className="text-xs font-bold text-slate-800">{item.label}</p>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-[11px] text-slate-600 mb-1 tabular-nums">
                      <span>القبلي</span>
                      <span>{item.pre > 0 ? `${item.pre} / 5` : 'غير مُقاس'}</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-slate-500"
                        style={{ width: `${(item.pre / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] text-emerald-900 font-semibold mb-1 tabular-nums">
                      <span>البعدي</span>
                      <span>{item.post > 0 ? `${item.post} / 5` : 'غير مُقاس'}</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-700"
                        style={{ width: `${(item.post / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Split Layout: Scale Form (7 cols) | Reflection Journal (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmitScale}
          className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 space-y-5"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                {phase === 'pre' ? 'استبانة القياس القبلي للدافعية' : 'استبانة القياس البعدي للدافعية'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                تمت الإجابة عن {answeredCount} من {MOTIVATION_ITEMS.length} فقرة
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {MOTIVATION_ITEMS.map((item, index) => (
              <div
                key={item.id}
                className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-medium text-slate-900 leading-relaxed">
                    <span className="font-mono text-xs text-slate-500 ml-2 tabular-nums">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    {item.text}
                  </p>
                  <span className="text-[11px] text-slate-500 shrink-0">
                    {DIMENSION_TITLES[item.dimension]}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {LIKERT_LABELS.map((opt) => {
                    const checked = answers[item.id] === opt.val;
                    return (
                      <label
                        key={opt.val}
                        className={`flex items-center justify-center rounded-md border px-2 py-2 text-[11px] font-medium cursor-pointer text-center transition-colors ${
                          checked
                            ? 'border-emerald-700 bg-emerald-700 text-white font-semibold'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`${phase}-${item.id}`}
                          className="sr-only"
                          checked={checked}
                          onChange={() =>
                            setAnswers((prev) => ({ ...prev, [item.id]: opt.val }))
                          }
                        />
                        <span>{opt.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {scaleSavedMsg && (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
              <span>{scaleSavedMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={!allAnswered || savingScale}
            className="w-full rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
          >
            {savingScale
              ? 'جارٍ الحفظ...'
              : allAnswered
                ? `حفظ ${phase === 'pre' ? 'القياس القبلي' : 'القياس البعدي'}`
                : `أجب عن جميع الفقرات (${answeredCount}/${MOTIVATION_ITEMS.length})`}
          </button>
        </form>

        {/* Self-Regulated Goal & Reflection Journal */}
        <div className="lg:col-span-5 space-y-6">
          <form
            onSubmit={handleSaveReflection}
            className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
          >
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <BookMarked className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-slate-900">
                تحديد الهدف والتأمل الذاتي
              </h2>
            </div>

            <div>
              <label htmlFor="ref-unit" className="block text-xs font-semibold text-slate-700 mb-1.5">
                الوحدة التعليمية
              </label>
              <select
                id="ref-unit"
                value={selectedUnitId}
                onChange={(e) => setSelectedUnitId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-700 focus:outline-none"
              >
                {CURRICULUM_UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.orderNumber}. {u.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="ref-goal" className="block text-xs font-semibold text-slate-700 mb-1.5">
                هدفي الشخصي في هذه الجلسة
              </label>
              <input
                id="ref-goal"
                type="text"
                value={goalText}
                onChange={(e) => setGoalText(e.target.value)}
                placeholder="مثال: أن أتمكن من برمجة الجملة الشرطية لدرجة الحرارة بنفسي"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-emerald-700 focus:outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="ref-text" className="block text-xs font-semibold text-slate-700 mb-1.5">
                ماذا تعلمت أو اكتشفت أثناء التطبيق؟
              </label>
              <textarea
                id="ref-text"
                rows={3}
                value={reflectionText}
                onChange={(e) => setReflectionText(e.target.value)}
                placeholder="اكتب ملاحظتك حول التحدي وكيف تغلبت عليه..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-emerald-700 focus:outline-none"
                required
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <label htmlFor="ref-conf" className="font-semibold text-slate-700">
                  مستوى ثقتي بعد الإنجاز
                </label>
                <span className="font-mono font-bold tabular-nums text-emerald-800">
                  {confidenceRating} / 5 درجات
                </span>
              </div>
              <input
                id="ref-conf"
                type="range"
                min={1}
                max={5}
                value={confidenceRating}
                onChange={(e) => setConfidenceRating(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </div>

            <button
              type="submit"
              disabled={savingJournal}
              className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
            >
              {savingJournal ? 'جارٍ التسجيل...' : 'حفظ في مفكرة التأمل'}
            </button>
          </form>

          {/* Past Reflections */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
            <h3 className="font-display text-base font-bold text-slate-900">
              سجل التأملات السابقة ({student.reflections.length})
            </h3>
            {student.reflections.length === 0 ? (
              <p className="text-xs text-slate-500">
                لم تُسجَّل تأملات بعد. دوّن هدفك الأول بعد تجربة بيئة البرمجة والمايكروبت.
              </p>
            ) : (
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {student.reflections.map((ref) => (
                  <article
                    key={ref.id}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                      <span className="font-semibold text-emerald-800 truncate">{ref.unitTitle}</span>
                      <span className="tabular-nums shrink-0">الثقة: {ref.confidenceRating}/5</span>
                    </div>
                    <p className="font-semibold text-slate-900">الهدف: {ref.goalText}</p>
                    <p className="text-slate-700 leading-relaxed">{ref.reflectionText}</p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
