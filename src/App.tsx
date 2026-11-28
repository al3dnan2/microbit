import { useEffect, useState } from 'react';
import { AppView, LabTab, MicrobitBlock, StudentProgressRecord } from './types';
import { TopBar } from './components/TopBar';
import { LessonsSidebar } from './components/LessonsSidebar';
import { HomeView } from './components/HomeView';
import { CurriculumView } from './components/CurriculumView';
import { MicrobitLab } from './components/MicrobitLab';
import { EnrichmentView } from './components/EnrichmentView';
import { MotivationModule } from './components/MotivationModule';
import { ResearchDashboard } from './components/ResearchDashboard';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [activeUnitId, setActiveUnitId] = useState<string>('unit-1');
  const [activeLabTab, setActiveLabTab] = useState<LabTab>('lesson');
  const [loadedExampleBlocks, setLoadedExampleBlocks] = useState<MicrobitBlock[] | null>(null);
  const [activeStudent, setActiveStudent] = useState<StudentProgressRecord | null>(null);
  const [allStudents, setAllStudents] = useState<StudentProgressRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch('/api/progress');
        if (!res.ok) throw new Error('تعذر تحميل بيانات التقدم من الخادم');
        const data = await res.json();
        if (!cancelled) {
          setActiveStudent(data.activeStudent);
          setAllStudents(data.allStudents ?? []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'حدث خطأ غير متوقع');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSaveProgress = async (patch: Partial<StudentProgressRecord>) => {
    if (!activeStudent) return;
    const optimistic = { ...activeStudent, ...patch };
    setActiveStudent(optimistic);

    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      if (res.ok) {
        const data = await res.json();
        setActiveStudent(data.activeStudent);
        setAllStudents(data.allStudents ?? []);
      }
    } catch {
      // Keep local optimistic state if offline briefly
    }
  };

  const handleSwitchStudent = async (studentId: string) => {
    const res = await fetch('/api/progress/student', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentId }),
    });
    if (res.ok) {
      const data = await res.json();
      setActiveStudent(data.activeStudent);
      setAllStudents(data.allStudents ?? []);
    }
  };

  const handleCreateStudent = async (payload: {
    studentName: string;
    schoolName: string;
    gradeSection: string;
  }) => {
    const res = await fetch('/api/progress/student', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const data = await res.json();
      setActiveStudent(data.activeStudent);
      setAllStudents(data.allStudents ?? []);
    }
  };

  const handleOpenLab = (unitId: string, tab: LabTab = 'lesson', customBlocks: MicrobitBlock[] | null = null) => {
    setActiveUnitId(unitId);
    setActiveLabTab(tab);
    setLoadedExampleBlocks(customBlocks);
    setActiveView('lab');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <TopBar activeView={activeView} onNavigate={setActiveView} />

      <main className="flex-1">
        {loading ? (
          <div className="mx-auto max-w-7xl px-6 py-20 text-center text-sm text-slate-600">
            جارٍ تجهيز منصة المبرمج الماهر وبيانات المتعلم...
          </div>
        ) : error || !activeStudent ? (
          <div className="mx-auto max-w-xl px-6 py-20 text-center space-y-3">
            <p className="text-sm font-semibold text-rose-800">{error ?? 'تعذر تهيئة الجلسة'}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
            >
              إعادة المحاولة
            </button>
          </div>
        ) : activeView === 'research' ? (
          <ResearchDashboard
            activeStudent={activeStudent}
            allStudents={allStudents}
            onSwitchStudent={handleSwitchStudent}
            onCreateStudent={handleCreateStudent}
          />
        ) : (
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6">
            <div className="flex flex-col lg:flex-row items-start gap-6">
              {/* Persistent Right-Side List of the 6 Lessons + إثرائي + MakeCode */}
              <LessonsSidebar
                activeUnitId={activeUnitId}
                activeView={activeView}
                activeLabTab={activeLabTab}
                student={activeStudent}
                onSelectLesson={(unitId, tab) => handleOpenLab(unitId, tab ?? 'lesson', null)}
                onOpenEnrichment={() => setActiveView('enrichment')}
              />

              {/* Large Main Content Area */}
              <div className="flex-1 min-w-0 w-full">
                {activeView === 'home' && (
                  <HomeView
                    student={activeStudent}
                    onOpenLab={(unitId, tab) => handleOpenLab(unitId, tab, null)}
                    onOpenEnrichment={() => setActiveView('enrichment')}
                    onUpdateStudentProfile={async (updates) => {
                      await handleSaveProgress(updates);
                    }}
                  />
                )}

                {activeView === 'curriculum' && (
                  <CurriculumView
                    student={activeStudent}
                    onStartUnit={(unitId) => handleOpenLab(unitId, 'lesson', null)}
                  />
                )}

                {activeView === 'lab' && (
                  <MicrobitLab
                    activeUnitId={activeUnitId}
                    activeLabTab={activeLabTab}
                    loadedExampleBlocks={loadedExampleBlocks}
                    student={activeStudent}
                    onSelectUnit={(unitId) => {
                      setLoadedExampleBlocks(null);
                      setActiveUnitId(unitId);
                    }}
                    onChangeLabTab={setActiveLabTab}
                    onSaveProgress={handleSaveProgress}
                  />
                )}

                {activeView === 'enrichment' && (
                  <EnrichmentView
                    onCodeRun={() =>
                      handleSaveProgress({ codeRunsCount: activeStudent.codeRunsCount + 1 })
                    }
                    onEditInLab={(unitId, exampleBlocks) =>
                      handleOpenLab(unitId, 'practice', exampleBlocks)
                    }
                  />
                )}

                {activeView === 'motivation' && (
                  <MotivationModule
                    student={activeStudent}
                    onSaveProgress={handleSaveProgress}
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>المبرمج الماهر · بيئة تعلم البرمجة بالمايكروبت للصف الثالث المتوسط</p>
          <button
            type="button"
            onClick={() => setActiveView('research')}
            className="hover:text-slate-800"
          >
            لوحة الباحث
          </button>
        </div>
      </footer>
    </div>
  );
}
