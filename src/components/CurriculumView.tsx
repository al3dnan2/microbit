import React from 'react';
import { CheckCircle2, Play, Clock } from 'lucide-react';
import { CURRICULUM_UNITS } from '../data/curriculum';
import { StudentProgressRecord } from '../types';

interface CurriculumViewProps {
  student: StudentProgressRecord;
  onStartUnit: (unitId: string) => void;
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({ student, onStartUnit }) => {
  const completedCount = student.completedUnits.length;
  const totalCount = CURRICULUM_UNITS.length;
  const overallPct = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-emerald-800">
            الوحدة الرابعة: البرمجة بواسطة المايكروبت
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            الدروس الستة (3 دروس على حصتين)
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            تعلّم برمجة المايكروبت خطوة بخطوة عبر ست حصص منظمة من كتاب الطالب (ص 401–454) مع أمثلة الكتاب والأمثلة الإثرائية ومحاكي MakeCode ومرافقة الوكيل الذكي.
          </p>
        </div>

        {/* Motivating Progress Meter */}
        <div className="w-full md:w-72 rounded-xl border border-slate-200 bg-white p-4 space-y-2">
          <div className="flex justify-between text-xs font-semibold text-slate-700">
            <span>تقدمك في الدروس</span>
            <span className="font-mono tabular-nums text-emerald-800">
              {completedCount} / {totalCount} ({overallPct}%)
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-700 transition-all duration-300"
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* 4 Clean Sequential Lesson Cards */}
      <div className="space-y-5">
        {CURRICULUM_UNITS.map((unit) => {
          const score = student.unitScores[unit.id] ?? 0;
          const isCompleted = student.completedUnits.includes(unit.id);
          const quizPassed = Boolean(student.quizCompleted[unit.id]);

          return (
            <article
              key={unit.id}
              className="rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-emerald-300"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-emerald-800">{unit.textbookRef}</span>
                    <span aria-hidden="true">·</span>
                    <span>{unit.difficulty}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {unit.durationMinutes} دقيقة
                    </span>
                  </div>

                  <h2 className="font-display text-xl font-bold text-slate-900">{unit.title}</h2>
                  <p className="text-sm text-slate-600">{unit.makkahContext}</p>

                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                    {unit.objectives.map((obj, idx) => (
                      <li
                        key={idx}
                        className="text-xs text-slate-700 bg-slate-50 rounded-lg p-3 border border-slate-100 leading-relaxed"
                      >
                        {obj}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-4 border-t lg:border-t-0 lg:border-r border-slate-100 pt-4 lg:pt-0 lg:pr-6 shrink-0">
                  <div className="text-right lg:text-left space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-semibold">
                      {isCompleted ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                          <span className="text-emerald-800">مكتمل</span>
                        </>
                      ) : (
                        <span className="text-slate-500">جاهز للتعلم</span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 tabular-nums">
                      الإتقان: <span className="font-semibold text-slate-900">{score}%</span> · التقويم:{' '}
                      <span className="font-semibold text-slate-900">{quizPassed ? 'مجتاز' : 'متاح'}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onStartUnit(unit.id)}
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isCompleted ? 'مراجعة الدرس' : 'ابدأ الدرس الآن'}</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
