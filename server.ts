import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import type { StudentProgressRecord } from './src/types';

dotenv.config();

const PORT = 3000;
const DATA_DIR = path.resolve(process.cwd(), '.data');
const STORE_PATH = path.join(DATA_DIR, 'research-store.json');

interface ResearchStore {
  activeStudentId: string;
  students: Record<string, StudentProgressRecord>;
}

function createDefaultStudent(
  studentId = 'student-makkah-01',
  studentName = 'عبدالرحمن الحربي',
  schoolName = 'متوسطة مكة المكرمة النموذجية',
  gradeSection = 'الثالث المتوسط - أ'
): StudentProgressRecord {
  return {
    studentId,
    studentName,
    schoolName,
    gradeSection,
    completedUnits: [],
    unitScores: {},
    quizCompleted: {},
    agentInteractionsCount: 0,
    codeRunsCount: 0,
    preMotivation: null,
    postMotivation: null,
    reflections: [],
    lastUpdated: new Date().toISOString(),
  };
}

function loadStore(): ResearchStore {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw) as ResearchStore;
      if (parsed && parsed.students && parsed.activeStudentId) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Failed to read research store, initializing fresh store:', err);
  }
  const initialStudent = createDefaultStudent();
  return {
    activeStudentId: initialStudent.studentId,
    students: {
      [initialStudent.studentId]: initialStudent,
    },
  };
}

function saveStore(store: ResearchStore): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to save research store:', err);
  }
}

