import React, { useState } from 'react';
import { Download, UserPlus, CheckCircle2 } from 'lucide-react';
import { CURRICULUM_UNITS } from '../data/curriculum';
import { StudentProgressRecord } from '../types';

interface ResearchDashboardProps {
  activeStudent: StudentProgressRecord;
  allStudents: StudentProgressRecord[];
  onSwitchStudent: (studentId: string) => Promise<void>;
  onCreateStudent: (payload: {
    studentName: string;
    schoolName: string;
    gradeSection: string;
  }) => Promise<void>;
}

export const ResearchDashboard: React.FC<ResearchDashboardProps> = ({
  activeStudent,
  allStudents,
  onSwitchStudent,
  onCreateStudent,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newSchool, setNewSchool] = useState('متوسطة مكة المكرمة النموذجية');
  const [newSection, setNewSection] = useState('الثالث المتوسط - أ');
  const [creating, setCreating] = useState(false);

  const totalStudents = allStudents.length;

  const avgSkillAcrossCohort = (() => {
    if (totalStudents === 0) return 0;
    const perStudent = allStudents.map((s) => {
      const vals = Object.values(s.unitScores);
      return vals.length > 0
        ? vals.reduce((a, b) => a + b, 0) / CURRICULUM_UNITS.length
        : 0;
    });
    return Math.round(perStudent.reduce((a, b) => a + b, 0) / totalStudents);
  })();

  const preCohort = allStudents
    .map((s) => s.preMotivation?.averages.overall)
    .filter((v): v is number => typeof v === 'number');
  const postCohort = allStudents
    .map((s) => s.postMotivation?.averages.overall)
    .filter((v): v is number => typeof v === 'number');

  const avgPre =
    preCohort.length > 0
      ? (preCohort.reduce((a, b) => a + b, 0) / preCohort.length).toFixed(2)
      : '—';
  const avgPost =
    postCohort.length > 0
      ? (postCohort.reduce((a, b) => a + b, 0) / postCohort.length).toFixed(2)
      : '—';

  const totalAgentInteractions = allStudents.reduce(
    (sum, s) => sum + s.agentInteractionsCount,
    0
  );

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setCreating(true);
    try {
      await onCreateStudent({
        studentName: newName.trim(),
        schoolName: newSchool.trim(),
        gradeSection: newSection.trim(),
      });
      setNewName('');
      setShowAddForm(false);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 space-y-8">
      {/* Header & Export Action */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-slate-500">
            تحليلات الأثر البحثي · المهارات الرقمية · مكة المكرمة
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            لوحة المعلم والباحث لقياس المهارات والدافعية
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            رصد فوري لبيانات الطلاب المشاركين في البيئة الرقمية، مع إمكانية إضافة طلاب جدد وتصدير ملف البيانات بصيغة CSV لتحليلها إحصائياً في SPSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
          >
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            <span>إضافة طالب جديد</span>
          </button>

          <a
            href="/api/research/export.csv"
            download="makkah-microbit-research-data.csv"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>تصدير بيانات البحث (CSV)</span>
          </a>
        </div>
      </div>

      {/* Add Student Inline Form */}
      {showAddForm && (
        <form
          onSubmit={handleCreate}
          className="rounded-xl border border-slate-200 bg-white p-5 grid grid-cols-1 sm:grid-cols-4 gap-4"
        >
          <div>
            <label htmlFor="new-st-name" className="block text-xs font-medium text-slate-700 mb-1">
              اسم الطالب
            </label>
            <input
              id="new-st-name"
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="مثال: فيصل القرشي"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900"
              required
            />
          </div>
          <div>
            <label htmlFor="new-st-school" className="block text-xs font-medium text-slate-700 mb-1">
              المدرسة بمكة المكرمة
            </label>
            <input
              id="new-st-school"
              type="text"
              value={newSchool}
              onChange={(e) => setNewSchool(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900"
              required
            />
          </div>
          <div>
            <label htmlFor="new-st-sec" className="block text-xs font-medium text-slate-700 mb-1">
              الصف والشعبة
            </label>
            <input
              id="new-st-sec"
              type="text"
              value={newSection}
              onChange={(e) => setNewSection(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900"
              required
            />
          </div>
          <div className="flex items-end gap-2">
            <button
              type="submit"
              disabled={creating}
              className="flex-1 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
            >
              {creating ? 'جارٍ الإضافة...' : 'تسجيل وتفعيل'}
            </button>
          </div>
        </form>
      )}

      {/* Cohort KPIs */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">عدد الطلاب المسجلين</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {totalStudents}
          </p>
          <p className="mt-1 text-xs text-slate-500">سجلات حقيقية محفوظة</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">متوسط إتقان برمجة المايكروبت</p>
          <p className="mt-2 font-display text-2xl font-bold text-emerald-700 tabular-nums">
            {avgSkillAcrossCohort}%
          </p>
          <p className="mt-1 text-xs text-slate-500">عبر الدروس الستة</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">متوسط الدافعية (قبلي / بعدي)</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {avgPre} / {avgPost}
          </p>
          <p className="mt-1 text-xs text-slate-500">من مقياس خماسي (5.00)</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">إجمالي تفاعلات الوكيل الذكي</p>
          <p className="mt-2 font-display text-2xl font-bold text-sky-700 tabular-nums">
            {totalAgentInteractions}
          </p>
          <p className="mt-1 text-xs text-slate-500">جلسات توجيه ومراجعة كود</p>
        </div>
      </section>

      {/* Competency Breakdown for Active Student */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              ملف الكفايات البرمجية للطالب النشط: {activeStudent.studentName}
            </h2>
            <p className="text-xs text-slate-500">
              توزيع درجات الإتقان في الحصص الست للمايكروبت
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CURRICULUM_UNITS.map((unit) => {
            const score = activeStudent.unitScores[unit.id] ?? 0;
            const quizOk = Boolean(activeStudent.quizCompleted[unit.id]);
            return (
              <div key={unit.id} className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                <p className="text-xs font-bold text-slate-800">{unit.skillDomain}</p>
                <p className="font-display text-xl font-bold text-emerald-700 tabular-nums">
                  {score}%
                </p>
                <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-700"
                    style={{ width: `${score}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-600">
                  التقويم التكويني: {quizOk ? 'مجتاز' : 'غير مكتمل'}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* All Recorded Students Table */}
      <section className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="font-display text-lg font-bold text-slate-900">
            سجل المشاركين في التجربة الميدانية
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold">الطالب</th>
                <th className="px-4 py-3 font-semibold">المدرسة والشعبة</th>
                <th className="px-4 py-3 font-semibold">الدروس المنجزة</th>
                <th className="px-4 py-3 font-semibold">متوسط المهارة</th>
                <th className="px-4 py-3 font-semibold">الوكيل الذكي</th>
                <th className="px-4 py-3 font-semibold">الدافعية (قبل ← بعد)</th>
                <th className="px-4 py-3 font-semibold">تبديل الحساب</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {allStudents.map((st) => {
                const isCurrent = st.studentId === activeStudent.studentId;
                const vals = Object.values(st.unitScores);
                const avg =
                  vals.length > 0
                    ? Math.round(vals.reduce((a, b) => a + b, 0) / CURRICULUM_UNITS.length)
                    : 0;
                const pre = st.preMotivation?.averages.overall;
                const post = st.postMotivation?.averages.overall;

                return (
                  <tr key={st.studentId} className={isCurrent ? 'bg-emerald-50/40' : 'bg-white'}>
                    <td className="px-4 py-3 font-semibold text-slate-900">{st.studentName}</td>
                    <td className="px-4 py-3 text-slate-600">
                      {st.schoolName} · {st.gradeSection}
                    </td>
                    <td className="px-4 py-3 tabular-nums text-slate-800">
                      {st.completedUnits.length} / {CURRICULUM_UNITS.length}
                    </td>
                    <td className="px-4 py-3 tabular-nums font-semibold text-emerald-800">
                      {avg}%
                    </td>
                    <td className="px-4 py-3 tabular-nums text-slate-700">
                      {st.agentInteractionsCount}
                    </td>
                    <td className="px-4 py-3 tabular-nums text-slate-700">
                      {pre ?? '—'} ← {post ?? '—'}
                    </td>
                    <td className="px-4 py-3">
                      {isCurrent ? (
                        <span className="inline-flex items-center gap-1 text-emerald-800 font-semibold">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          نشط حالياً
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSwitchStudent(st.studentId)}
                          className="rounded border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          تفعيل الطالب
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
