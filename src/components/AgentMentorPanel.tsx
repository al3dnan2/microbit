import React, { useState } from 'react';
import { Send, Compass, Lightbulb, HeartHandshake, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { AgentMessage, CurriculumUnit, MicrobitSensors } from '../types';

interface AgentMentorPanelProps {
  unit: CurriculumUnit;
  pythonCode: string;
  passedCriteria: number;
  totalCriteria: number;
  sensors: MicrobitSensors;
  studentName: string;
  motivationOverall?: number | null;
  onAgentInteractionRecorded: (newCount: number) => void;
}

export const AgentMentorPanel: React.FC<AgentMentorPanelProps> = ({
  unit,
  pythonCode,
  passedCriteria,
  totalCriteria,
  sensors,
  studentName,
  motivationOverall,
  onAgentInteractionRecorded,
}) => {
  const [messages, setMessages] = useState<AgentMessage[]>([
    {
      id: 'welcome-msg',
      role: 'agent',
      scaffoldingStage: 'توجيه استكشافي',
      text: `أهلاً يا ${studentName}. أنا الوكيل الذكي المرافق لك في «${unit.title}». جرّب بناء اللبنات في مساحة العمل، ويمكنك في أي وقت أن تسألني أو تطلب مراجعة كودك.`,
      reflectionPrompt: 'ما الخطوة الأولى التي ستبدأ بتجربتها الآن على محاكي المايكروبت؟',
      timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const sendToAgent = async (
    text: string,
    mode: 'chat' | 'review' | 'motivate' = 'chat'
  ) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const studentMsg: AgentMessage = {
      id: `s-${Date.now()}`,
      role: 'student',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
    };

    const nextHistory = [...messages, studentMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/agent/guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          mode,
          unitTitle: unit.title,
          challengeDescription: unit.challengeDescription,
          pythonCode,
          passedCriteria,
          totalCriteria,
          sensors,
          studentName,
          motivationOverall,
          history: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'تعذر الاتصال بالوكيل الذكي');
      }

      const agentMsg: AgentMessage = {
        id: `a-${Date.now()}`,
        role: 'agent',
        text: data.reply,
        scaffoldingStage: data.scaffoldingStage,
        suggestedHint: data.suggestedHint,
        reflectionPrompt: data.reflectionPrompt,
        timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, agentMsg]);
      if (typeof data.agentInteractionsCount === 'number') {
        onAgentInteractionRecorded(data.agentInteractionsCount);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'حدث خطأ أثناء التواصل مع الوكيل الذكي');
    } finally {
      setLoading(false);
    }
  };

  const progressPct = totalCriteria > 0 ? Math.round((passedCriteria / totalCriteria) * 100) : 0;

  return (
    <aside
      aria-label="المساحة المخصصة للوكيل الذكي المرشد"
      className="rounded-xl border border-emerald-200 bg-white overflow-hidden flex flex-col shadow-sm"
    >
      {/* Dedicated Agent Header */}
      <div className="border-b border-emerald-100 bg-gradient-to-l from-emerald-50/90 via-white to-sky-50/70 p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-11 w-11 rounded-xl overflow-hidden border border-emerald-200 bg-white shrink-0">
              <img
                src="/src/assets/images/agent_mentor_emblem_1794657293813.jpg"
                alt="الوكيل الذكي المرشد"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-slate-900 truncate">
                  الوكيل الذكي المرشد
                </h2>
              </div>
              <p className="text-xs text-slate-600 truncate">
                مساعدك الشخصي لتنمية البرمجة والدافعية الذاتية
              </p>
            </div>
          </div>
          <span className="font-mono text-xs font-bold tabular-nums text-emerald-800 shrink-0">
            {passedCriteria}/{totalCriteria}
          </span>
        </div>

        {/* Live Progress Encouragement Strip */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-slate-600">
            <span>
              {passedCriteria === totalCriteria
                ? 'أحسنت! أتممت جميع معايير الدرس بنجاح.'
                : passedCriteria > 0
                  ? 'تقدم رائع — واصل خطوة بخطوة!'
                  : 'جاهز لمرافقتك في خطوتك الأولى'}
            </span>
            <span className="font-mono font-semibold tabular-nums text-emerald-800">{progressPct}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-700 transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* 3 Primary Pedagogical Action Buttons */}
      <div className="grid grid-cols-3 gap-2 border-b border-slate-100 bg-white p-3">
        <button
          type="button"
          disabled={loading}
          onClick={() =>
            sendToAgent('من فضلك راجع الكود الحالي وأخبرني ما الذي يعمل وما الخطوة التالية.', 'review')
          }
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-emerald-50 hover:border-emerald-300 disabled:opacity-50 whitespace-nowrap"
        >
          <Compass className="h-3.5 w-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
          <span>راجع كودي</span>
        </button>

        <button
          type="button"
          disabled={loading}
          onClick={() => sendToAgent('أحتاج تلميحاً متدرجاً يساعدني على التفكير في الحل.', 'chat')}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-sky-50 hover:border-sky-300 disabled:opacity-50 whitespace-nowrap"
        >
          <Lightbulb className="h-3.5 w-3.5 text-sky-700 shrink-0" aria-hidden="true" />
          <span>تلميح ذكي</span>
        </button>

        <button
          type="button"
          disabled={loading}
          onClick={() =>
            sendToAgent('أواجه صعوبة في هذه الخطوة، كيف أنظم أفكاري لأنجز التحدي بنفسي؟', 'motivate')
          }
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-amber-50 hover:border-amber-300 disabled:opacity-50 whitespace-nowrap"
        >
          <HeartHandshake className="h-3.5 w-3.5 text-amber-700 shrink-0" aria-hidden="true" />
          <span>حفّزني</span>
        </button>
      </div>

      {/* Spacious Conversation Feed */}
      <div className="flex-1 min-h-[320px] max-h-[420px] overflow-y-auto p-4 space-y-3 bg-[#F8FAFC]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`rounded-xl p-3.5 text-xs leading-relaxed ${
              msg.role === 'student'
                ? 'mr-6 border border-emerald-200 bg-emerald-50 text-slate-900'
                : 'ml-2 border border-slate-200 bg-white text-slate-800'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1.5 text-[11px] text-slate-500">
              <span className="font-semibold text-slate-700">
                {msg.role === 'student' ? studentName : 'الوكيل الذكي'}
                {msg.scaffoldingStage ? ` · ${msg.scaffoldingStage}` : ''}
              </span>
              <span className="tabular-nums">{msg.timestamp}</span>
            </div>

            <p className="text-slate-800 leading-relaxed">{msg.text}</p>

            {msg.suggestedHint && (
              <div className="mt-2.5 rounded-lg border border-sky-200 bg-sky-50/70 p-2.5 text-[11px] text-sky-950">
                <span className="font-bold">خطوة عملية مقترحة: </span>
                <span>{msg.suggestedHint}</span>
              </div>
            )}

            {msg.reflectionPrompt && (
              <p className="mt-2 text-[11px] font-medium text-emerald-800">
                تأمل ذاتي: {msg.reflectionPrompt}
              </p>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-600">
            <Loader2 className="h-4 w-4 animate-spin text-emerald-700" aria-hidden="true" />
            <span>الوكيل الذكي يحلل كود المايكروبت ويصوغ التوجيه المناسب...</span>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900"
          >
            <AlertCircle className="h-4 w-4 text-rose-700 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* Lesson-Specific Quick Starter Questions */}
      {unit.quickAgentPrompts.length > 0 && (
        <div className="border-t border-slate-100 bg-white px-3 pt-2.5 pb-1 flex flex-wrap gap-1.5">
          {unit.quickAgentPrompts.map((qPrompt, idx) => (
            <button
              key={idx}
              type="button"
              disabled={loading}
              onClick={() => sendToAgent(qPrompt, 'chat')}
              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] text-slate-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-900 disabled:opacity-50"
            >
              {qPrompt}
            </button>
          ))}
        </div>
      )}

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendToAgent(input, 'chat');
        }}
        className="flex items-center gap-2 bg-white p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="اكتب سؤالك للوكيل الذكي هنا..."
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:border-emerald-700 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="إرسال للوكيل الذكي"
          className="inline-flex items-center justify-center rounded-lg bg-emerald-700 p-2.5 text-white transition-colors hover:bg-emerald-800 disabled:opacity-50 shrink-0"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </aside>
  );
};
