import { CurriculumUnit, MicrobitBlock, MotivationItem } from '../types';
import {
  LETTER_A_MATRIX,
  LETTER_B_MATRIX,
  patternToGrid,
  ICON_PATTERNS,
  runFullProgramVerification,
} from '../utils/microbitEngine';

const STAR_MATRIX = patternToGrid([
  [0, 0, 1, 0, 0],
  [1, 1, 1, 1, 1],
  [0, 1, 1, 1, 0],
  [0, 1, 0, 1, 0],
  [1, 0, 0, 0, 1],
]);

export const CURRICULUM_UNITS: CurriculumUnit[] = [
  {
    id: 'unit-1',
    orderNumber: '01',
    lessonGroup: 'الدرس الأول · الحصة الأولى',
    title: 'الدرس الأول (الحصة 1): مقدمة إلى المايكروبت والشاشة والأزرار',
    textbookRef: 'الدرس الأول · الحصة الأولى · ص 401 – 413',
    makkahContext: 'مكونات المايكروبت، شاشة 25 مصباح LED، والأزرار A و B',
    skillDomain: 'مقدمة المايكروبت والأزرار',
    durationMinutes: 25,
    difficulty: 'تأسيسي',
    objectives: [
      'التعرف على مكونات المايكروبت الأمامية والخلفية وشاشة 25 مصباح LED (ص 402)',
      'عرض النصوص والرموز التعبيرية عند بدء التشغيل basic.show_string / show_icon (ص 410)',
      'برمجة الزرين A و B لرسم الحروف باستخدام # و . داخل basic.show_leds (ص 412–413)',
    ],
    conceptSummary:
      'المايكروبت متحكم دقيق يحتوي على شاشة من 25 مصباح LED (5 صفوف × 5 أعمدة) وزرين قابلين للبرمجة (A و B). في لغة بايثون داخل MakeCode نستخدم الرمز (#) للمصباح المضيء والنقطة (.) للمطفأ.',
    textbookExamples: [
      {
        id: 'u1-tb1',
        title: 'مثال الكتاب 1: عرض نص ورمز القلب عند البدء',
        sourceRef: 'كتاب الطالب · ص 410',
        description:
          'يعرض المايكروبت الجملة الترحيبية "Hello KSA" ثم يظهر رمز القلب على مصفوفة 5×5 فور تشغيل اللوح.',
        pythonCode: `basic.show_string("Hello KSA")
basic.show_icon(IconNames.HEART)`,
        blocks: [
          {
            id: 'tb1-s',
            type: 'on_start',
            children: [
              { id: 'tb1-1', type: 'show_string', params: { text: 'Hello KSA' } },
              { id: 'tb1-2', type: 'show_icon', params: { icon: 'heart' } },
            ],
          },
        ],
      },
      {
        id: 'u1-tb2',
        title: 'مثال الكتاب 2: إظهار حرفي A و B بالضغط على الأزرار',
        sourceRef: 'كتاب الطالب · ص 412–413',
        description:
          'عند الضغط على الزر A يظهر حرف A باستخدام مصفوفة النقاط (# و .)، وعند الضغط على الزر B يظهر حرف B.',
        pythonCode: `def on_button_pressed_a():
    basic.show_leds("""
        . . # . .
        . # . # .
        # # # # #
        # . . . #
        # . . . #
        """)
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_button_pressed_b():
    basic.show_leds("""
        # # # . .
        # . . # .
        # # # . .
        # . . # .
        # # # . .
        """)
input.on_button_pressed(Button.B, on_button_pressed_b)`,
        blocks: [
          {
            id: 'tb2-a',
            type: 'on_button_a',
            children: [
              { id: 'tb2-a1', type: 'show_leds', params: { ledMatrix: LETTER_A_MATRIX.map((r) => [...r]) } },
            ],
          },
          {
            id: 'tb2-b',
            type: 'on_button_b',
            children: [
              { id: 'tb2-b1', type: 'show_leds', params: { ledMatrix: LETTER_B_MATRIX.map((r) => [...r]) } },
            ],
          },
        ],
      },
    ],
    enrichmentExamples: [
      {
        id: 'u1-en1',
        title: 'مثال إثرائي 1: شارة التعريف المدرسية التفاعلية',
        sourceRef: 'يحاكي مثال الكتاب ص 410–412',
        description:
          'يعرض المايكروبت اسم مدينتك "Makkah" ووجهاً مبتسماً عند البدء، وعند الضغط على زر A يعرض علامة الصح لتأكيد الحضور، وعند زر B يرسم نجمة مضيئة.',
        pythonCode: `basic.show_string("Makkah")
basic.show_icon(IconNames.HAPPY)

def on_button_pressed_a():
    basic.show_icon(IconNames.YES)
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_button_pressed_b():
    basic.show_leds("""
        . . # . .
        # # # # #
        . # # # .
        . # . # .
        # . . . #
        """)
input.on_button_pressed(Button.B, on_button_pressed_b)`,
        blocks: [
          {
            id: 'en1-s',
            type: 'on_start',
            children: [
              { id: 'en1-s1', type: 'show_string', params: { text: 'Makkah' } },
              { id: 'en1-s2', type: 'show_icon', params: { icon: 'happy' } },
            ],
          },
          {
            id: 'en1-a',
            type: 'on_button_a',
            children: [{ id: 'en1-a1', type: 'show_icon', params: { icon: 'check' } }],
          },
          {
            id: 'en1-b',
            type: 'on_button_b',
            children: [{ id: 'en1-b1', type: 'show_leds', params: { ledMatrix: STAR_MATRIX.map((r) => [...r]) } }],
          },
        ],
      },
      {
        id: 'u1-en2',
        title: 'مثال إثرائي 2: مؤشر الاتجاهات بالأزرار',
        sourceRef: 'يحاكي مثال الكتاب ص 413',
        description:
          'بدلاً من رسم الحروف، نبرمج زر A لعرض سهم يشير لليمين وزر B لعرض سهم يشير لليسار للاستخدام في المشاريع التوجيهية.',
        pythonCode: `def on_button_pressed_a():
    basic.show_arrow(ArrowNames.EAST)
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_button_pressed_b():
    basic.show_arrow(ArrowNames.WEST)
input.on_button_pressed(Button.B, on_button_pressed_b)`,
        blocks: [
          {
            id: 'en2-a',
            type: 'on_button_a',
            children: [{ id: 'en2-a1', type: 'show_icon', params: { icon: 'arrow_e' } }],
          },
          {
            id: 'en2-b',
            type: 'on_button_b',
            children: [{ id: 'en2-b1', type: 'show_icon', params: { icon: 'arrow_w' } }],
          },
        ],
      },
    ],
    challengeDescription:
      'أكمل تطبيق الحصة الأولى: عند البدء يظهر النص "Hello KSA" ورمز القلب، وعند زر A يظهر حرف A؛ أضف داخل «عند الضغط على زر B» لبنة «إظهار مصفوفة LED» لتشكيل حرف B واختبرها في المحاكي.',
    starterBlocks: [
      {
        id: 'u1-start',
        type: 'on_start',
        children: [
          { id: 'u1-s1', type: 'show_string', params: { text: 'Hello KSA' } },
          { id: 'u1-s2', type: 'show_icon', params: { icon: 'heart' } },
        ],
      },
      {
        id: 'u1-btna',
        type: 'on_button_a',
        children: [
          { id: 'u1-a1', type: 'show_leds', params: { ledMatrix: LETTER_A_MATRIX.map((r) => [...r]) } },
        ],
      },
      {
        id: 'u1-btnb',
        type: 'on_button_b',
        children: [],
      },
    ],
    solutionHint:
      'حدّد كتلة «عند الضغط على زر B»، ثم اختر «إظهار مصفوفة LED» من اللبنات الأساسية واضغط زر «حرف B».',
    quickAgentPrompts: [
      'اشرح لي مثال الكتاب في عرض حرف B بالرموز # و .',
      'ما الفرق بين كتلة عند البدء وزر A؟',
      'راجع حلي في الحصة الأولى',
    ],
    keyCommands: [
      { code: 'basic.show_string("Hello KSA")', label: 'عرض نص متحرك على الشاشة' },
      { code: 'basic.show_icon(IconNames.HEART)', label: 'عرض رمز جاهز على مصفوفة LED' },
      { code: 'basic.show_leds("""...""")', label: 'رسم شكل مخصص بالرموز # و .' },
      { code: 'input.on_button_pressed(Button.B, fn)', label: 'الاستجابة للضغط على الزر B' },
    ],
    criteria: [
      { id: 'u1-k1', label: 'عرض نص ترحيبي ورمز داخل كتلة "عند البدء"' },
      { id: 'u1-k2', label: 'برمجة الزر A لعرض مصفوفة LED (حرف A)' },
      { id: 'u1-k3', label: 'برمجة الزر B لعرض مصفوفة LED مضاءة (حرف B)' },
    ],
    quiz: {
      id: 'q-u1',
      prompt: 'في لغة بايثون للمايكروبت (ص 413)، ما الرمز الذي يمثل المصباح المضيء وما الرمز للمطفأ؟',
      options: [
        'الرمز (*) للمضيء و(-) للمطفأ',
        'الرمز (#) للمضيء والنقطة (.) للمطفأ',
        'الرقم (1) للمضيء و(0) للمطفأ',
        'الرمز (+) للمضيء و(x) للمطفأ',
      ],
      correctIndex: 1,
      explanation: 'يستخدم محرر بايثون في MakeCode رمز (#) للمصباح المضيء والنقطة (.) للمطفأ في شبكة 5×5.',
    },
  },
  {
    id: 'unit-2',
    orderNumber: '02',
    lessonGroup: 'الدرس الأول · الحصة الثانية',
    title: 'الدرس الأول (الحصة 2): الأحداث والأرقام العشوائية والمتغير العام N',
    textbookRef: 'الدرس الأول · الحصة الثانية · ص 414 – 424',
    makkahContext: 'حدث الاهتزاز Gesture.SHAKE، دالة randint، والمتغير العام N',
    skillDomain: 'الأحداث والمتغيرات',
    durationMinutes: 25,
    difficulty: 'تأسيسي',
    objectives: [
      'برمجة حدث الهز Gesture.SHAKE لتنفيذ الأوامر عند تحريك اللوح (ص 414)',
      'توليد الأرقام العشوائية باستخدام randint(1, 9) لمحاكاة النرد الرقمي (ص 414)',
      'إنشاء المتغير العام N وتعديل قيمته باستخدام global N والأزرار A و B (ص 418–423)',
    ],
    conceptSummary:
      'يسمح حدث الاهتزاز (on shake) بتشغيل أوامر عند هز اللوح، وتولد الدالة randint(1, 9) عدداً عشوائياً صحيحاً. كما نستخدم المتغير العام (global N) لحفظ قيمة تتغير مع الأزرار A (+1) و B (-1).',
    textbookExamples: [
      {
        id: 'u2-tb1',
        title: 'مثال الكتاب 1: توليد رقم عشوائي عند الهز (النرد)',
        sourceRef: 'كتاب الطالب · ص 414',
        description:
          'عند هز المايكروبت، يولد البرنامج رقماً عشوائياً بين 1 و 9 ويعرضه على الشاشة.',
        pythonCode: `def on_gesture_shake():
    basic.show_number(randint(1, 9))
input.on_gesture(Gesture.SHAKE, on_gesture_shake)`,
        blocks: [
          {
            id: 'u2-tb1-sh',
            type: 'on_shake',
            children: [{ id: 'u2-tb1-1', type: 'show_random', params: { min: 1, max: 9 } }],
          },
        ],
      },
      {
        id: 'u2-tb2',
        title: 'مثال الكتاب 2: المتغير العام N مع الزرين A و B',
        sourceRef: 'كتاب الطالب · ص 418–423',
        description:
          'نُنشئ المتغير N بقيمة ابتدائية 0، ونزيده بمقدار 1 عند الضغط على A، وننقصه بمقدار 1 عند الضغط على B.',
        pythonCode: `N = 0
basic.show_number(N)

def on_button_pressed_a():
    global N
    N += 1
    basic.show_number(N)
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_button_pressed_b():
    global N
    N -= 1
    basic.show_number(N)
input.on_button_pressed(Button.B, on_button_pressed_b)`,
        blocks: [
          {
            id: 'u2-tb2-s',
            type: 'on_start',
            children: [
              { id: 'u2-tb2-s1', type: 'set_var', params: { number: 0 } },
              { id: 'u2-tb2-s2', type: 'show_value', params: { valueSource: 'counter' } },
            ],
          },
          {
            id: 'u2-tb2-a',
            type: 'on_button_a',
            children: [
              { id: 'u2-tb2-a1', type: 'change_var', params: { number: 1 } },
              { id: 'u2-tb2-a2', type: 'show_value', params: { valueSource: 'counter' } },
            ],
          },
          {
            id: 'u2-tb2-b',
            type: 'on_button_b',
            children: [
              { id: 'u2-tb2-b1', type: 'change_var', params: { number: -1 } },
              { id: 'u2-tb2-b2', type: 'show_value', params: { valueSource: 'counter' } },
            ],
          },
        ],
      },
    ],
    enrichmentExamples: [
      {
        id: 'u2-en1',
        title: 'مثال إثرائي 1: عدّاد نقاط المسابقة الصفية والقرعة',
        sourceRef: 'يحاكي مثال الكتاب ص 414–423',
        description:
          'تبدأ المسابقة بـ N = 0، يزيد الزر A نقاط الفريق، وينقص B عند الخطأ، وعند هز اللوح يختار المايكروبت رقم السؤال عشوائياً من 1 إلى 6 مع نغمة!',
        pythonCode: `N = 0
def on_gesture_shake():
    music.play_tone(523, music.beat(BeatFraction.HALF))
    basic.show_number(randint(1, 6))
input.on_gesture(Gesture.SHAKE, on_gesture_shake)`,
        blocks: [
          {
            id: 'u2-en1-s',
            type: 'on_start',
            children: [
              { id: 'u2-en1-s1', type: 'set_var', params: { number: 0 } },
              { id: 'u2-en1-s2', type: 'show_value', params: { valueSource: 'counter' } },
            ],
          },
          {
            id: 'u2-en1-a',
            type: 'on_button_a',
            children: [
              { id: 'u2-en1-a1', type: 'change_var', params: { number: 1 } },
              { id: 'u2-en1-a2', type: 'show_value', params: { valueSource: 'counter' } },
            ],
          },
          {
            id: 'u2-en1-sh',
            type: 'on_shake',
            children: [
              { id: 'u2-en1-sh1', type: 'play_tone', params: { toneHz: 523 } },
              { id: 'u2-en1-sh2', type: 'show_random', params: { min: 1, max: 6 } },
            ],
          },
        ],
      },
      {
        id: 'u2-en2',
        title: 'مثال إثرائي 2: مسبحة إلكترونية بالمتغير N',
        sourceRef: 'يحاكي مثال الكتاب ص 421',
        description:
          'يزيد الزر A العداد N مع كل ضغطة، وعند الضغط على زر B يعيد ضبط العداد N إلى الصفر لتصفير المسبحة.',
        pythonCode: `N = 0
def on_button_pressed_a():
    global N
    N += 1
    basic.show_number(N)

def on_button_pressed_b():
    global N
    N = 0
    basic.show_number(N)`,
        blocks: [
          {
            id: 'u2-en2-s',
            type: 'on_start',
            children: [{ id: 'u2-en2-s1', type: 'set_var', params: { number: 0 } }],
          },
          {
            id: 'u2-en2-a',
            type: 'on_button_a',
            children: [
              { id: 'u2-en2-a1', type: 'change_var', params: { number: 1 } },
              { id: 'u2-en2-a2', type: 'show_value', params: { valueSource: 'counter' } },
            ],
          },
          {
            id: 'u2-en2-b',
            type: 'on_button_b',
            children: [
              { id: 'u2-en2-b1', type: 'set_var', params: { number: 0 } },
              { id: 'u2-en2-b2', type: 'show_value', params: { valueSource: 'counter' } },
            ],
          },
        ],
      },
    ],
    challengeDescription:
      'أكمل تطبيق الحصة الثانية: يبدأ المتغير N بقيمة 0 ويزيده زر A بمقدار +1. أضف داخل كتلة «عند الضغط على زر B» إنقاص N بمقدار (-1) مع عرضه، ثم أضف داخل «عند الهز» لبنة «إظهار رقم عشوائي» من 1 إلى 9.',
    starterBlocks: [
      {
        id: 'u2-start',
        type: 'on_start',
        children: [
          { id: 'u2-s1', type: 'set_var', params: { number: 0 } },
          { id: 'u2-s2', type: 'show_value', params: { valueSource: 'counter' } },
        ],
      },
      {
        id: 'u2-btna',
        type: 'on_button_a',
        children: [
          { id: 'u2-a1', type: 'change_var', params: { number: 1 } },
          { id: 'u2-a2', type: 'show_value', params: { valueSource: 'counter' } },
        ],
      },
      {
        id: 'u2-btnb',
        type: 'on_button_b',
        children: [],
      },
      {
        id: 'u2-shake',
        type: 'on_shake',
        children: [],
      },
    ],
    solutionHint:
      'حدّد كتلة زر B وأضف «تغيير المتغير N بمقدار» (-1) ثم «إظهار قيمة» (N). بعدها حدّد «عند الهز» وأضف «إظهار رقم عشوائي» من 1 إلى 9.',
    quickAgentPrompts: [
      'لماذا نكتب global N داخل الدالة في بايثون؟',
      'كيف تعمل دالة randint(1, 9) عند الهز؟',
      'راجع كود المتغير والهز',
    ],
    keyCommands: [
      { code: 'N = 0', label: 'تهيئة المتغير العام N عند البدء' },
      { code: 'global N; N += 1', label: 'السماح للدالة بتعديل قيمة N وزيادتها' },
      { code: 'input.on_gesture(Gesture.SHAKE, fn)', label: 'تنفيذ دالة عند هز اللوح' },
      { code: 'basic.show_number(randint(1, 9))', label: 'عرض رقم عشوائي بين 1 و 9' },
    ],
    criteria: [
      { id: 'u2-k1', label: 'زيادة المتغير N بمقدار 1 وعرضه عند الضغط على زر A' },
      { id: 'u2-k2', label: 'إنقاص المتغير N بمقدار 1 وعرضه عند الضغط على زر B' },
      { id: 'u2-k3', label: 'عرض رقم عشوائي randint(1, 9) عند هز المايكروبت' },
    ],
    quiz: {
      id: 'q-u2',
      prompt: 'في بايثون للمايكروبت (ص 419)، لماذا نكتب كلمة global N داخل دالة الزر؟',
      options: [
        'لمسح شاشة LED تلقائياً',
        'للسماح للدالة بتعديل قيمة المتغير العام N المعرّف خارجها',
        'لتكرار الدالة 10 مرات',
        'لتحويل المتغير إلى نص',
      ],
      correctIndex: 1,
      explanation: 'تتيح الكلمة المحجوزة global تعديل المتغير العام N داخل دوال الأحداث بدلاً من إنشاء متغير محلي جديد.',
    },
  },
  {
    id: 'unit-3',
    orderNumber: '03',
    lessonGroup: 'الدرس الثاني · الحصة الأولى',
    title: 'الدرس الثاني (الحصة 1): العمليات الحسابية والإحداثيات وأوامر اللعب',
    textbookRef: 'الدرس الثاني · الحصة الأولى · ص 425 – 431',
    makkahContext: 'أولوية العمليات الحسابية، شبكة الإحداثيات (0,0)–(4,4)، والكائن الرسومي',
    skillDomain: 'الإحداثيات وأوامر اللعب',
    durationMinutes: 25,
    difficulty: 'متوسط',
    objectives: [
      'تطبيق أولوية العمليات الحسابية في بايثون: الأقواس () ثم الأس ** ثم * / ثم + - (ص 425–426)',
      'تحديد مواقع المصابيح وفق نظام الإحداثيات من (0, 0) أعلى اليسار إلى (4, 4) (ص 427)',
      'إنشاء كائن رسومي game.create_sprite(4, 2) وتحريكه player.move(-1) (ص 428–431)',
    ],
    conceptSummary:
      'تبدأ إحداثيات شاشة المايكروبت من نقطة الأصل (0, 0) في الزاوية العلوية اليسرى. يزداد x لليمين (0 إلى 4) ويزداد y للأسفل (0 إلى 4). كما نستخدم أوامر الألعاب (game) لإنشاء كائن مضيء وتحريكه.',
    textbookExamples: [
      {
        id: 'u3-tb1',
        title: 'مثال الكتاب 1: إنشاء كائن وتحريكه لليسار',
        sourceRef: 'كتاب الطالب · ص 428–430',
        description:
          'ينشئ البرنامج كائناً ضوئياً عند الإحداثي (4, 2) في الطرف الأيمن، وعند الضغط على زر A يتحرك خطوة واحدة لليسار باستخدام move(-1).',
        pythonCode: `player = game.create_sprite(4, 2)

def on_button_pressed_a():
    player.move(-1)
input.on_button_pressed(Button.A, on_button_pressed_a)`,
        blocks: [
          {
            id: 'u3-tb1-s',
            type: 'on_start',
            children: [{ id: 'u3-tb1-s1', type: 'create_sprite', params: { x: 4, y: 2 } }],
          },
          {
            id: 'u3-tb1-a',
            type: 'on_button_a',
            children: [{ id: 'u3-tb1-a1', type: 'move_sprite', params: { number: -1 } }],
          },
        ],
      },
      {
        id: 'u3-tb2',
        title: 'مثال الكتاب 2: إضاءة نقاط محددة بالإحداثيات (x, y)',
        sourceRef: 'كتاب الطالب · ص 427',
        description:
          'تضيء الدالة led.plot(x, y) مصباحاً محدداً في الزاوية (0,0) والمركز (2,2) والزاوية السفلية (4,4).',
        pythonCode: `led.plot(0, 0)
led.plot(2, 2)
led.plot(4, 4)`,
        blocks: [
          {
            id: 'u3-tb2-s',
            type: 'on_start',
            children: [
              { id: 'u3-tb2-p1', type: 'plot_led', params: { x: 0, y: 0 } },
              { id: 'u3-tb2-p2', type: 'plot_led', params: { x: 2, y: 2 } },
              { id: 'u3-tb2-p3', type: 'plot_led', params: { x: 4, y: 4 } },
            ],
          },
        ],
      },
    ],
    enrichmentExamples: [
      {
        id: 'u3-en1',
        title: 'مثال إثرائي 1: مركبة فضائية تتحرك يميناً ويساراً',
        sourceRef: 'يحاكي مثال الكتاب ص 429',
        description:
          'تبدأ المركبة من المنتصف (2, 2)، يحركها الزر A لليسار (-1) والزر B لليمين (+1) مع مسح الشاشة وإعادة التمركز عند الهز.',
        pythonCode: `player = game.create_sprite(2, 2)
def on_button_pressed_a():
    player.move(-1)
def on_button_pressed_b():
    player.move(1)`,
        blocks: [
          {
            id: 'u3-en1-s',
            type: 'on_start',
            children: [{ id: 'u3-en1-s1', type: 'create_sprite', params: { x: 2, y: 2 } }],
          },
          {
            id: 'u3-en1-a',
            type: 'on_button_a',
            children: [{ id: 'u3-en1-a1', type: 'move_sprite', params: { number: -1 } }],
          },
          {
            id: 'u3-en1-b',
            type: 'on_button_b',
            children: [{ id: 'u3-en1-b1', type: 'move_sprite', params: { number: 1 } }],
          },
        ],
      },
      {
        id: 'u3-en2',
        title: 'مثال إثرائي 2: رسم القطر العكسي على شبكة 5×5',
        sourceRef: 'يحاكي مثال الكتاب ص 427',
        description:
          'تدريب عملي على الإحداثيات: يضيء القطر من أعلى اليمين (4,0) مروراً بالمركز (2,2) إلى أسفل اليسار (0,4).',
        pythonCode: `led.plot(4, 0)
led.plot(2, 2)
led.plot(0, 4)`,
        blocks: [
          {
            id: 'u3-en2-s',
            type: 'on_start',
            children: [
              { id: 'u3-en2-1', type: 'plot_led', params: { x: 4, y: 0 } },
              { id: 'u3-en2-2', type: 'plot_led', params: { x: 2, y: 2 } },
              { id: 'u3-en2-3', type: 'plot_led', params: { x: 0, y: 4 } },
            ],
          },
        ],
      },
    ],
    challengeDescription:
      'عند البدء ينشئ البرنامج كائناً عند الإحداثيات (4, 2) ويتحرك يساراً (-1) عند الضغط على زر A. أضف لكتلة «عند الضغط على زر B» لبنة «تحريك الكائن» بمقدار (+1) ليتحرك لليمين أيضاً!',
    starterBlocks: [
      {
        id: 'u3-start',
        type: 'on_start',
        children: [{ id: 'u3-s1', type: 'create_sprite', params: { x: 4, y: 2 } }],
      },
      {
        id: 'u3-btna',
        type: 'on_button_a',
        children: [{ id: 'u3-a1', type: 'move_sprite', params: { number: -1 } }],
      },
      {
        id: 'u3-btnb',
        type: 'on_button_b',
        children: [],
      },
    ],
    solutionHint:
      'حدد كتلة زر B، أضف لبنة «تحريك الكائن» واضبط قيمة الخطوة على (+1) ثم جرّب التشغيل والضغط على A و B.',
    quickAgentPrompts: [
      'أين تقع النقطة (4, 2) على شاشة المايكروبت؟',
      'احسب ناتج 2 + 3 * 4 حسب أولوية العمليات',
      'راجع حركة الكائن في برنامجي',
    ],
    keyCommands: [
      { code: 'led.plot(x, y)', label: 'إضاءة مصباح عند الإحداثي (x, y)' },
      { code: 'player = game.create_sprite(4, 2)', label: 'إنشاء كائن رسومي عند (4, 2)' },
      { code: 'player.move(-1)', label: 'تحريك الكائن خطوة لليسار' },
      { code: 'player.move(1)', label: 'تحريك الكائن خطوة لليمين' },
    ],
    criteria: [
      { id: 'u3-k1', label: 'إنشاء كائن رسومي عند الإحداثيات (4, 2) عند البدء' },
      { id: 'u3-k2', label: 'تحريك الكائن لليسار (-1) عند الضغط على زر A' },
      { id: 'u3-k3', label: 'إضافة حركة لليمين (+1) عند الضغط على زر B' },
    ],
    quiz: {
      id: 'q-u3',
      prompt: 'ما ناتج العملية الحسابية (2 + 3 * 4) في بايثون وفق أولوية العمليات (ص 426)؟',
      options: ['20', '14', '24', '9'],
      correctIndex: 1,
      explanation: 'الضرب (*) له أولوية أعلى من الجمع (+)؛ لذا يُحسب 3 * 4 = 12 ثم 2 + 12 = 14.',
    },
  },
  {
    id: 'unit-4',
    orderNumber: '04',
    lessonGroup: 'الدرس الثاني · الحصة الثانية',
    title: 'الدرس الثاني (الحصة 2): حلقات التكرار (for و while) والمسافة البادئة',
    textbookRef: 'الدرس الثاني · الحصة الثانية · ص 432 – 439',
    makkahContext: 'حلقة for in range، حلقة while، وعداد التكرار index',
    skillDomain: 'حلقات التكرار',
    durationMinutes: 25,
    difficulty: 'متوسط',
    objectives: [
      'استخدام حلقة التكرار المحدودة for index in range(5) لعرض سلسلة أعداد (ص 432–435)',
      'الالتزام بالمسافة البادئة (Indentation) لتحديد الأوامر التابعة للحلقة (ص 433)',
      'التمييز بين التكرار المحدد for والتكرار الشرطي while (ص 436–439)',
    ],
    conceptSummary:
      'نستخدم حلقة (for) عندما نعرف مسبقاً عدد مرات التكرار، ويبدأ عداد التكرار (index) من 0 إلى (العدد - 1). أما حلقة (while) فتستمر بالتنفيذ ما دام الشرط محققاً.',
    textbookExamples: [
      {
        id: 'u4-tb1',
        title: 'مثال الكتاب 1: عرض عداد التكرار بحلقة for',
        sourceRef: 'كتاب الطالب · ص 434',
        description:
          'تتكرر الحلقة 5 مرات، وفي كل دورة تعرض قيمة المتغير index من 0 حتى 4.',
        pythonCode: `def on_button_pressed_b():
    for index in range(5):
        basic.show_number(index)
input.on_button_pressed(Button.B, on_button_pressed_b)`,
        blocks: [
          {
            id: 'u4-tb1-b',
            type: 'on_button_b',
            children: [
              {
                id: 'u4-tb1-loop',
                type: 'repeat_times',
                params: { number: 5, useVarAsCount: false },
                children: [{ id: 'u4-tb1-val', type: 'show_value', params: { valueSource: 'loop_index' } }],
              },
            ],
          },
        ],
      },
      {
        id: 'u4-tb2',
        title: 'مثال الكتاب 2: تكرار تحريك الكائن بحلقة for',
        sourceRef: 'كتاب الطالب · ص 437–438',
        description:
          'ينشئ كائناً عند (0, 2) وعند الضغط على زر A تكرر الحلقة تحريكه 4 خطوات نحو اليمين.',
        pythonCode: `player = game.create_sprite(0, 2)

def on_button_pressed_a():
    for index in range(4):
        player.move(1)
input.on_button_pressed(Button.A, on_button_pressed_a)`,
        blocks: [
          {
            id: 'u4-tb2-s',
            type: 'on_start',
            children: [{ id: 'u4-tb2-s1', type: 'create_sprite', params: { x: 0, y: 2 } }],
          },
          {
            id: 'u4-tb2-a',
            type: 'on_button_a',
            children: [
              {
                id: 'u4-tb2-loop',
                type: 'repeat_times',
                params: { number: 4, useVarAsCount: false },
                children: [{ id: 'u4-tb2-mv', type: 'move_sprite', params: { number: 1 } }],
              },
            ],
          },
        ],
      },
    ],
    enrichmentExamples: [
      {
        id: 'u4-en1',
        title: 'مثال إثرائي 1: وميض التنبيه المتكرر 3 مرات',
        sourceRef: 'يحاكي مثال الكتاب ص 435',
        description:
          'عند الضغط على زر A تومض شاشة المايكروبت برمز المعين 3 مرات مع نغمة تنبيه عند كل تكرار.',
        pythonCode: `def on_button_pressed_a():
    for index in range(3):
        basic.show_icon(IconNames.DIAMOND)
        music.play_tone(523, music.beat(BeatFraction.QUARTER))
        basic.clear_screen()
    basic.show_icon(IconNames.DIAMOND)`,
        blocks: [
          {
            id: 'u4-en1-a',
            type: 'on_button_a',
            children: [
              {
                id: 'u4-en1-loop',
                type: 'repeat_times',
                params: { number: 3, useVarAsCount: false },
                children: [
                  { id: 'u4-en1-i', type: 'show_icon', params: { icon: 'diamond' } },
                  { id: 'u4-en1-t', type: 'play_tone', params: { toneHz: 523 } },
                  { id: 'u4-en1-c', type: 'clear_screen' },
                ],
              },
              { id: 'u4-en1-end', type: 'show_icon', params: { icon: 'diamond' } },
            ],
          },
        ],
      },
      {
        id: 'u4-en2',
        title: 'مثال إثرائي 2: توليد مربعات الأعداد الثابتة من 1 إلى 4',
        sourceRef: 'يمهّد لمشروع الوحدة ص 454',
        description:
          'حلقة for تكرر 4 مرات وتعرض مربع كل دورة (1، 4، 9، 16) كمقدمة مباشرة لمشروع الوحدة.',
        pythonCode: `def on_button_pressed_b():
    for index in range(4):
        basic.show_number((index + 1) ** 2)`,
        blocks: [
          {
            id: 'u4-en2-b',
            type: 'on_button_b',
            children: [
              {
                id: 'u4-en2-loop',
                type: 'repeat_times',
                params: { number: 4, useVarAsCount: false },
                children: [{ id: 'u4-en2-val', type: 'show_value', params: { valueSource: 'loop_index_squared' } }],
              },
            ],
          },
        ],
      },
    ],
    challengeDescription:
      'ينشئ البرنامج كائناً عند (4, 2) ويحركه (-1) عند زر A. أكمل كتلة «عند الضغط على زر B» بإضافة حلقة تكرار (for) بعدد 5 مرات تعرض في كل دورة قيمة «عداد التكرار (index)».',
    starterBlocks: [
      {
        id: 'u4-start',
        type: 'on_start',
        children: [{ id: 'u4-s1', type: 'create_sprite', params: { x: 4, y: 2 } }],
      },
      {
        id: 'u4-btna',
        type: 'on_button_a',
        children: [{ id: 'u4-a1', type: 'move_sprite', params: { number: -1 } }],
      },
      {
        id: 'u4-btnb',
        type: 'on_button_b',
        children: [],
      },
    ],
    solutionHint:
      'حدّد كتلة زر B، أضف لبنة «تكرار (for)» بعدد 5، ثم اضغط «أضف هنا» داخل الحلقة واختر «إظهار قيمة» بقيمة «عداد التكرار (index)».',
    quickAgentPrompts: [
      'لماذا يبدأ index من الصفر وليس من 1؟',
      'متى أستخدم حلقة for ومتى أستخدم while؟',
      'راجع حلقة التكرار في كودي',
    ],
    keyCommands: [
      { code: 'for index in range(5):', label: 'تكرار 5 مرات (index من 0 إلى 4)' },
      { code: 'basic.show_number(index)', label: 'عرض رقم الدورة الحالية' },
      { code: 'while condition:', label: 'تكرار مشروط باستمرار تحقق الشرط' },
    ],
    criteria: [
      { id: 'u4-k1', label: 'تهيئة الكائن عند (4, 2) عند بدء التشغيل' },
      { id: 'u4-k2', label: 'تحريك الكائن خطوة (-1) عند الضغط على زر A' },
      { id: 'u4-k3', label: 'إضافة حلقة تكرار (for) في زر B تعرض عداد التكرار index' },
    ],
    quiz: {
      id: 'q-u4',
      prompt: 'ما الأعداد التي تطبعها الحلقة for index in range(4): basic.show_number(index)؟',
      options: ['1, 2, 3, 4', '0, 1, 2, 3', '0, 1, 2, 3, 4', '4, 3, 2, 1'],
      correctIndex: 1,
      explanation: 'تبدأ الدالة range(4) دائماً من 0 وتتوقف قبل 4، فتكون القيم: 0، 1، 2، 3.',
    },
  },
  {
    id: 'unit-5',
    orderNumber: '05',
    lessonGroup: 'الدرس الثالث · الحصة الأولى',
    title: 'الدرس الثالث (الحصة 1): الجمل الشرطية (if / elif / else) ومستشعر الحرارة',
    textbookRef: 'الدرس الثالث · الحصة الأولى · ص 440 – 452',
    makkahContext: 'المعاملات الشرطية الستة، الجمل الشرطية المتعددة، ومستشعر الحرارة',
    skillDomain: 'اتخاذ القرارات والمستشعرات',
    durationMinutes: 30,
    difficulty: 'متوسط',
    objectives: [
      'استخدام المعاملات الشرطية الستة (==, >, <, >=, <=, !=) في بايثون (ص 440)',
      'بناء الجمل الشرطية المتعددة if / elif / else لاتخاذ القرارات (ص 441–444)',
      'توظيف مستشعر الحرارة input.temperature() لتصنيف حالة الطقس (ص 445–452)',
    ],
    conceptSummary:
      'تفحص الجمل الشرطية if / elif / else قراءات المستشعرات مثل الحرارة والإضاءة. يفحص البرنامج الشرط الأول، فإن لم يتحقق انتقل إلى elif، وإذا لم يتحقق أي شرط نفّذ فرع else.',
    textbookExamples: [
      {
        id: 'u5-tb1',
        title: 'مثال الكتاب 1: تصنيف الطقس بمستشعر درجة الحرارة',
        sourceRef: 'كتاب الطالب · ص 451–452',
        description:
          'يفحص البرنامج الحرارة باستمرار: إذا >= 30 يعرض "hot weather"، وإذا <= 20 يعرض "cold weather" مع نغمة، وإلا يعرض "good temperature".',
        pythonCode: `def on_forever():
    if input.temperature() >= 30:
        basic.show_string("hot weather")
    elif input.temperature() <= 20:
        basic.show_string("cold weather")
        music.play_tone(392, music.beat(BeatFraction.HALF))
    else:
        basic.show_string("good temperature")
basic.forever(on_forever)`,
        blocks: [
          {
            id: 'u5-tb1-f',
            type: 'forever',
            children: [
              {
                id: 'u5-tb1-if1',
                type: 'if_condition',
                params: { valueSource: 'temperature', operator: '>=', number: 30 },
                children: [{ id: 'u5-tb1-hot', type: 'show_string', params: { text: 'hot weather' } }],
                elseChildren: [
                  {
                    id: 'u5-tb1-if2',
                    type: 'if_condition',
                    params: { valueSource: 'temperature', operator: '<=', number: 20 },
                    children: [
                      { id: 'u5-tb1-cold', type: 'show_string', params: { text: 'cold weather' } },
                      { id: 'u5-tb1-tone', type: 'play_tone', params: { toneHz: 392 } },
                    ],
                    elseChildren: [
                      { id: 'u5-tb1-good', type: 'show_string', params: { text: 'good temperature' } },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'u5-tb2',
        title: 'مثال الكتاب 2: قرار ثنائي بسيط if / else',
        sourceRef: 'كتاب الطالب · ص 444',
        description:
          'مثال مبسط لجملة if / else: إذا كانت درجة الحرارة أكبر من 25 يعرض وجهاً متفاجئاً، وإلا يعرض وجهاً مبتسماً.',
        pythonCode: `def on_forever():
    if input.temperature() > 25:
        basic.show_icon(IconNames.SAD)
    else:
        basic.show_icon(IconNames.HAPPY)`,
        blocks: [
          {
            id: 'u5-tb2-f',
            type: 'forever',
            children: [
              {
                id: 'u5-tb2-if',
                type: 'if_condition',
                params: { valueSource: 'temperature', operator: '>', number: 25 },
                children: [{ id: 'u5-tb2-s', type: 'show_icon', params: { icon: 'sad' } }],
                elseChildren: [{ id: 'u5-tb2-h', type: 'show_icon', params: { icon: 'happy' } }],
              },
            ],
          },
        ],
      },
    ],
    enrichmentExamples: [
      {
        id: 'u5-en1',
        title: 'مثال إثرائي 1: الإضاءة التلقائية الموفرة للطاقة',
        sourceRef: 'يحاكي مثال الكتاب ص 448–452',
        description:
          'يستخدم مستشعر الإضاءة (lightLevel): إذا كانت الإضاءة أقل من 80 يضيء المايكروبت مربعاً مضيئاً بالكامل، وإلا يمسح الشاشة.',
        pythonCode: `def on_forever():
    if input.light_level() < 80:
        basic.show_icon(IconNames.SQUARE)
    else:
        basic.clear_screen()
basic.forever(on_forever)`,
        blocks: [
          {
            id: 'u5-en1-f',
            type: 'forever',
            children: [
              {
                id: 'u5-en1-if',
                type: 'if_condition',
                params: { valueSource: 'light', operator: '<', number: 80 },
                children: [{ id: 'u5-en1-sq', type: 'show_icon', params: { icon: 'square' } }],
                elseChildren: [{ id: 'u5-en1-cl', type: 'clear_screen' }],
              },
            ],
          },
        ],
      },
      {
        id: 'u5-en2',
        title: 'مثال إثرائي 2: منبّه التجمد تحت الصفر',
        sourceRef: 'يحاكي مثال الكتاب ص 450',
        description:
          'يتحقق من قراءة الحرارة: إذا كانت <= 0°C يصدر نغمة تحذير ويعرض "Freeze!"، وإلا يعرض علامة الصح.',
        pythonCode: `def on_forever():
    if input.temperature() <= 0:
        basic.show_string("Freeze!")
        music.play_tone(659, music.beat(BeatFraction.HALF))
    else:
        basic.show_icon(IconNames.YES)`,
        blocks: [
          {
            id: 'u5-en2-f',
            type: 'forever',
            children: [
              {
                id: 'u5-en2-if',
                type: 'if_condition',
                params: { valueSource: 'temperature', operator: '<=', number: 0 },
                children: [
                  { id: 'u5-en2-txt', type: 'show_string', params: { text: 'Freeze!' } },
                  { id: 'u5-en2-tn', type: 'play_tone', params: { toneHz: 659 } },
                ],
                elseChildren: [{ id: 'u5-en2-ok', type: 'show_icon', params: { icon: 'check' } }],
              },
            ],
          },
        ],
      },
    ],
    challengeDescription:
      'تطبيقاً لتدريب الطقس (ص 452): يفحص البرنامج الحرارة >= 30 ويعرض "hot weather". أكمل فرع الشرط الثاني (<= 20) بإضافة نص "cold weather" ونغمة تنبيه، ثم حرّك منزلق الحرارة في المحاكي لاختبار الحالات الثلاث!',
    starterBlocks: [
      {
        id: 'u5-forever',
        type: 'forever',
        children: [
          {
            id: 'u5-if1',
            type: 'if_condition',
            params: { valueSource: 'temperature', operator: '>=', number: 30 },
            children: [{ id: 'u5-hot', type: 'show_string', params: { text: 'hot weather' } }],
            elseChildren: [
              {
                id: 'u5-if2',
                type: 'if_condition',
                params: { valueSource: 'temperature', operator: '<=', number: 20 },
                children: [],
                elseChildren: [
                  { id: 'u5-good', type: 'show_string', params: { text: 'good temperature' } },
                ],
              },
            ],
          },
        ],
      },
    ],
    solutionHint:
      'اضغط «أضف هنا» داخل فرع الشرط الثاني (الحرارة <= 20)، ثم أضف لبنة «إظهار نص» واكتب "cold weather" وأضف معها «تشغيل نغمة تنبيه».',
    quickAgentPrompts: [
      'اشرح عمل if و elif و else في مثال الطقس',
      'ما المعاملات الشرطية الستة في بايثون؟',
      'كيف أختبر الجمل الشرطية في المحاكي؟',
    ],
    keyCommands: [
      { code: 'input.temperature()', label: 'قراءة مستشعر درجة الحرارة (°C)' },
      { code: 'if temp >= 30:', label: 'اختبار الشرط الأول' },
      { code: 'elif temp <= 20:', label: 'اختبار شرط إضافي عند خطأ الأول' },
      { code: 'else:', label: 'التنفيذ الافتراضي إذا لم يتحقق أي شرط' },
    ],
    criteria: [
      { id: 'u5-k1', label: 'فحص الحرارة الحارة (>= 30) وعرض نص الحالة' },
      { id: 'u5-k2', label: 'إكمال فرع البرودة (<= 20) بعرض "cold weather" ونغمة تنبيه' },
      { id: 'u5-k3', label: 'عرض حالة الجو المعتدل "good temperature" في فرع else' },
    ],
    quiz: {
      id: 'q-u5',
      prompt: 'إذا كانت قراءة مستشعر الحرارة تساوي 18°C، فأي فرع سينفذه برنامج تصنيف الطقس (ص 452)؟',
      options: [
        'فرع if (>= 30) ويعرض hot weather',
        'فرع elif (<= 20) ويعرض cold weather',
        'فرع else ويعرض good temperature',
        'لا يتنفذ أي فرع',
      ],
      correctIndex: 1,
      explanation: 'بما أن 18 ليست >= 30، يفحص الشرط التالي elif (18 <= 20) وهو صواب فينفذ cold weather.',
    },
  },
  {
    id: 'unit-6',
    orderNumber: '06',
    lessonGroup: 'الدرس الثالث · الحصة الثانية',
    title: 'الدرس الثالث (الحصة 2): المستشعرات ومشروع الوحدة (مربعات الأعداد N²)',
    textbookRef: 'الدرس الثالث · الحصة الثانية · ص 452 – 454',
    makkahContext: 'دمج البوصلة والمستشعرات ومشروع الوحدة لحساب متسلسلة المربعات N²',
    skillDomain: 'المشروع البرمجي المتكامل',
    durationMinutes: 35,
    difficulty: 'تطبيقي متقدم',
    objectives: [
      'توظيف مستشعر البوصلة input.compass_heading() لتحديد الاتجاهات (ص 453)',
      'دمج المتغير العام N مع الأزرار A (+1) و B (-1) والحدث المتزامن Button.AB (ص 454)',
      'استخدام حلقة for index in range(N) لإنتاج متسلسلة مربعات الأعداد 1، 4، 9، ... (ص 454)',
    ],
    conceptSummary:
      'في ختام الوحدة (ص 453–454)، نوظف المستشعرات والقرارات، ثم ننفذ مشروع الوحدة المتكامل: نتحكم بقيمة N عبر زرّي A و B، وعند الضغط على A+B يعرض اللوح مربع كل عدد من 1 إلى N.',
    textbookExamples: [
      {
        id: 'u6-tb1',
        title: 'مشروع الوحدة في الكتاب: متسلسلة مربعات الأعداد N²',
        sourceRef: 'كتاب الطالب · ص 454',
        description:
          'تبدأ N = 3، يزيد الزر A القيمة وينقصها الزر B، وعند الضغط على A+B تعرض الحلقة مربعات الأعداد: 1، 4، 9.',
        pythonCode: `N = 3
basic.show_number(N)

def on_button_pressed_a():
    global N
    N += 1
    basic.show_number(N)

def on_button_pressed_b():
    global N
    N -= 1
    basic.show_number(N)

def on_button_pressed_ab():
    for index in range(N):
        basic.show_number((index + 1) ** 2)
input.on_button_pressed(Button.AB, on_button_pressed_ab)`,
        blocks: [
          {
            id: 'u6-tb1-s',
            type: 'on_start',
            children: [
              { id: 'u6-tb1-s1', type: 'set_var', params: { number: 3 } },
              { id: 'u6-tb1-s2', type: 'show_value', params: { valueSource: 'counter' } },
            ],
          },
          {
            id: 'u6-tb1-a',
            type: 'on_button_a',
            children: [
              { id: 'u6-tb1-a1', type: 'change_var', params: { number: 1 } },
              { id: 'u6-tb1-a2', type: 'show_value', params: { valueSource: 'counter' } },
            ],
          },
          {
            id: 'u6-tb1-b',
            type: 'on_button_b',
            children: [
              { id: 'u6-tb1-b1', type: 'change_var', params: { number: -1 } },
              { id: 'u6-tb1-b2', type: 'show_value', params: { valueSource: 'counter' } },
            ],
          },
          {
            id: 'u6-tb1-ab',
            type: 'on_button_ab',
            children: [
              {
                id: 'u6-tb1-loop',
                type: 'repeat_times',
                params: { number: 3, useVarAsCount: true },
                children: [{ id: 'u6-tb1-sq', type: 'show_value', params: { valueSource: 'loop_index_squared' } }],
              },
            ],
          },
        ],
      },
      {
        id: 'u6-tb2',
        title: 'مثال الكتاب 2: مستشعر البوصلة الرقمية للاتجاه شمالاً',
        sourceRef: 'كتاب الطالب · ص 453',
        description:
          'يفحص قراءة البوصلة باستمرار: إذا كانت الزاوية أصغر من 45° يعرض سهم الشمال، وإلا يعرض سهماً للشرق.',
        pythonCode: `def on_forever():
    if input.compass_heading() < 45:
        basic.show_arrow(ArrowNames.NORTH)
    else:
        basic.show_arrow(ArrowNames.EAST)`,
        blocks: [
          {
            id: 'u6-tb2-f',
            type: 'forever',
            children: [
              {
                id: 'u6-tb2-if',
                type: 'if_condition',
                params: { valueSource: 'compass', operator: '<', number: 45 },
                children: [{ id: 'u6-tb2-n', type: 'show_icon', params: { icon: 'arrow_n' } }],
                elseChildren: [{ id: 'u6-tb2-e', type: 'show_icon', params: { icon: 'arrow_e' } }],
              },
            ],
          },
        ],
      },
    ],
    enrichmentExamples: [
      {
        id: 'u6-en1',
        title: 'مثال إثرائي 1: حاسبة المربعات التفاعلية مع تنبيه الختام',
        sourceRef: 'يحاكي مشروع الوحدة ص 454',
        description:
          'عند الانتهاء من حساب مربعات الأعداد في A+B، يصدر المايكروبت نغمة تأكيد ويعرض علامة الصح لإعلام الطالب بنجاح العملية.',
        pythonCode: `def on_button_pressed_ab():
    for index in range(N):
        basic.show_number((index + 1) ** 2)
    music.play_tone(523, music.beat(BeatFraction.HALF))
    basic.show_icon(IconNames.YES)`,
        blocks: [
          {
            id: 'u6-en1-s',
            type: 'on_start',
            children: [
              { id: 'u6-en1-s1', type: 'set_var', params: { number: 3 } },
              { id: 'u6-en1-s2', type: 'show_value', params: { valueSource: 'counter' } },
            ],
          },
          {
            id: 'u6-en1-a',
            type: 'on_button_a',
            children: [
              { id: 'u6-en1-a1', type: 'change_var', params: { number: 1 } },
              { id: 'u6-en1-a2', type: 'show_value', params: { valueSource: 'counter' } },
            ],
          },
          {
            id: 'u6-en1-b',
            type: 'on_button_b',
            children: [
              { id: 'u6-en1-b1', type: 'change_var', params: { number: -1 } },
              { id: 'u6-en1-b2', type: 'show_value', params: { valueSource: 'counter' } },
            ],
          },
          {
            id: 'u6-en1-ab',
            type: 'on_button_ab',
            children: [
              {
                id: 'u6-en1-loop',
                type: 'repeat_times',
                params: { number: 3, useVarAsCount: true },
                children: [{ id: 'u6-en1-sq', type: 'show_value', params: { valueSource: 'loop_index_squared' } }],
              },
              { id: 'u6-en1-tn', type: 'play_tone', params: { toneHz: 523 } },
              { id: 'u6-en1-ok', type: 'show_icon', params: { icon: 'check' } },
            ],
          },
        ],
      },
      {
        id: 'u6-en2',
        title: 'مثال إثرائي 2: عرض مربع N مباشرة عبر زر A+B',
        sourceRef: 'يحاكي مثال الكتاب ص 454',
        description:
          'يتيح ضبط أي رقم N عبر زر A و B، ثم عرض مربع هذا الرقم وحده (N²) فوراً عند الضغط على A+B.',
        pythonCode: `def on_button_pressed_ab():
    basic.show_number(N ** 2)`,
        blocks: [
          {
            id: 'u6-en2-s',
            type: 'on_start',
            children: [
              { id: 'u6-en2-s1', type: 'set_var', params: { number: 4 } },
              { id: 'u6-en2-s2', type: 'show_value', params: { valueSource: 'counter' } },
            ],
          },
          {
            id: 'u6-en2-a',
            type: 'on_button_a',
            children: [
              { id: 'u6-en2-a1', type: 'change_var', params: { number: 1 } },
              { id: 'u6-en2-a2', type: 'show_value', params: { valueSource: 'counter' } },
            ],
          },
          {
            id: 'u6-en2-b',
            type: 'on_button_b',
            children: [
              { id: 'u6-en2-b1', type: 'change_var', params: { number: -1 } },
              { id: 'u6-en2-b2', type: 'show_value', params: { valueSource: 'counter' } },
            ],
          },
          {
            id: 'u6-en2-ab',
            type: 'on_button_ab',
            children: [{ id: 'u6-en2-sq', type: 'show_value', params: { valueSource: 'counter_squared' } }],
          },
        ],
      },
    ],
    challengeDescription:
      'أكمل مشروع الوحدة (ص 454): يضبط الزران A و B قيمة المتغير N. برمج حدث «عند الضغط على A+B» بإضافة لبنة «تكرار (for)» تعتمد على قيمة المتغير (N)، وضع داخلها «إظهار قيمة» واختر «مربع رقم الدورة (index+1)²».',
    starterBlocks: [
      {
        id: 'u6-start',
        type: 'on_start',
        children: [
          { id: 'u6-s1', type: 'set_var', params: { number: 3 } },
          { id: 'u6-s2', type: 'show_value', params: { valueSource: 'counter' } },
        ],
      },
      {
        id: 'u6-btna',
        type: 'on_button_a',
        children: [
          { id: 'u6-a1', type: 'change_var', params: { number: 1 } },
          { id: 'u6-a2', type: 'show_value', params: { valueSource: 'counter' } },
        ],
      },
      {
        id: 'u6-btnb',
        type: 'on_button_b',
        children: [
          { id: 'u6-b1', type: 'change_var', params: { number: -1 } },
          { id: 'u6-b2', type: 'show_value', params: { valueSource: 'counter' } },
        ],
      },
      {
        id: 'u6-btnab',
        type: 'on_button_ab',
        children: [],
      },
    ],
    solutionHint:
      'حدّد كتلة «عند الضغط على زر A+B»، أضف «تكرار (for)» واختر «بقيمة المتغير (N)»، ثم أضف داخلها «إظهار قيمة» واختر «مربع رقم الدورة (index+1)²».',
    quickAgentPrompts: [
      'كيف تحسب الحلقة (index + 1) ** 2 في مشروع الوحدة؟',
      'كيف أربط تكرار for بقيمة المتغير N؟',
      'راجع كود مشروع الوحدة قبل التسليم',
    ],
    keyCommands: [
      { code: 'N = 3; N += 1; N -= 1', label: 'التحكم في قيمة N بالأزرار A و B' },
      { code: 'input.on_button_pressed(Button.AB, fn)', label: 'التنفيذ عند الضغط على A+B معاً' },
      { code: 'for index in range(N):', label: 'تكرار بعدد قيمة المتغير N' },
      { code: 'basic.show_number((index + 1) ** 2)', label: 'حساب وعرض مربع كل عدد' },
    ],
    criteria: [
      { id: 'u6-k1', label: 'تغيير قيمة N بالزيادة عبر A والنقصان عبر B' },
      { id: 'u6-k2', label: 'استخدام حلقة تكرار بعدد قيمة N داخل حدث A+B' },
      { id: 'u6-k3', label: 'إنتاج وعرض متسلسلة المربعات (1، 4، 9، ...) عند الضغط على A+B' },
    ],
    quiz: {
      id: 'q-u6',
      prompt: 'في مشروع الوحدة (ص 454)، إذا كانت N = 4 وضغطت A+B، فما سلسلة الأعداد المعروضة؟',
      options: ['1 ، 2 ، 3 ، 4', '1 ، 4 ، 9 ، 16', '2 ، 4 ، 6 ، 8', '4 ، 8 ، 12 ، 16'],
      correctIndex: 1,
      explanation: 'تحسب الحلقة مربع كل عدد من 1 إلى N: 1²=1، 2²=4، 3²=9، 4²=16.',
    },
  },
];

function flattenBlocks(blocks: MicrobitBlock[]): MicrobitBlock[] {
  const result: MicrobitBlock[] = [];
  for (const b of blocks) {
    result.push(b);
    if (b.children) result.push(...flattenBlocks(b.children));
    if (b.elseChildren) result.push(...flattenBlocks(b.elseChildren));
  }
  return result;
}

export function evaluateUnitCriteria(
  unitId: string,
  blocks: MicrobitBlock[]
): { passedIds: string[]; score: number; allPassed: boolean } {
  const sim = runFullProgramVerification(blocks);
  const allFlat = flattenBlocks(blocks);
  const passedIds: string[] = [];

  if (unitId === 'unit-1') {
    const startChildren = blocks.find((b) => b.type === 'on_start')?.children ?? [];
    const hasStringAndIcon =
      startChildren.some((b) => b.type === 'show_string' && (b.params?.text ?? '').trim().length > 0) &&
      startChildren.some((b) => b.type === 'show_icon' || b.type === 'show_leds');
    const btnAHasLeds = (blocks.find((b) => b.type === 'on_button_a')?.children ?? []).some(
      (b) => b.type === 'show_leds' && b.params?.ledMatrix?.some((row) => row.some(Boolean))
    );
    const btnBHasLeds = (blocks.find((b) => b.type === 'on_button_b')?.children ?? []).some(
      (b) => b.type === 'show_leds' && b.params?.ledMatrix?.some((row) => row.some(Boolean))
    );
    const btnBLitInSim = btnBHasLeds && sim.afterButtonBState.leds.some((row) => row.some(Boolean));

    if (hasStringAndIcon && sim.onStartState.eventLog.some((e) => e.includes('عرض نص'))) {
      passedIds.push('u1-k1');
    }
    if (btnAHasLeds) passedIds.push('u1-k2');
    if (btnBLitInSim) passedIds.push('u1-k3');
  } else if (unitId === 'unit-2') {
    const varUp = sim.afterButtonAState.counter > sim.onStartState.counter;
    const varDown = sim.afterButtonBState.counter < sim.afterButtonAState.counter;
    const shakeOk =
      blocks.some(
        (b) => b.type === 'on_shake' && (b.children ?? []).some((c) => c.type === 'show_random')
      ) && sim.afterShakeState.eventLog.some((e) => e.includes('عشوائي'));

    if (varUp) passedIds.push('u2-k1');
    if (varDown) passedIds.push('u2-k2');
    if (shakeOk) passedIds.push('u2-k3');
  } else if (unitId === 'unit-3') {
    const hasSpriteAt42 =
      sim.onStartState.sprite !== null &&
      sim.onStartState.sprite.x === 4 &&
      sim.onStartState.sprite.y === 2;
    const movedLeftOnA =
      sim.afterButtonAState.sprite !== null && sim.afterButtonAState.sprite.x < 4;
    const movedRightOnB =
      sim.afterButtonBState.sprite !== null &&
      sim.afterButtonAState.sprite !== null &&
      sim.afterButtonBState.sprite.x > sim.afterButtonAState.sprite.x;

    if (hasSpriteAt42) passedIds.push('u3-k1');
    if (movedLeftOnA) passedIds.push('u3-k2');
    if (movedRightOnB) passedIds.push('u3-k3');
  } else if (unitId === 'unit-4') {
    const hasSpriteAt42 =
      sim.onStartState.sprite !== null &&
      sim.onStartState.sprite.x === 4 &&
      sim.onStartState.sprite.y === 2;
    const movedLeftOnA =
      sim.afterButtonAState.sprite !== null && sim.afterButtonAState.sprite.x < 4;
    const btnB = blocks.find((b) => b.type === 'on_button_b');
    const btnBFlat = btnB ? flattenBlocks([btnB]) : [];
    const hasLoopB = btnBFlat.some((b) => b.type === 'repeat_times');
    const newNumsInB =
      sim.afterButtonBState.numberSequence.length - sim.afterButtonAState.numberSequence.length;

    if (hasSpriteAt42) passedIds.push('u4-k1');
    if (movedLeftOnA) passedIds.push('u4-k2');
    if (hasLoopB && newNumsInB >= 4) passedIds.push('u4-k3');
  } else if (unitId === 'unit-5') {
    const hasTempIf = allFlat.some(
      (b) => b.type === 'if_condition' && b.params?.valueSource === 'temperature'
    );
    const hotOk =
      hasTempIf &&
      Boolean(sim.highTempState.scrollText) &&
      sim.highTempState.scrollText !== sim.onStartState.scrollText;
    const coldOk =
      Boolean(sim.lowTempState.scrollText) &&
      sim.lowTempState.scrollText !== sim.onStartState.scrollText &&
      sim.lowTempState.lastToneHz !== null;
    const mildOk =
      Boolean(sim.onStartState.scrollText) &&
      sim.onStartState.scrollText !== sim.highTempState.scrollText &&
      sim.onStartState.scrollText !== sim.lowTempState.scrollText;

    if (hotOk) passedIds.push('u5-k1');
    if (coldOk) passedIds.push('u5-k2');
    if (mildOk) passedIds.push('u5-k3');
  } else if (unitId === 'unit-6') {
    const varControlOk =
      sim.afterButtonAState.counter > sim.onStartState.counter &&
      sim.afterButtonBState.counter === sim.afterButtonAState.counter - 1;
    const abRoot = blocks.find((b) => b.type === 'on_button_ab');
    const abFlat = abRoot ? flattenBlocks([abRoot]) : [];
    const hasVarLoop = abFlat.some(
      (b) => b.type === 'repeat_times' && Boolean(b.params?.useVarAsCount)
    );
    const addedInAB = sim.afterButtonABState.numberSequence.slice(
      sim.afterButtonAState.numberSequence.length
    );
    const hasSquaresSequence =
      addedInAB.length >= 2 &&
      addedInAB[0] === 1 &&
      addedInAB[1] === 4 &&
      (addedInAB.length < 3 || addedInAB[2] === 9);

    if (varControlOk) passedIds.push('u6-k1');
    if (hasVarLoop) passedIds.push('u6-k2');
    if (hasSquaresSequence) passedIds.push('u6-k3');
  }

  const unit = CURRICULUM_UNITS.find((u) => u.id === unitId);
  const total = unit?.criteria.length ?? 3;
  const score = Math.round((passedIds.length / total) * 100);
  return {
    passedIds,
    score,
    allPassed: passedIds.length === total,
  };
}

export const MOTIVATION_ITEMS: MotivationItem[] = [
  { id: 'm1', dimension: 'autonomy', text: 'أستطيع اختيار طريقة حل المشكلة البرمجية بالمايكروبت بنفسي قبل طلب المساعدة.' },
  { id: 'm2', dimension: 'autonomy', text: 'أضع لنفسي أهدافاً واضحة عند البدء في كل نشاط برمجي في مادة المهارات الرقمية.' },
  { id: 'm3', dimension: 'autonomy', text: 'أستمتع بتجربة أفكار وتعديلات جديدة على اللبنات البرمجية بمبادرة ذاتية.' },
  { id: 'm4', dimension: 'autonomy', text: 'أشعر أنني صاحب القرار في تطوير مشاريعي بالمايكروبت داخل بيئة التعلم الرقمية.' },
  { id: 'm5', dimension: 'competence', text: 'أثق بقدرتي على اكتشاف الأخطاء المنطقية في برنامج المايكروبت وإصلاحها.' },
  { id: 'm6', dimension: 'competence', text: 'أستطيع فهم كيفية عمل الجمل الشرطية والمستشعرات وتطبيقها في مشاريع واقعية.' },
  { id: 'm7', dimension: 'competence', text: 'عندما أواجه تحدياً برمجياً صعباً، أستمر في المحاولة حتى ينجح الاختبار.' },
  { id: 'm8', dimension: 'competence', text: 'أشعر بتحسن ملموس في مهاراتي البرمجية من درس إلى آخر.' },
  { id: 'm9', dimension: 'interest', text: 'أشعر بالحماس والفضول لاستكشاف ما ستعرضه مصفوفة LED عند تشغيل برنامجي.' },
  { id: 'm10', dimension: 'interest', text: 'تساعدني المشاريع التطبيقية بالمايكروبت على تقدير أهمية البرمجة في حياتنا.' },
  { id: 'm11', dimension: 'interest', text: 'أرغب في تصميم مشاريع إضافية بالمايكروبت حتى بعد انتهاء وقت الحصة الدراسية.' },
  { id: 'm12', dimension: 'interest', text: 'الحوار مع الوكيل الذكي يحفزني على التفكير بدلاً من الاكتفاء بنقل الحل الجاهز.' },
];
