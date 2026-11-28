import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ClipboardCheck,
  HelpCircle,
  ChevronLeft,
  BookOpen,
  Wrench,
  Award,
  Code2,
  BookMarked,
} from 'lucide-react';
import { CURRICULUM_UNITS, evaluateUnitCriteria } from '../data/curriculum';
import {
  LabTab,
  LessonExample,
  MicrobitBlock,
  MicrobitHardwareState,
  MicrobitSensors,
  StudentProgressRecord,
} from '../types';
import {
  SimulationStep,
  TriggerEventType,
  blocksToPython,
  createInitialHardwareState,
  executeMicrobitTimeline,
  playWebAudioTone,
} from '../utils/microbitEngine';
import { BlockEditor } from './BlockEditor';
import { MicrobitBoardSimulator } from './MicrobitBoardSimulator';
import { ExampleSimulator } from './ExampleSimulator';
import { MakeCodePanel } from './MakeCodePanel';
import { AgentMentorPanel } from './AgentMentorPanel';

interface MicrobitLabProps {
  activeUnitId: string;
  activeLabTab: LabTab;
  loadedExampleBlocks?: MicrobitBlock[] | null;
  student: StudentProgressRecord;
  onSelectUnit: (unitId: string) => void;
  onChangeLabTab: (tab: LabTab) => void;
  onSaveProgress: (patch: Partial<StudentProgressRecord>) => Promise<void>;
}

const MICROBIT_PARTS = [
  {
    id: 'leds',
    label: 'شاشة 25 مصباح LED',
    desc: 'مصفوفة 5×5 لعرض النصوص والرموز والأرقام وقياس الإضاءة المحيطة (ص 402).',
  },
  {
    id: 'buttons',
    label: 'الزران A و B',
    desc: 'أزرار إدخال قابلة للبرمجة بشكل منفرد (Button.A / B) أو معاً (Button.AB).',
  },
  {
    id: 'pins',
    label: 'منافذ التوصيل (0, 1, 2, 3V, GND)',
    desc: 'أطراف نحاسية لتوصيل المستشعرات والملحقات الخارجية باللوح.',
  },
  {
    id: 'sensors',
    label: 'المستشعرات المدمجة',
    desc: 'تشمل مستشعر درجة الحرارة والبوصلة الرقمية ومقياس التسارع ومستشعر اللمس (ص 445).',
  },
  {
    id: 'usb',
    label: 'منفذ USB والمعالج',
    desc: 'منفذ نقل ملفات .hex من MakeCode إلى المايكروبت وتشغيل الأوامر بسرعة.',
  },
];

