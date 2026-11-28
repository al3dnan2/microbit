import React, { useMemo, useState } from 'react';
import { Sparkles, Wrench } from 'lucide-react';
import { CURRICULUM_UNITS } from '../data/curriculum';
import { LessonExample, MicrobitBlock } from '../types';
import { ExampleSimulator } from './ExampleSimulator';

interface EnrichmentViewProps {
  onCodeRun: () => void;
  onEditInLab: (unitId: string, blocks: MicrobitBlock[]) => void;
}

type FilterKey = 'all' | 'lesson1' | 'lesson2' | 'lesson3';

export const EnrichmentView: React.FC<EnrichmentViewProps> = ({
  onCodeRun,
  onEditInLab,
}) => {
  const [filter, setFilter] = useState<FilterKey>('all');

  const items = useMemo(() => {
    const list: Array<{
      unitId: string;
      unitGroup: string;
      example: LessonExample;
    }> = [];

    CURRICULUM_UNITS.forEach((unit) => {
      if (filter === 'lesson1' && unit.id !== 'unit-1' && unit.id !== 'unit-2') return;
      if (filter === 'lesson2' && unit.id !== 'unit-3' && unit.id !== 'unit-4') return;
      if (filter === 'lesson3' && unit.id !== 'unit-5' && unit.id !== 'unit-6') return;

      unit.enrichmentExamples.forEach((ex) => {
        list.push({
          unitId: unit.id,
          unitGroup: unit.lessonGroup,
          example: ex,
        });
      });
    });

    return list;
  }, [filter]);

  return (
    <div className="space-y-6">
      {/* Header & Lesson Filter */}
      <div className="rounded-xl border border-sky-200 bg-white px-6 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-800">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>إثرائي</span>
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            أمثلة إثرائية تحاكي أمثلة الكتاب
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            جرّب كل مثال إثرائي مباشرة عبر المحاكي المجاور له في نفس الشاشة.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 shrink-0">
          {[
            { id: 'all' as const, label: 'جميع الدروس' },
            { id: 'lesson1' as const, label: 'الدرس الأول' },
            { id: 'lesson2' as const, label: 'الدرس الثاني' },
            { id: 'lesson3' as const, label: 'الدرس الثالث' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Enrichment Examples: Each Example Side-by-Side With Its Own Live Simulator */}
      <div className="space-y-6">
        {items.map(({ unitId, unitGroup, example }) => (
          <article
            key={example.id}
            className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
          >
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              {/* Example Details & Python Code (Right in RTL) */}
              <div className="xl:col-span-5 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-sky-800">{example.sourceRef}</span>
                    <span className="text-slate-500">{unitGroup}</span>
                  </div>

                  <h2 className="font-display text-lg font-bold text-slate-900">
                    {example.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {example.description}
                  </p>

                  <pre
                    dir="ltr"
                    className="rounded-lg bg-slate-900 p-4 text-left font-mono text-xs leading-relaxed text-sky-300 overflow-x-auto"
                  >
                    <code>{example.pythonCode}</code>
                  </pre>
                </div>

                <button
                  type="button"
                  onClick={() => onEditInLab(unitId, example.blocks)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors self-start"
                >
                  <Wrench className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  <span>تعديل هذا المثال في محرر اللبنات</span>
                </button>
              </div>

              {/* Live Simulator Right Beside the Example (Left in RTL) */}
              <div className="xl:col-span-7">
                <ExampleSimulator blocks={example.blocks} onCodeRun={onCodeRun} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
