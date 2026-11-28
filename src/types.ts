export type AppView = 'home' | 'curriculum' | 'lab' | 'enrichment' | 'motivation' | 'research';

export type LabTab = 'lesson' | 'practice' | 'makecode';

export type MicrobitIconId =
  | 'heart'
  | 'happy'
  | 'sad'
  | 'confused'
  | 'check'
  | 'cross'
  | 'snake'
  | 'duck'
  | 'square'
  | 'arrow_n'
  | 'arrow_s'
  | 'arrow_e'
  | 'arrow_w'
  | 'diamond';

export type BlockCategory = 'events' | 'basic' | 'variables' | 'logic' | 'loops' | 'game' | 'music';

export type BlockType =
  | 'on_start'
  | 'forever'
  | 'on_button_a'
  | 'on_button_b'
  | 'on_button_ab'
  | 'on_shake'
  | 'show_icon'
  | 'show_string'
  | 'show_value'
  | 'show_leds'
  | 'show_random'
  | 'clear_screen'
  | 'pause_ms'
  | 'set_var'
  | 'change_var'
  | 'create_sprite'
  | 'move_sprite'
  | 'if_condition'
  | 'repeat_times'
  | 'play_tone'
  | 'plot_led';

export type ValueSource =
  | 'counter'
  | 'counter_squared'
  | 'loop_index'
  | 'loop_index_squared'
  | 'temperature'
  | 'light'
  | 'compass'
  | 'literal';

export type CompareOperator = '>' | '<' | '==' | '>=' | '<=' | '!=';

export interface MicrobitBlock {
  id: string;
  type: BlockType;
  params?: {
    icon?: MicrobitIconId;
    text?: string;
    valueSource?: ValueSource;
    number?: number;
    min?: number;
    max?: number;
    operator?: CompareOperator;
    toneHz?: number;
    toneLabel?: string;
    x?: number;
    y?: number;
    ms?: number;
    ledMatrix?: boolean[][];
    useVarAsCount?: boolean;
  };
  children?: MicrobitBlock[];
  elseChildren?: MicrobitBlock[];
}

export interface MicrobitSensors {
  temperature: number;
  lightLevel: number;
  compassHeading: number;
}

export interface MicrobitHardwareState {
  leds: boolean[][];
  displayLabel: string;
  scrollText: string | null;
  lastNumber: number | null;
  numberSequence: number[];
  counter: number;
  loopIndex: number;
  sprite: { x: number; y: number } | null;
  lastToneHz: number | null;
  lastToneAt: number;
  eventLog: string[];
}

export interface SimulationTestResult {
  onStartState: MicrobitHardwareState;
  afterButtonAState: MicrobitHardwareState;
  afterButtonBState: MicrobitHardwareState;
  afterButtonABState: MicrobitHardwareState;
  afterShakeState: MicrobitHardwareState;
  highTempState: MicrobitHardwareState;
  lowTempState: MicrobitHardwareState;
  subZeroTempState: MicrobitHardwareState;
  lowLightState: MicrobitHardwareState;
  compassNorthState: MicrobitHardwareState;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonExample {
  id: string;
  title: string;
  sourceRef: string;
  description: string;
  pythonCode: string;
  blocks: MicrobitBlock[];
}

export interface CurriculumUnit {
  id: string;
  orderNumber: string;
  lessonGroup: string;
  title: string;
  textbookRef: string;
  makkahContext: string;
  skillDomain:
    | 'مقدمة المايكروبت والأزرار'
    | 'الأحداث والمتغيرات'
    | 'الإحداثيات وأوامر اللعب'
    | 'حلقات التكرار'
    | 'اتخاذ القرارات والمستشعرات'
    | 'المشروع البرمجي المتكامل';
  durationMinutes: number;
  difficulty: 'تأسيسي' | 'متوسط' | 'تطبيقي متقدم';
  objectives: string[];
  conceptSummary: string;
  textbookExamples: LessonExample[];
  enrichmentExamples: LessonExample[];
  challengeDescription: string;
  starterBlocks: MicrobitBlock[];
  solutionHint: string;
  quickAgentPrompts: string[];
  keyCommands: { code: string; label: string }[];
  criteria: { id: string; label: string }[];
  quiz: QuizQuestion;
}

export type MotivationDimension = 'autonomy' | 'competence' | 'interest';

export interface MotivationItem {
  id: string;
  dimension: MotivationDimension;
  text: string;
}

export interface MotivationAssessment {
  phase: 'pre' | 'post';
  answers: Record<string, number>;
  submittedAt: string;
  averages: {
    autonomy: number;
    competence: number;
    interest: number;
    overall: number;
  };
}

export interface ReflectionEntry {
  id: string;
  unitId: string;
  unitTitle: string;
  goalText: string;
  reflectionText: string;
  confidenceRating: number;
  createdAt: string;
}

export interface AgentMessage {
  id: string;
  role: 'student' | 'agent';
  text: string;
  scaffoldingStage?: 'توجيه استكشافي' | 'تلميح برمجي' | 'تعزيز الدافعية' | 'مراجعة الكود';
  suggestedHint?: string;
  reflectionPrompt?: string;
  timestamp: string;
}

export interface StudentProgressRecord {
  studentId: string;
  studentName: string;
  schoolName: string;
  gradeSection: string;
  completedUnits: string[];
  unitScores: Record<string, number>;
  quizCompleted: Record<string, boolean>;
  agentInteractionsCount: number;
  codeRunsCount: number;
  preMotivation: MotivationAssessment | null;
  postMotivation: MotivationAssessment | null;
  reflections: ReflectionEntry[];
  lastUpdated: string;
}
