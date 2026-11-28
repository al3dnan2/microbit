import React from 'react';
import { CheckCircle2, ChevronLeft, Code2, Sparkles } from 'lucide-react';
import { CURRICULUM_UNITS } from '../data/curriculum';
import { AppView, LabTab, StudentProgressRecord } from '../types';

interface LessonsSidebarProps {
  activeUnitId: string;
  activeView: AppView;
  activeLabTab: LabTab;
  student: StudentProgressRecord;
  onSelectLesson: (unitId: string, targetTab?: LabTab) => void;
  onOpenEnrichment: () => void;
}

const SIDE_TITLES: Record<string, string> = {
  'unit-1': 'الدرس 1 (حصة 1): المكونات والأزرار',
  'unit-2': 'الدرس 1 (حصة 2): الهز والمتغير N',
  'unit-3': 'الدرس 2 (حصة 1): الإحداثيات والألعاب',
  'unit-4': 'الدرس 2 (حصة 2): حلقات التكرار for',
  'unit-5': 'الدرس 3 (حصة 1): الشرط ومستشعر الحرارة',
  'unit-6': 'الدرس 3 (حصة 2): المستشعرات ومشروع N²',
};

const SIDE_PAGES: Record<string, string> = {
  'unit-1': 'ص 401 – 413',
  'unit-2': 'ص 414 – 424',
  'unit-3': 'ص 425 – 431',
  'unit-4': 'ص 432 – 439',
  'unit-5': 'ص 440 – 452',
  'unit-6': 'ص 452 – 454',
};

export const LessonsSidebar: React.FC<LessonsSidebarProps> = ({
  activeUnitId,
  activeView,
  activeLabTab,
  student,
  onSelectLesson,
  onOpenEnrichment,
}) => {
  const isEnrichmentActive = activeView === 'enrichment';

  return (
    <aside
      aria-label="قائمة الدروس"
      className="w-full lg:w-64 shrink-0 lg:sticky lg:top-20 rounded-xl border border-slate-200 bg-white p-3.5 space-y-2.5"
    >
      <nav aria-label="الدروس الستة" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
        {CURRICULUM_UNITS.map((unit) => {
          const isActive = activeView === 'lab' && activeUnitId === unit.id && activeLabTab !== 'makecode';
          const isCompleted = student.completedUnits.includes(unit.id);
          const score = student.unitScores[unit.id] ?? 0;

          return (
            <button
              key={unit.id}
              type="button"
              onClick={() => onSelectLesson(unit.id, 'lesson')}
              className={`group w-full rounded-xl border p-3 text-right transition-colors duration-150 flex items-start justify-between gap-2 ${
                isActive
                  ? 'border-emerald-600 bg-emerald-50/70'
                  : 'border-slate-200 bg-slate-50/60 hover:border-emerald-300 hover:bg-white'
              }`}
            >
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-1.5 text-[11px]">
                  <span
                    className={`font-mono font-bold tabular-nums ${
                      isActive ? 'text-emerald-800' : 'text-slate-500'
                    }`}
                  >
                    {unit.orderNumber}
                  </span>
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <span className="text-slate-500 tabular-nums">
                    {SIDE_PAGES[unit.id] ?? ''}
                  </span>
                </div>

                <p
                  className={`font-display text-xs font-bold leading-snug ${
                    isActive ? 'text-emerald-950' : 'text-slate-900'
                  }`}
                >
                  {SIDE_TITLES[unit.id] ?? unit.title}
                </p>

                <div className="flex items-center gap-2 text-[11px]">
                  {isCompleted ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>مكتمل</span>
                    </span>
                  ) : (
                    <span className="text-slate-500 tabular-nums">
                      {score > 0 ? `الإتقان ${score}%` : 'عرض الدرس'}
                    </span>
                  )}
                </div>
              </div>

              <ChevronLeft
                className={`h-4 w-4 shrink-0 mt-1 transition-transform ${
                  isActive
                    ? 'text-emerald-700 -translate-x-0.5'
                    : 'text-slate-400 group-hover:text-emerald-700 group-hover:-translate-x-0.5'
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}

        {/* Side Tab: Enrichment Examples ("إثرائي") */}
        <button
          type="button"
          onClick={onOpenEnrichment}
          className={`group w-full rounded-xl border p-3 text-right transition-colors duration-150 flex items-center justify-between gap-2 ${
            isEnrichmentActive
              ? 'border-sky-600 bg-sky-50 text-sky-950'
              : 'border-sky-200 bg-sky-50/40 text-sky-900 hover:border-sky-400 hover:bg-sky-50'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="h-4 w-4 text-sky-700 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="font-display text-xs font-bold">إثرائي</p>
              <p className="text-[11px] text-sky-800/80">أمثلة إثرائية تحاكي الكتاب</p>
            </div>
          </div>
          <ChevronLeft
            className={`h-4 w-4 shrink-0 transition-transform ${
              isEnrichmentActive ? 'text-sky-700 -translate-x-0.5' : 'text-sky-600 group-hover:-translate-x-0.5'
            }`}
            aria-hidden="true"
          />
        </button>
      </nav>

      {/* Quick Direct Shortcut to MakeCode Section */}
      <button
        type="button"
        onClick={() => onSelectLesson(activeUnitId, 'makecode')}
        className={`w-full rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors flex items-center justify-between gap-2 ${
          activeView === 'lab' && activeLabTab === 'makecode'
            ? 'border-sky-600 bg-sky-50 text-sky-950'
            : 'border-slate-200 bg-slate-900 text-white hover:bg-slate-800'
        }`}
      >
        <span className="inline-flex items-center gap-2">
          <Code2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>قسم MakeCode</span>
        </span>
        <ChevronLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      </button>
    </aside>
  );
};