export const MicrobitLab: React.FC<MicrobitLabProps> = ({
  activeUnitId,
  activeLabTab,
  loadedExampleBlocks,
  student,
  onSelectUnit,
  onChangeLabTab,
  onSaveProgress,
}) => {
  const unit = useMemo(
    () => CURRICULUM_UNITS.find((u) => u.id === activeUnitId) ?? CURRICULUM_UNITS[0],
    [activeUnitId]
  );

  const [selectedPartId, setSelectedPartId] = useState<string>('leds');
  const [blocks, setBlocks] = useState<MicrobitBlock[]>(() =>
    structuredClone(loadedExampleBlocks ?? unit.starterBlocks)
  );
  const [sensors, setSensors] = useState<MicrobitSensors>({
    temperature: 25,
    lightLevel: 140,
    compassHeading: 180,
  });
  const [hardware, setHardware] = useState<MicrobitHardwareState>(() => createInitialHardwareState());
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [verificationResult, setVerificationResult] = useState<{
    passedIds: string[];
    score: number;
    allPassed: boolean;
  } | null>(null);

  const [selectedQuizIdx, setSelectedQuizIdx] = useState<number | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<{ correct: boolean; message: string } | null>(null);
  const [showHint, setShowHint] = useState(false);

  const timersRef = useRef<number[]>([]);
  const hardwareRef = useRef<MicrobitHardwareState>(hardware);
  hardwareRef.current = hardware;

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const playTimeline = useCallback(
    (steps: SimulationStep[], playAudio: boolean) => {
      clearTimers();
      if (steps.length === 0) return;

      let elapsed = 0;
      steps.forEach((step) => {
        const timerId = window.setTimeout(() => {
          setHardware(step.state);
          if (playAudio && step.toneHz) {
            playWebAudioTone(step.toneHz);
          }
        }, elapsed);
        timersRef.current.push(timerId);
        elapsed += step.delayMs;
      });
    },
    [clearTimers]
  );

  const runTriggers = useCallback(
    (
      targetBlocks: MicrobitBlock[],
      triggers: TriggerEventType[],
      fromFresh: boolean,
      customSensors: MicrobitSensors,
      playAudio: boolean
    ) => {
      const base = fromFresh ? createInitialHardwareState() : hardwareRef.current;
      const { steps } = executeMicrobitTimeline(targetBlocks, triggers, base, customSensors);
      if (fromFresh && steps.length === 0) {
        setHardware(base);
        return;
      }
      playTimeline(steps, playAudio);
    },
    [playTimeline]
  );

  useEffect(() => {
    const starter = structuredClone(loadedExampleBlocks ?? unit.starterBlocks);
    setBlocks(starter);
    clearTimers();
    setHardware(createInitialHardwareState());
    setVerificationResult(null);
    setSelectedQuizIdx(null);
    setQuizFeedback(null);
    setShowHint(false);
    return () => clearTimers();
  }, [unit.id, loadedExampleBlocks, clearTimers]);

  const pythonCode = useMemo(() => blocksToPython(blocks), [blocks]);
  const liveEval = useMemo(() => evaluateUnitCriteria(unit.id, blocks), [unit.id, blocks]);

  const handleRunStart = () => {
    runTriggers(blocks, ['on_start', 'forever'], true, sensors, soundEnabled);
    onSaveProgress({ codeRunsCount: student.codeRunsCount + 1 });
  };

  const handleLoadExampleInSimulator = (example: LessonExample) => {
    const cloned = structuredClone(example.blocks);
    setBlocks(cloned);
    setVerificationResult(null);
    onChangeLabTab('practice');
    runTriggers(cloned, ['on_start', 'forever'], true, sensors, soundEnabled);
    onSaveProgress({ codeRunsCount: student.codeRunsCount + 1 });
  };

  const handleApplyBlocksAndRun = (nextBlocks: MicrobitBlock[]) => {
    const cloned = structuredClone(nextBlocks);
    setBlocks(cloned);
    setVerificationResult(null);
    runTriggers(cloned, ['on_start', 'forever'], true, sensors, soundEnabled);
    onSaveProgress({ codeRunsCount: student.codeRunsCount + 1 });
  };

  const handleSensorsChange = (nextSensors: MicrobitSensors) => {
    setSensors(nextSensors);
    if (blocks.some((b) => b.type === 'forever')) {
      runTriggers(blocks, ['forever'], false, nextSensors, soundEnabled);
    }
  };

  const handlePressA = () => {
    runTriggers(blocks, ['on_button_a'], false, sensors, soundEnabled);
  };

  const handlePressB = () => {
    runTriggers(blocks, ['on_button_b'], false, sensors, soundEnabled);
  };

  const handlePressAB = () => {
    runTriggers(blocks, ['on_button_ab'], false, sensors, soundEnabled);
  };

  const handleShake = () => {
    runTriggers(blocks, ['on_shake'], false, sensors, soundEnabled);
  };

  const handleResetSimulator = () => {
    clearTimers();
    setHardware(createInitialHardwareState());
  };

  const handleVerifyChallenge = async () => {
    const result = evaluateUnitCriteria(unit.id, blocks);
    setVerificationResult(result);

    const prevBest = student.unitScores[unit.id] ?? 0;
    const nextScore = Math.max(prevBest, result.score);
    const nextCompleted =
      result.allPassed && !student.completedUnits.includes(unit.id)
        ? [...student.completedUnits, unit.id]
        : student.completedUnits;

    await onSaveProgress({
      unitScores: { ...student.unitScores, [unit.id]: nextScore },
      completedUnits: nextCompleted,
    });
  };

  const handleSubmitQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedQuizIdx === null) return;
    const isCorrect = selectedQuizIdx === unit.quiz.correctIndex;
    setQuizFeedback({
      correct: isCorrect,
      message: isCorrect
        ? `إجابة صحيحة! ${unit.quiz.explanation}`
        : `حاول مرة أخرى: ${unit.quiz.explanation}`,
    });
    if (isCorrect) {
      await onSaveProgress({
        quizCompleted: { ...student.quizCompleted, [unit.id]: true },
      });
    }
  };

  const activePart = MICROBIT_PARTS.find((p) => p.id === selectedPartId) ?? MICROBIT_PARTS[0];

  return (
    <div className="space-y-5">
      {/* Compact Active Lesson Header */}
      <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-emerald-800">{unit.textbookRef}</span>
            <span aria-hidden="true">·</span>
            <span>{unit.makkahContext}</span>
          </div>
          <h1 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            {unit.title}
          </h1>
        </div>

        <span className="text-xs text-slate-500 tabular-nums shrink-0">
          أفضل إنجاز: <strong className="text-emerald-800">{student.unitScores[unit.id] ?? 0}%</strong>
        </span>
      </div>

      {/* Main 2-Zone Workspace: LARGE Lesson/Examples/MakeCode Stage | Dedicated Agent Question Column */}
      <div className="flex flex-col xl:flex-row gap-5 items-start">
        {/* Large Primary Lesson & Practice Stage */}
        <div className="flex-1 min-w-0 w-full space-y-5">
          {/* Clean 3-Tab Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => onChangeLabTab('lesson')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeLabTab === 'lesson'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>شرح الدرس والأمثلة</span>
              </button>

              <button
                type="button"
                onClick={() => onChangeLabTab('practice')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeLabTab === 'practice'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                <span>المحاكي واللبنات</span>
              </button>

              <button
                type="button"
                onClick={() => onChangeLabTab('makecode')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeLabTab === 'makecode'
                    ? 'bg-white text-sky-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>قسم MakeCode</span>
              </button>
            </div>
          </div>

          {/* TAB 1: LARGE LESSON SHOWCASE — Textbook Content, Textbook Examples & Enrichment Examples */}
          {activeLabTab === 'lesson' && (
            <div className="space-y-6">
              {/* Lesson Overview & Interactive Visual Guide */}
              <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-emerald-800">{unit.textbookRef}</p>
                    <h2 className="font-display text-xl font-bold text-slate-900">
                      مفاهيم الحصة وأهدافها من كتاب الطالب
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onChangeLabTab('practice')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
                  >
                    <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>انتقل إلى التطبيق العملي</span>
                  </button>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {unit.conceptSummary}
                </p>

                <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {unit.objectives.map((obj, idx) => (
                    <li
                      key={idx}
                      className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-800 leading-relaxed"
                    >
                      {obj}
                    </li>
                  ))}
                </ul>

                {/* Interactive Textbook Aid per Session */}
                {(unit.id === 'unit-1' || unit.id === 'unit-2') && (
                  <div className="space-y-3 pt-1">
                    <p className="text-xs font-bold text-slate-800">
                      مستكشف مكونات لوح المايكروبت التفاعلي (ص 402):
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {MICROBIT_PARTS.map((part) => (
                        <button
                          key={part.id}
                          type="button"
                          onClick={() => setSelectedPartId(part.id)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                            selectedPartId === part.id
                              ? 'border-emerald-700 bg-emerald-700 text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {part.label}
                        </button>
                      ))}
                    </div>
                    <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-800">
                      <strong className="text-emerald-900">{activePart.label}: </strong>
                      {activePart.desc}
                    </p>
                  </div>
                )}

                {(unit.id === 'unit-3' || unit.id === 'unit-4') && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
                      <p className="text-xs font-bold text-slate-900">أولوية العمليات الحسابية (ص 426)</p>
                      <ol className="space-y-1 text-xs text-slate-700 list-decimal list-inside">
                        <li>الأقواس <code dir="ltr" className="font-mono font-bold">()</code></li>
                        <li>الأس <code dir="ltr" className="font-mono font-bold">**</code></li>
                        <li>الضرب والقسمة <code dir="ltr" className="font-mono font-bold">* /</code></li>
                        <li>الجمع والطرح <code dir="ltr" className="font-mono font-bold">+ -</code></li>
                      </ol>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
                      <p className="text-xs font-bold text-slate-900">إحداثيات الشاشة 5×5 (ص 427)</p>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        نقطة الأصل <code dir="ltr" className="font-mono font-bold">(0, 0)</code> في الزاوية العلوية اليسرى. يزداد المحور السيني <code className="font-mono">x</code> لليمين (0 إلى 4) ويزداد الصادي <code className="font-mono">y</code> للأسفل (0 إلى 4).
                      </p>
                    </div>
                  </div>
                )}

                {unit.id === 'unit-5' && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2 pt-1">
                    <p className="text-xs font-bold text-slate-900">المعاملات الشرطية في بايثون (ص 440)</p>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center text-xs">
                      {[
                        { op: '==', ar: 'يساوي' },
                        { op: '>', ar: 'أكبر من' },
                        { op: '<', ar: 'أصغر من' },
                        { op: '>=', ar: 'أكبر أو يساوي' },
                        { op: '<=', ar: 'أصغر أو يساوي' },
                        { op: '!=', ar: 'لا يساوي' },
                      ].map((item) => (
                        <div key={item.op} className="rounded border border-slate-200 bg-white p-2">
                          <div dir="ltr" className="font-mono font-bold text-emerald-800">{item.op}</div>
                          <div className="text-[11px] text-slate-600 mt-0.5">{item.ar}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {unit.id === 'unit-6' && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2 pt-1">
                    <p className="text-xs font-bold text-slate-900">مثال تنفيذ مشروع الوحدة عند N = 4 (ص 454)</p>
                    <div className="grid grid-cols-4 gap-2 text-center text-xs">
                      {[1, 2, 3, 4].map((num) => (
                        <div key={num} className="rounded border border-slate-200 bg-white p-2">
                          <div dir="ltr" className="font-mono text-[11px] text-slate-500">{num}²</div>
                          <div className="font-display font-bold text-base text-emerald-800 tabular-nums">
                            {num * num}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>

              {/* Textbook Examples Section — Each Example Has Live Simulator Directly Underneath */}
              <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 space-y-6">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <BookMarked className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900">
                      أمثلة من الكتاب المدرسي
                    </h2>
                    <p className="text-xs text-slate-500">
                      تحت كل مثال يوجد محاكي المايكروبت التفاعلي لتجربته مباشرة
                    </p>
                  </div>
                </div>

                <div className="space-y-8">
                  {unit.textbookExamples.map((ex) => (
                    <article
                      key={ex.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 space-y-5"
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold text-emerald-800">{ex.sourceRef}</span>
                          <button
                            type="button"
                            onClick={() => handleLoadExampleInSimulator(ex)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors"
                          >
                            <Wrench className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                            <span>فتح في محرر اللبنات الكامل</span>
                          </button>
                        </div>

                        <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
                          {ex.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {ex.description}
                        </p>

                        <pre
                          dir="ltr"
                          className="rounded-lg bg-slate-900 p-4 text-left font-mono text-xs leading-relaxed text-emerald-300 overflow-x-auto"
                        >
                          <code>{ex.pythonCode}</code>
                        </pre>
                      </div>

                      {/* Live Simulator Placed Directly Underneath the Example */}
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-slate-700">
                          جرّب هذا المثال مباشرة في المحاكي:
                        </p>
                        <ExampleSimulator
                          blocks={ex.blocks}
                          onCodeRun={() => onSaveProgress({ codeRunsCount: student.codeRunsCount + 1 })}
                        />
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* Key Commands + Formative Quiz */}
              <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
                  <h3 className="font-display text-base font-bold text-slate-900">
                    أهم الأوامر البرمجية في الحصة
                  </h3>
                  <div className="divide-y divide-slate-100 rounded-lg border border-slate-200">
                    {unit.keyCommands.map((cmd, i) => (
                      <div key={i} className="flex flex-col gap-1 px-3.5 py-2.5 text-xs">
                        <code dir="ltr" className="font-mono font-semibold text-emerald-900 bg-emerald-50 px-2 py-0.5 rounded self-start">
                          {cmd.code}
                        </code>
                        <span className="text-slate-600">{cmd.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-base font-bold text-slate-900">
                      التقويم السريع (اختبر فهمك)
                    </h3>
                    <span className="text-xs font-semibold text-emerald-800">
                      {student.quizCompleted[unit.id] ? 'تم الاجتياز' : 'سؤال تفاعلي'}
                    </span>
                  </div>

                  <form onSubmit={handleSubmitQuiz} className="space-y-3">
                    <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                      {unit.quiz.prompt}
                    </p>

                    <div className="space-y-2">
                      {unit.quiz.options.map((opt, idx) => (
                        <label
                          key={idx}
                          className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 text-xs cursor-pointer transition-colors ${
                            selectedQuizIdx === idx
                              ? 'border-emerald-700 bg-emerald-50 text-slate-900 font-semibold'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`quiz-${unit.id}`}
                            checked={selectedQuizIdx === idx}
                            onChange={() => {
                              setSelectedQuizIdx(idx);
                              setQuizFeedback(null);
                            }}
                            className="accent-emerald-700"
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>

                    <button
                      type="submit"
                      disabled={selectedQuizIdx === null}
                      className="rounded-lg bg-emerald-700 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
                    >
                      تحقق من الإجابة
                    </button>

                    {quizFeedback && (
                      <p
                        className={`rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
                          quizFeedback.correct
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                            : 'border-rose-200 bg-rose-50 text-rose-900'
                        }`}
                      >
                        {quizFeedback.message}
                      </p>
                    )}
                  </form>
                </div>
              </section>
            </div>
          )}

          {/* TAB 2: INTERACTIVE SIMULATOR & BLOCKS */}
          {activeLabTab === 'practice' && (
            <div className="space-y-5">
              {/* Concise Challenge Card */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-emerald-800">المهمة التطبيقية للحصة:</span>
                  <button
                    type="button"
                    onClick={() => setShowHint((v) => !v)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-900"
                  >
                    <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{showHint ? 'إخفاء التلميح' : 'عرض تلميح سريع'}</span>
                  </button>
                </div>
                <p className="text-sm text-slate-800 leading-relaxed">{unit.challengeDescription}</p>
                {showHint && (
                  <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-950">
                    {unit.solutionHint}
                  </p>
                )}
              </div>

              <MicrobitBoardSimulator
                hardware={hardware}
                sensors={sensors}
                soundEnabled={soundEnabled}
                onToggleSound={() => setSoundEnabled((s) => !s)}
                onSensorsChange={handleSensorsChange}
                onRunStart={handleRunStart}
                onPressA={handlePressA}
                onPressB={handlePressB}
                onPressAB={handlePressAB}
                onShake={handleShake}
                onReset={handleResetSimulator}
              />

              <BlockEditor
                blocks={blocks}
                pythonCode={pythonCode}
                onChangeBlocks={setBlocks}
                onResetToStarter={() => {
                  setBlocks(structuredClone(unit.starterBlocks));
                  setHardware(createInitialHardwareState());
                  setVerificationResult(null);
                }}
              />

              {/* Automated Verification Strip */}
              <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      التحقق من إنجاز الحصة
                    </h3>
                    <p className="text-xs text-slate-500">
                      اختبر حلك تلقائياً أو اطرح سؤالك على الوكيل الذكي في الجهة المقابلة
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleVerifyChallenge}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
                  >
                    <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                    <span>فحص الحل وحفظ التقدم</span>
                  </button>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {unit.criteria.map((c) => {
                    const passed = (verificationResult ?? liveEval).passedIds.includes(c.id);
                    return (
                      <li
                        key={c.id}
                        className={`flex items-start gap-2 rounded-lg border p-3 text-xs ${
                          passed
                            ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                            : 'border-slate-200 bg-slate-50 text-slate-700'
                        }`}
                      >
                        {passed ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                        ) : (
                          <Circle className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                        )}
                        <div>
                          <p className="font-medium leading-snug">{c.label}</p>
                          <span className="mt-1 block text-[11px] font-semibold">
                            {passed ? 'متحقق' : 'قيد العمل'}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {verificationResult && (
                  <div
                    className={`rounded-lg border px-4 py-3 text-xs font-medium flex flex-wrap items-center justify-between gap-3 ${
                      verificationResult.allPassed
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                        : 'border-amber-300 bg-amber-50 text-amber-950'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      {verificationResult.allPassed && (
                        <Award className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {verificationResult.allPassed
                          ? 'ممتاز! حققت جميع مهارات هذه الحصة بنجاح.'
                          : `تحققت ${verificationResult.passedIds.length} من ${unit.criteria.length} معايير. يمكنك سؤال الوكيل الذكي للمساعدة.`}
                      </span>
                    </span>

                    {verificationResult.allPassed && unit.id !== 'unit-6' && (
                      <button
                        type="button"
                        onClick={() => {
                          const idx = CURRICULUM_UNITS.findIndex((u) => u.id === unit.id);
                          if (idx >= 0 && idx + 1 < CURRICULUM_UNITS.length) {
                            onSelectUnit(CURRICULUM_UNITS[idx + 1].id);
                            onChangeLabTab('lesson');
                          }
                        }}
                        className="inline-flex items-center gap-1 rounded-md bg-emerald-700 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
                      >
                        <span>الحصة التالية</span>
                        <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                )}
              </section>
            </div>
          )}

          {/* TAB 3: DEDICATED MAKECODE SECTION */}
          {activeLabTab === 'makecode' && (
            <MakeCodePanel
              unit={unit}
              blocks={blocks}
              currentPythonCode={pythonCode}
              hardware={hardware}
              sensors={sensors}
              soundEnabled={soundEnabled}
              onChangeBlocks={setBlocks}
              onResetToStarter={() => {
                setBlocks(structuredClone(unit.starterBlocks));
                setHardware(createInitialHardwareState());
                setVerificationResult(null);
              }}
              onApplyBlocksAndRun={handleApplyBlocksAndRun}
              onToggleSound={() => setSoundEnabled((s) => !s)}
              onSensorsChange={handleSensorsChange}
              onRunStart={handleRunStart}
              onPressA={handlePressA}
              onPressB={handlePressB}
              onPressAB={handlePressAB}
              onShake={handleShake}
              onReset={handleResetSimulator}
            />
          )}
        </div>

        {/* Dedicated Column: Strictly & Clearly Reserved for the Intelligent Agent Questions */}
        <div className="w-full xl:w-[350px] shrink-0 xl:sticky xl:top-20">
          <AgentMentorPanel
            key={unit.id}
            unit={unit}
            pythonCode={pythonCode}
            passedCriteria={liveEval.passedIds.length}
            totalCriteria={unit.criteria.length}
            sensors={sensors}
            studentName={student.studentName}
            motivationOverall={
              student.postMotivation?.averages.overall ??
              student.preMotivation?.averages.overall ??
              null
            }
            onAgentInteractionRecorded={(newCount) => {
              onSaveProgress({ agentInteractionsCount: newCount });
            }}
          />
        </div>
      </div>
    </div>
  );
};