let store = loadStore();

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Get active student progress and all recorded students for researcher view
  app.get('/api/progress', (_req, res) => {
    const active = store.students[store.activeStudentId] ?? createDefaultStudent();
    res.json({
      activeStudent: active,
      allStudents: Object.values(store.students),
    });
  });

  // Update active student record
  app.post('/api/progress', (req, res) => {
    const incoming = req.body as Partial<StudentProgressRecord>;
    const current = store.students[store.activeStudentId] ?? createDefaultStudent();
    const updated: StudentProgressRecord = {
      ...current,
      ...incoming,
      studentId: current.studentId,
      lastUpdated: new Date().toISOString(),
    };
    store.students[current.studentId] = updated;
    saveStore(store);
    res.json({
      activeStudent: updated,
      allStudents: Object.values(store.students),
    });
  });

  // Create or switch student profile (supports multi-student classroom/research testing)
  app.post('/api/progress/student', (req, res) => {
    const { studentId, studentName, schoolName, gradeSection } = req.body as {
      studentId?: string;
      studentName?: string;
      schoolName?: string;
      gradeSection?: string;
    };

    if (studentId && store.students[studentId]) {
      store.activeStudentId = studentId;
      saveStore(store);
      return res.json({
        activeStudent: store.students[studentId],
        allStudents: Object.values(store.students),
      });
    }

    const newId = `student-${Date.now()}`;
    const created = createDefaultStudent(
      newId,
      studentName?.trim() || 'طالب جديد',
      schoolName?.trim() || 'مدرسة بمكة المكرمة',
      gradeSection?.trim() || 'الثالث المتوسط'
    );
    store.students[newId] = created;
    store.activeStudentId = newId;
    saveStore(store);
    return res.json({
      activeStudent: created,
      allStudents: Object.values(store.students),
    });
  });

  // Export real student dataset as CSV (UTF-8 BOM for Arabic Excel/SPSS compatibility)
  app.get('/api/research/export.csv', (_req, res) => {
    const headers = [
      'StudentID',
      'StudentName',
      'SchoolName',
      'GradeSection',
      'CompletedUnitsCount',
      'AvgCodingScore',
      'QuizzesPassedCount',
      'CodeRunsCount',
      'AgentInteractionsCount',
      'PreMotivationOverall',
      'PostMotivationOverall',
      'MotivationGain',
      'ReflectionsCount',
      'LastUpdated',
    ];

    const rows = Object.values(store.students).map((s) => {
      const scores = Object.values(s.unitScores);
      const avgScore = scores.length > 0 ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : '0.0';
      const quizzesCount = Object.values(s.quizCompleted).filter(Boolean).length;
      const pre = s.preMotivation?.averages.overall ?? '';
      const post = s.postMotivation?.averages.overall ?? '';
      const gain =
        s.preMotivation && s.postMotivation
          ? (s.postMotivation.averages.overall - s.preMotivation.averages.overall).toFixed(2)
          : '';

      return [
        s.studentId,
        `"${s.studentName.replace(/"/g, '""')}"`,
        `"${s.schoolName.replace(/"/g, '""')}"`,
        `"${s.gradeSection.replace(/"/g, '""')}"`,
        s.completedUnits.length,
        avgScore,
        quizzesCount,
        s.codeRunsCount,
        s.agentInteractionsCount,
        pre,
        post,
        gain,
        s.reflections.length,
        s.lastUpdated,
      ].join(',');
    });

    const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="makkah-microbit-research-data.csv"');
    res.send(csvContent);
  });

  // Intelligent Pedagogical Agent powered by Gemini (@google/genai)
  app.post('/api/agent/guide', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: 'مفتاح Gemini API غير متاح حالياً في إعدادات الخادم. يرجى التأكد من تفعيل GEMINI_API_KEY في لوحة Secrets.',
      });
    }

    const {
      message,
      mode = 'chat',
      unitTitle,
      challengeDescription,
      pythonCode,
      passedCriteria,
      totalCriteria,
      sensors,
      studentName,
      motivationOverall,
      history = [],
    } = req.body as {
      message: string;
      mode?: 'chat' | 'review' | 'motivate';
      unitTitle: string;
      challengeDescription: string;
      pythonCode: string;
      passedCriteria: number;
      totalCriteria: number;
      sensors: { temperature: number; lightLevel: number; compassHeading: number };
      studentName: string;
      motivationOverall?: number | null;
      history?: Array<{ role: 'student' | 'agent'; text: string }>;
    };

    const systemInstruction = `أنت "الوكيل الذكي المرشد" في منصة المبرمج الماهر لتعليم البرمجة بالمايكروبت (BBC micro:bit) لطلاب الصف الثالث المتوسط في مدينة مكة المكرمة ضمن مادة المهارات الرقمية.

مهمتك التربوية المزدوجة:
1. تنمية مهارات البرمجة بالمايكروبت باستخدام السقالات التعليمية (Scaffolding): لا تعطِ الحل البرمجي الكامل مباشرة إلا إذا كان الطالب قد أنجز المعايير أو طلب التحقق من خطأ محدد، بل وجّهه بتلميحات متدرجة وأسئلة استكشافية تساعده على التفكير المنطقي.
2. تنمية الدافعية الذاتية وفق نظرية تقرير المصير (Self-Determination Theory):
   - الاستقلالية (Autonomy): شجع الطالب على تجربة خياراته الخاصة.
   - الكفاءة (Competence): ركز على جهده وتقدمه الملموس وذكّره بما أنجزه بالفعل.
   - الانتماء والارتباط بالواقع (Relatedness): اربط الأمثلة أحياناً بسياق مكة المكرمة وخدمة المجتمع المدرسي.

الأسلوب:
- لغة عربية فصحى ميسّرة ومناسبة لعمر طالب الصف الثالث المتوسط (14-15 سنة)، موجزة وواضحة (لا تتجاوز 4-5 جمل في الرد الرئيسي).
- اقرأ كود بايثون الحالي للطالب وحالة المستشعرات بدقة، واشرح له بناءً على ما كتبه فعلاً.`;

    const recentHistoryText = history
      .slice(-4)
      .map((h) => `${h.role === 'student' ? 'الطالب' : 'الوكيل الذكي'}: ${h.text}`)
      .join('\n');

    const prompt = `بيانات الجلسة الحالية:
- اسم الطالب: ${studentName}
- الدرس الحالي: ${unitTitle}
- المطلوب في التحدي: ${challengeDescription}
- المعايير المتحققة حالياً: ${passedCriteria} من ${totalCriteria}
- قراءات المحاكي الحالية: الحرارة ${sensors.temperature}°C، الإضاءة ${sensors.lightLevel}، البوصلة ${sensors.compassHeading}°
- متوسط مقياس الدافعية الذاتية للطالب: ${motivationOverall ? `${motivationOverall}/5` : 'لم يُستكمل القياس بعد'}
- نوع الطلب: ${mode === 'review' ? 'مراجعة وتقييم الكود الحالي' : mode === 'motivate' ? 'تعزيز الدافعية والتغلب على الصعوبة' : 'سؤال أو استفسار من الطالب'}

الكود الحالي للطالب (MakeCode Python):
\`\`\`python
${pythonCode}
\`\`\`

${recentHistoryText ? `آخر رسائل المحادثة:\n${recentHistoryText}\n` : ''}
رسالة الطالب الآن: "${message}"`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description: 'الرد التربوي الرئيسي باللغة العربية الواضحة للطالب.',
              },
              scaffoldingStage: {
                type: Type.STRING,
                description: 'واحد فقط من: توجيه استكشافي | تلميح برمجي | تعزيز الدافعية | مراجعة الكود',
              },
              suggestedHint: {
                type: Type.STRING,
                description: 'خطوة عملية قصيرة ومحددة يمكن للطالب تجربتها الآن في اللبنات.',
              },
              reflectionPrompt: {
                type: Type.STRING,
                description: 'سؤال تأملي قصير يحفز التفكير الذاتي لدى الطالب.',
              },
            },
            required: ['reply', 'scaffoldingStage', 'suggestedHint', 'reflectionPrompt'],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      const parsed = JSON.parse(rawText) as {
        reply: string;
        scaffoldingStage: string;
        suggestedHint: string;
        reflectionPrompt: string;
      };

      // Record interaction count on server store
      const current = store.students[store.activeStudentId];
      if (current) {
        current.agentInteractionsCount += 1;
        current.lastUpdated = new Date().toISOString();
        saveStore(store);
      }

      return res.json({
        ...parsed,
        agentInteractionsCount: current?.agentInteractionsCount ?? 1,
      });
    } catch (err) {
      console.error('Gemini API error:', err);
      const messageText = err instanceof Error ? err.message : 'حدث خطأ أثناء الاتصال بالوكيل الذكي';
      return res.status(502).json({
        error: `تعذّر الحصول على استجابة من الوكيل الذكي: ${messageText}`,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Makkah Micro:bit AI Learning Platform listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
