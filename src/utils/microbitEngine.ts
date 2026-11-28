import {
  CompareOperator,
  MicrobitBlock,
  MicrobitHardwareState,
  MicrobitIconId,
  MicrobitSensors,
  SimulationTestResult,
  ValueSource,
} from '../types';

export const ICON_PATTERNS: Record<MicrobitIconId, number[][]> = {
  heart: [
    [0, 1, 0, 1, 0],
    [1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1],
    [0, 1, 1, 1, 0],
    [0, 0, 1, 0, 0],
  ],
  happy: [
    [0, 0, 0, 0, 0],
    [0, 1, 0, 1, 0],
    [0, 0, 0, 0, 0],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  sad: [
    [0, 0, 0, 0, 0],
    [0, 1, 0, 1, 0],
    [0, 0, 0, 0, 0],
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
  ],
  confused: [
    [0, 0, 0, 0, 0],
    [0, 1, 0, 1, 0],
    [0, 0, 0, 0, 0],
    [0, 1, 0, 1, 0],
    [1, 0, 1, 0, 1],
  ],
  check: [
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 1],
    [0, 0, 0, 1, 0],
    [1, 0, 1, 0, 0],
    [0, 1, 0, 0, 0],
  ],
  cross: [
    [1, 0, 0, 0, 1],
    [0, 1, 0, 1, 0],
    [0, 0, 1, 0, 0],
    [0, 1, 0, 1, 0],
    [1, 0, 0, 0, 1],
  ],
  snake: [
    [1, 1, 0, 0, 0],
    [1, 1, 0, 1, 1],
    [0, 1, 0, 1, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 0, 0],
  ],
  duck: [
    [0, 1, 1, 0, 0],
    [1, 1, 1, 0, 0],
    [0, 1, 1, 1, 1],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 0, 0],
  ],
  square: [
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 1],
  ],
  arrow_n: [
    [0, 0, 1, 0, 0],
    [0, 1, 1, 1, 0],
    [1, 0, 1, 0, 1],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
  ],
  arrow_s: [
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [1, 0, 1, 0, 1],
    [0, 1, 1, 1, 0],
    [0, 0, 1, 0, 0],
  ],
  arrow_e: [
    [0, 0, 1, 0, 0],
    [0, 0, 0, 1, 0],
    [1, 1, 1, 1, 1],
    [0, 0, 0, 1, 0],
    [0, 0, 1, 0, 0],
  ],
  arrow_w: [
    [0, 0, 1, 0, 0],
    [0, 1, 0, 0, 0],
    [1, 1, 1, 1, 1],
    [0, 1, 0, 0, 0],
    [0, 0, 1, 0, 0],
  ],
  diamond: [
    [0, 0, 1, 0, 0],
    [0, 1, 0, 1, 0],
    [1, 0, 0, 0, 1],
    [0, 1, 0, 1, 0],
    [0, 0, 1, 0, 0],
  ],
};

export const ICON_LABELS_AR: Record<MicrobitIconId, string> = {
  heart: 'قلب (HEART)',
  happy: 'وجه مبتسم (HAPPY)',
  sad: 'وجه حزين (SAD)',
  confused: 'مرتبك (CONFUSED)',
  check: 'علامة صح (YES)',
  cross: 'علامة خطأ (NO)',
  snake: 'ثعبان (SNAKE)',
  duck: 'بطة (DUCK)',
  square: 'مربع (SQUARE)',
  arrow_n: 'سهم للأعلى (الشمال)',
  arrow_s: 'سهم للأسفل (الجنوب)',
  arrow_e: 'سهم لليمين (الشرق)',
  arrow_w: 'سهم لليسار (الغرب)',
  diamond: 'معين (DIAMOND)',
};

export const LETTER_A_MATRIX: boolean[][] = [
  [false, false, true, false, false],
  [false, true, false, true, false],
  [true, true, true, true, true],
  [true, false, false, false, true],
  [true, false, false, false, true],
];

export const LETTER_B_MATRIX: boolean[][] = [
  [true, true, true, false, false],
  [true, false, false, true, false],
  [true, true, true, false, false],
  [true, false, false, true, false],
  [true, true, true, false, false],
];

const DIGIT_PATTERNS: Record<string, number[][]> = {
  '0': [
    [0, 1, 1, 1, 0],
    [0, 1, 0, 1, 0],
    [0, 1, 0, 1, 0],
    [0, 1, 0, 1, 0],
    [0, 1, 1, 1, 0],
  ],
  '1': [
    [0, 0, 1, 0, 0],
    [0, 1, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 1, 1, 1, 0],
  ],
  '2': [
    [0, 1, 1, 1, 0],
    [0, 0, 0, 1, 0],
    [0, 1, 1, 1, 0],
    [0, 1, 0, 0, 0],
    [0, 1, 1, 1, 0],
  ],
  '3': [
    [0, 1, 1, 1, 0],
    [0, 0, 0, 1, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 1, 0],
    [0, 1, 1, 1, 0],
  ],
  '4': [
    [0, 1, 0, 1, 0],
    [0, 1, 0, 1, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 1, 0],
    [0, 0, 0, 1, 0],
  ],
  '5': [
    [0, 1, 1, 1, 0],
    [0, 1, 0, 0, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 1, 0],
    [0, 1, 1, 1, 0],
  ],
  '6': [
    [0, 1, 1, 1, 0],
    [0, 1, 0, 0, 0],
    [0, 1, 1, 1, 0],
    [0, 1, 0, 1, 0],
    [0, 1, 1, 1, 0],
  ],
  '7': [
    [0, 1, 1, 1, 0],
    [0, 0, 0, 1, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0],
  ],
  '8': [
    [0, 1, 1, 1, 0],
    [0, 1, 0, 1, 0],
    [0, 1, 1, 1, 0],
    [0, 1, 0, 1, 0],
    [0, 1, 1, 1, 0],
  ],
  '9': [
    [0, 1, 1, 1, 0],
    [0, 1, 0, 1, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 1, 0],
    [0, 1, 1, 1, 0],
  ],
};

export function createEmptyGrid(): boolean[][] {
  return Array.from({ length: 5 }, () => Array.from({ length: 5 }, () => false));
}

export function patternToGrid(pattern: number[][]): boolean[][] {
  return pattern.map((row) => row.map((cell) => cell === 1));
}

export function numberToGrid(n: number): boolean[][] {
  const abs = Math.abs(Math.round(n));
  const str = String(abs);
  if (str.length === 1 && DIGIT_PATTERNS[str]) {
    return patternToGrid(DIGIT_PATTERNS[str]);
  }
  const grid = createEmptyGrid();
  const lit = Math.min(25, Math.max(1, abs % 26));
  for (let i = 0; i < lit; i++) {
    const r = 4 - Math.floor(i / 5);
    const c = i % 5;
    grid[r][c] = true;
  }
  return grid;
}

export function createInitialHardwareState(): MicrobitHardwareState {
  return {
    leds: createEmptyGrid(),
    displayLabel: 'الشاشة جاهزة',
    scrollText: null,
    lastNumber: null,
    numberSequence: [],
    counter: 0,
    loopIndex: 0,
    sprite: null,
    lastToneHz: null,
    lastToneAt: 0,
    eventLog: [],
  };
}

function readValueSource(
  source: ValueSource,
  state: MicrobitHardwareState,
  sensors: MicrobitSensors,
  literalNumber = 0
): number {
  switch (source) {
    case 'counter':
      return state.counter;
    case 'counter_squared':
      return state.counter * state.counter;
    case 'loop_index':
      return state.loopIndex;
    case 'loop_index_squared':
      return (state.loopIndex + 1) * (state.loopIndex + 1);
    case 'temperature':
      return sensors.temperature;
    case 'light':
      return sensors.lightLevel;
    case 'compass':
      return sensors.compassHeading;
    case 'literal':
      return literalNumber;
  }
}

function compareValues(left: number, op: CompareOperator, right: number): boolean {
  switch (op) {
    case '>':
      return left > right;
    case '<':
      return left < right;
    case '==':
      return left === right;
    case '>=':
      return left >= right;
    case '<=':
      return left <= right;
    case '!=':
      return left !== right;
  }
}

function executeStatementList(
  statements: MicrobitBlock[],
  state: MicrobitHardwareState,
  sensors: MicrobitSensors,
  onTone?: (hz: number) => void,
  deterministicRandom = false
): MicrobitHardwareState {
  let next: MicrobitHardwareState = {
    ...state,
    leds: state.leds.map((r) => [...r]),
    numberSequence: [...state.numberSequence],
    eventLog: [...state.eventLog],
  };

  for (const block of statements) {
    switch (block.type) {
      case 'show_icon': {
        const icon = block.params?.icon ?? 'heart';
        next.leds = patternToGrid(ICON_PATTERNS[icon]);
        next.displayLabel = `رمز: ${ICON_LABELS_AR[icon]}`;
        next.scrollText = null;
        next.eventLog.push(`عرض رمز ${ICON_LABELS_AR[icon]}`);
        break;
      }
      case 'show_leds': {
        const matrix = block.params?.ledMatrix ?? LETTER_A_MATRIX;
        next.leds = matrix.map((r) => [...r]);
        next.displayLabel = 'نمط مصفوفة LED مخصص (show_leds)';
        next.scrollText = null;
        next.eventLog.push('تشغيل مصفوفة show_leds مخصصة');
        break;
      }
      case 'show_string': {
        const text = block.params?.text ?? 'Hello KSA';
        next.scrollText = text;
        next.displayLabel = `نص متحرك: "${text}"`;
        next.leds = patternToGrid(ICON_PATTERNS.diamond);
        next.eventLog.push(`عرض نص "${text}"`);
        break;
      }
      case 'show_value': {
        const source = block.params?.valueSource ?? 'counter';
        const val = readValueSource(source, next, sensors, block.params?.number ?? 0);
        next.lastNumber = val;
        next.numberSequence.push(val);
        next.scrollText = null;
        next.leds = numberToGrid(val);
        next.displayLabel = `قيمة رقمية: ${val}`;
        next.eventLog.push(`عرض الرقم ${val}`);
        break;
      }
      case 'show_random': {
        const min = block.params?.min ?? 1;
        const max = block.params?.max ?? 9;
        const rand = deterministicRandom
          ? Math.floor((min + max) / 2)
          : Math.floor(Math.random() * (max - min + 1)) + min;
        next.lastNumber = rand;
        next.numberSequence.push(rand);
        next.scrollText = null;
        next.leds = numberToGrid(rand);
        next.displayLabel = `رقم عشوائي (${min}..${max}): ${rand}`;
        next.eventLog.push(`رقم عشوائي randint(${min}, ${max}) ← ${rand}`);
        break;
      }
      case 'clear_screen': {
        next.leds = createEmptyGrid();
        next.scrollText = null;
        next.lastNumber = null;
        next.sprite = null;
        next.displayLabel = 'تم مسح الشاشة';
        next.eventLog.push('مسح شاشة LED');
        break;
      }
      case 'set_var': {
        const num = block.params?.number ?? 0;
        next.counter = num;
        next.eventLog.push(`ضبط المتغير N = ${num}`);
        break;
      }
      case 'change_var': {
        const delta = block.params?.number ?? 1;
        next.counter += delta;
        next.eventLog.push(`تغيير المتغير بمقدار ${delta > 0 ? `+${delta}` : delta} ← ${next.counter}`);
        break;
      }
      case 'create_sprite': {
        const x = Math.min(4, Math.max(0, block.params?.x ?? 4));
        const y = Math.min(4, Math.max(0, block.params?.y ?? 2));
        const grid = createEmptyGrid();
        grid[y][x] = true;
        next.sprite = { x, y };
        next.leds = grid;
        next.scrollText = null;
        next.displayLabel = `كائن رسومي عند الإحداثيات (${x}, ${y})`;
        next.eventLog.push(`إنشاء كائن رسومي player عند (${x}, ${y})`);
        break;
      }
      case 'move_sprite': {
        const step = block.params?.number ?? -1;
        const cur = next.sprite ?? { x: 4, y: 2 };
        const nx = Math.min(4, Math.max(0, cur.x + step));
        const grid = createEmptyGrid();
        grid[cur.y][nx] = true;
        next.sprite = { x: nx, y: cur.y };
        next.leds = grid;
        next.displayLabel = `تحريك الكائن ← الإحداثيات (${nx}, ${cur.y})`;
        next.eventLog.push(`تحريك الكائن player.move(${step}) ← (${nx}, ${cur.y})`);
        break;
      }
      case 'plot_led': {
        const x = Math.min(4, Math.max(0, block.params?.x ?? 2));
        const y = Math.min(4, Math.max(0, block.params?.y ?? 2));
        next.leds[y][x] = true;
        next.displayLabel = `إضاءة النقطة (${x}, ${y})`;
        next.eventLog.push(`إضاءة LED (${x}, ${y})`);
        break;
      }
      case 'play_tone': {
        const hz = block.params?.toneHz ?? 523;
        const label = block.params?.toneLabel ?? 'نغمة تنبيه';
        next.lastToneHz = hz;
        next.lastToneAt = Date.now();
        next.eventLog.push(`صوت: ${label} (${hz}Hz)`);
        if (onTone) onTone(hz);
        break;
      }
      case 'pause_ms': {
        const ms = block.params?.ms ?? 400;
        next.eventLog.push(`انتظار ${ms} مللي ثانية`);
        break;
      }
      case 'repeat_times': {
        const count = block.params?.useVarAsCount
          ? Math.min(9, Math.max(1, next.counter))
          : Math.min(10, Math.max(1, block.params?.number ?? 5));
        for (let i = 0; i < count; i++) {
          next.loopIndex = i;
          next = executeStatementList(
            block.children ?? [],
            next,
            sensors,
            onTone,
            deterministicRandom
          );
        }
        break;
      }
      case 'if_condition': {
        const source = block.params?.valueSource ?? 'temperature';
        const op = block.params?.operator ?? '>';
        const target = block.params?.number ?? 30;
        const left = readValueSource(source, next, sensors);
        if (compareValues(left, op, target)) {
          next = executeStatementList(
            block.children ?? [],
            next,
            sensors,
            onTone,
            deterministicRandom
          );
        } else if (block.elseChildren && block.elseChildren.length > 0) {
          next = executeStatementList(
            block.elseChildren,
            next,
            sensors,
            onTone,
            deterministicRandom
          );
        }
        break;
      }
      default:
        break;
    }
  }

  return next;
}

export type TriggerEventType =
  | 'on_start'
  | 'forever'
  | 'on_button_a'
  | 'on_button_b'
  | 'on_button_ab'
  | 'on_shake';

export function executeMicrobitTrigger(
  blocks: MicrobitBlock[],
  trigger: TriggerEventType,
  currentState: MicrobitHardwareState,
  sensors: MicrobitSensors,
  onTone?: (hz: number) => void,
  deterministicRandom = false
): MicrobitHardwareState {
  const matchingRoots = blocks.filter((b) => b.type === trigger);
  let next = currentState;
  for (const root of matchingRoots) {
    next = executeStatementList(
      root.children ?? [],
      next,
      sensors,
      onTone,
      deterministicRandom
    );
  }
  return next;
}

export function runFullProgramVerification(blocks: MicrobitBlock[]): SimulationTestResult {
  const nominalSensors: MicrobitSensors = { temperature: 25, lightLevel: 140, compassHeading: 180 };
  const base = createInitialHardwareState();

  const onStartState = executeMicrobitTrigger(
    blocks,
    'forever',
    executeMicrobitTrigger(blocks, 'on_start', base, nominalSensors, undefined, true),
    nominalSensors,
    undefined,
    true
  );

  const afterButtonAState = executeMicrobitTrigger(
    blocks,
    'on_button_a',
    onStartState,
    nominalSensors,
    undefined,
    true
  );
  const afterButtonBState = executeMicrobitTrigger(
    blocks,
    'on_button_b',
    afterButtonAState,
    nominalSensors,
    undefined,
    true
  );
  const afterButtonABState = executeMicrobitTrigger(
    blocks,
    'on_button_ab',
    afterButtonAState,
    nominalSensors,
    undefined,
    true
  );
  const afterShakeState = executeMicrobitTrigger(
    blocks,
    'on_shake',
    onStartState,
    nominalSensors,
    undefined,
    true
  );

  const highTempSensors: MicrobitSensors = { temperature: 36, lightLevel: 180, compassHeading: 180 };
  const highTempState = executeMicrobitTrigger(
    blocks,
    'forever',
    executeMicrobitTrigger(blocks, 'on_start', base, highTempSensors, undefined, true),
    highTempSensors,
    undefined,
    true
  );

  const lowTempSensors: MicrobitSensors = { temperature: 15, lightLevel: 140, compassHeading: 180 };
  const lowTempState = executeMicrobitTrigger(
    blocks,
    'forever',
    executeMicrobitTrigger(blocks, 'on_start', base, lowTempSensors, undefined, true),
    lowTempSensors,
    undefined,
    true
  );

  const subZeroTempSensors: MicrobitSensors = { temperature: -4, lightLevel: 140, compassHeading: 180 };
  const subZeroTempState = executeMicrobitTrigger(
    blocks,
    'forever',
    executeMicrobitTrigger(blocks, 'on_start', base, subZeroTempSensors, undefined, true),
    subZeroTempSensors,
    undefined,
    true
  );

  const lowLightSensors: MicrobitSensors = { temperature: 25, lightLevel: 30, compassHeading: 180 };
  const lowLightState = executeMicrobitTrigger(
    blocks,
    'forever',
    executeMicrobitTrigger(blocks, 'on_start', base, lowLightSensors, undefined, true),
    lowLightSensors,
    undefined,
    true
  );

  const compassNorthSensors: MicrobitSensors = { temperature: 25, lightLevel: 150, compassHeading: 15 };
  const compassNorthState = executeMicrobitTrigger(
    blocks,
    'forever',
    executeMicrobitTrigger(blocks, 'on_start', base, compassNorthSensors, undefined, true),
    compassNorthSensors,
    undefined,
    true
  );

  return {
    onStartState,
    afterButtonAState,
    afterButtonBState,
    afterButtonABState,
    afterShakeState,
    highTempState,
    lowTempState,
    subZeroTempState,
    lowLightState,
    compassNorthState,
  };
}

export function blocksToPython(blocks: MicrobitBlock[]): string {
  const lines: string[] = ['# المقطع البرمجي بلغة بايثون (Microsoft MakeCode)', 'N = 0', ''];

  const sourceToPy = (s: ValueSource = 'counter', literalNumber = 0): string => {
    switch (s) {
      case 'counter':
        return 'N';
      case 'counter_squared':
        return 'N ** 2';
      case 'loop_index':
        return 'index';
      case 'loop_index_squared':
        return '(index + 1) ** 2';
      case 'temperature':
        return 'input.temperature()';
      case 'light':
        return 'input.light_level()';
      case 'compass':
        return 'input.compass_heading()';
      case 'literal':
        return String(literalNumber);
    }
  };

  const iconToPy = (icon: MicrobitIconId = 'heart'): string => {
    const map: Record<MicrobitIconId, string> = {
      heart: 'IconNames.HEART',
      happy: 'IconNames.HAPPY',
      sad: 'IconNames.SAD',
      confused: 'IconNames.CONFUSED',
      check: 'IconNames.YES',
      cross: 'IconNames.NO',
      snake: 'IconNames.SNAKE',
      duck: 'IconNames.DUCK',
      square: 'IconNames.SQUARE',
      arrow_n: 'IconNames.ARROW_N',
      arrow_s: 'IconNames.ARROW_S',
      arrow_e: 'IconNames.ARROW_E',
      arrow_w: 'IconNames.ARROW_W',
      diamond: 'IconNames.DIAMOND',
    };
    return map[icon];
  };

  const renderStatements = (stmts: MicrobitBlock[], indent: string): string[] => {
    if (stmts.length === 0) return [`${indent}pass`];
    const out: string[] = [];
    for (const b of stmts) {
      switch (b.type) {
        case 'show_icon':
          out.push(`${indent}basic.show_icon(${iconToPy(b.params?.icon)})`);
          break;
        case 'show_leds': {
          const m = b.params?.ledMatrix ?? LETTER_A_MATRIX;
          out.push(`${indent}basic.show_leds("""`);
          for (const row of m) {
            out.push(`${indent}    ${row.map((cell) => (cell ? '#' : '.')).join(' ')}`);
          }
          out.push(`${indent}    """)`);
          break;
        }
        case 'show_string':
          out.push(`${indent}basic.show_string("${b.params?.text ?? 'Hello KSA'}")`);
          break;
        case 'show_value':
          out.push(`${indent}basic.show_number(${sourceToPy(b.params?.valueSource, b.params?.number ?? 0)})`);
          break;
        case 'show_random':
          out.push(`${indent}basic.show_number(randint(${b.params?.min ?? 1}, ${b.params?.max ?? 9}))`);
          break;
        case 'clear_screen':
          out.push(`${indent}basic.clear_screen()`);
          break;
        case 'pause_ms':
          out.push(`${indent}basic.pause(${b.params?.ms ?? 400})`);
          break;
        case 'set_var':
          out.push(`${indent}N = ${b.params?.number ?? 0}`);
          break;
        case 'change_var': {
          const val = b.params?.number ?? 1;
          out.push(val >= 0 ? `${indent}N += ${val}` : `${indent}N -= ${Math.abs(val)}`);
          break;
        }
        case 'create_sprite':
          out.push(`${indent}player = game.create_sprite(${b.params?.x ?? 4}, ${b.params?.y ?? 2})`);
          break;
        case 'move_sprite':
          out.push(`${indent}player.move(${b.params?.number ?? -1})`);
          break;
        case 'plot_led':
          out.push(`${indent}led.plot(${b.params?.x ?? 2}, ${b.params?.y ?? 2})`);
          break;
        case 'play_tone':
          out.push(`${indent}music.play_tone(${b.params?.toneHz ?? 523}, music.beat(BeatFraction.HALF))`);
          break;
        case 'repeat_times': {
          const countExpr = b.params?.useVarAsCount ? 'N' : String(b.params?.number ?? 5);
          out.push(`${indent}for index in range(${countExpr}):`);
          out.push(...renderStatements(b.children ?? [], indent + '    '));
          break;
        }
        case 'if_condition': {
          const renderIfChain = (node: MicrobitBlock, isElif: boolean) => {
            const left = sourceToPy(node.params?.valueSource ?? 'temperature');
            const op = node.params?.operator ?? '>';
            const right = node.params?.number ?? 30;
            out.push(`${indent}${isElif ? 'elif' : 'if'} ${left} ${op} ${right}:`);
            out.push(...renderStatements(node.children ?? [], indent + '    '));
            if (node.elseChildren && node.elseChildren.length > 0) {
              if (
                node.elseChildren.length === 1 &&
                node.elseChildren[0].type === 'if_condition'
              ) {
                renderIfChain(node.elseChildren[0], true);
              } else {
                out.push(`${indent}else:`);
                out.push(...renderStatements(node.elseChildren, indent + '    '));
              }
            }
          };
          renderIfChain(b, false);
          break;
        }
        default:
          break;
      }
    }
    return out;
  };

  for (const root of blocks) {
    if (root.type === 'on_start') {
      lines.push('# عند البدء (on start)');
      lines.push(...renderStatements(root.children ?? [], ''));
      lines.push('');
    } else if (root.type === 'forever') {
      lines.push('def on_forever():');
      lines.push('    global N');
      lines.push(...renderStatements(root.children ?? [], '    '));
      lines.push('basic.forever(on_forever)');
      lines.push('');
    } else if (root.type === 'on_button_a') {
      lines.push('def on_button_pressed_a():');
      lines.push('    global N');
      lines.push(...renderStatements(root.children ?? [], '    '));
      lines.push('input.on_button_pressed(Button.A, on_button_pressed_a)');
      lines.push('');
    } else if (root.type === 'on_button_b') {
      lines.push('def on_button_pressed_b():');
      lines.push('    global N');
      lines.push(...renderStatements(root.children ?? [], '    '));
      lines.push('input.on_button_pressed(Button.B, on_button_pressed_b)');
      lines.push('');
    } else if (root.type === 'on_button_ab') {
      lines.push('def on_button_pressed_ab():');
      lines.push('    global N');
      lines.push(...renderStatements(root.children ?? [], '    '));
      lines.push('input.on_button_pressed(Button.AB, on_button_pressed_ab)');
      lines.push('');
    } else if (root.type === 'on_shake') {
      lines.push('def on_gesture_shake():');
      lines.push('    global N');
      lines.push(...renderStatements(root.children ?? [], '    '));
      lines.push('input.on_gesture(Gesture.SHAKE, on_gesture_shake)');
      lines.push('');
    }
  }

  return lines.join('\n').trim();
}

export function playWebAudioTone(hz: number): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(hz, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 350);
  } catch {
    // Ignore audio restrictions before user gesture
  }
}

// 5-row bitmap glyphs for micro:bit show_string scrolling across the 5x5 LED matrix
const CHAR_BITMAPS: Record<string, string[]> = {
  A: ['.###.', '#...#', '#####', '#...#', '#...#'],
  B: ['####.', '#...#', '####.', '#...#', '####.'],
  C: ['.####', '#....', '#....', '#....', '.####'],
  D: ['####.', '#...#', '#...#', '#...#', '####.'],
  E: ['#####', '#....', '####.', '#....', '#####'],
  F: ['#####', '#....', '####.', '#....', '#....'],
  G: ['.####', '#....', '#..##', '#...#', '.###.'],
  H: ['#...#', '#...#', '#####', '#...#', '#...#'],
  I: ['###', '.#.', '.#.', '.#.', '###'],
  J: ['..###', '...#.', '...#.', '#..#.', '.##..'],
  K: ['#...#', '#..#.', '###..', '#..#.', '#...#'],
  L: ['#....', '#....', '#....', '#....', '#####'],
  M: ['#...#', '##.##', '#.#.#', '#...#', '#...#'],
  N: ['#...#', '##..#', '#.#.#', '#..##', '#...#'],
  O: ['.###.', '#...#', '#...#', '#...#', '.###.'],
  P: ['####.', '#...#', '####.', '#....', '#....'],
  Q: ['.###.', '#...#', '#.#.#', '#..#.', '.##.#'],
  R: ['####.', '#...#', '####.', '#..#.', '#...#'],
  S: ['.####', '#....', '.###.', '....#', '####.'],
  T: ['#####', '..#..', '..#..', '..#..', '..#..'],
  U: ['#...#', '#...#', '#...#', '#...#', '.###.'],
  V: ['#...#', '#...#', '#...#', '.#.#.', '..#..'],
  W: ['#...#', '#...#', '#.#.#', '##.##', '#...#'],
  X: ['#...#', '.#.#.', '..#..', '.#.#.', '#...#'],
  Y: ['#...#', '.#.#.', '..#..', '..#..', '..#..'],
  Z: ['#####', '...#.', '..#..', '.#...', '#####'],
  a: ['....', '.###', '#..#', '#..#', '.###'],
  b: ['#...', '#...', '###.', '#..#', '###.'],
  c: ['...', '.##', '#..', '#..', '.##'],
  d: ['...#', '...#', '.###', '#..#', '.###'],
  e: ['.###.', '#...#', '#####', '#....', '.###.'],
  f: ['.##', '#..', '###', '#..', '#..'],
  g: ['.###', '#..#', '.###', '...#', '###.'],
  h: ['#...', '#...', '###.', '#..#', '#..#'],
  i: ['.#.', '...', '.#.', '.#.', '.#.'],
  j: ['..#', '...', '..#', '#.#', '.#.'],
  k: ['#..', '#.#', '##.', '#.#', '#.#'],
  l: ['.#', '.#', '.#', '.#', '.#'],
  m: ['.....', '##.##', '#.#.#', '#...#', '#...#'],
  n: ['....', '###.', '#..#', '#..#', '#..#'],
  o: ['....', '.##.', '#..#', '#..#', '.##.'],
  p: ['....', '###.', '#..#', '###.', '#...'],
  q: ['....', '.###', '#..#', '.###', '...#'],
  r: ['...', '.##', '#..', '#..', '#..'],
  s: ['...', '.##', '.#.', '..#', '##.'],
  t: ['.#.', '###', '.#.', '.#.', '..#'],
  u: ['....', '#..#', '#..#', '#..#', '.###'],
  v: ['...', '#.#', '#.#', '#.#', '.#.'],
  w: ['.....', '#...#', '#.#.#', '#.#.#', '.#.#.'],
  x: ['...', '#.#', '.#.', '#.#', '#.#'],
  y: ['....', '#..#', '.###', '...#', '###.'],
  z: ['...', '###', '.#.', '#..', '###'],
  '0': ['.###.', '#..##', '#.#.#', '##..#', '.###.'],
  '1': ['.#.', '##.', '.#.', '.#.', '###'],
  '2': ['###.', '...#', '.##.', '#...', '####'],
  '3': ['###.', '...#', '.##.', '...#', '###.'],
  '4': ['#..#', '#..#', '####', '...#', '...#'],
  '5': ['####', '#...', '###.', '...#', '###.'],
  '6': ['.###', '#...', '###.', '#..#', '.##.'],
  '7': ['####', '...#', '..#.', '.#..', '.#..'],
  '8': ['.###.', '#...#', '.###.', '#...#', '.###.'],
  '9': ['.###.', '#...#', '.####', '....#', '.###.'],
  ' ': ['..', '..', '..', '..', '..'],
  '!': ['#', '#', '#', '.', '#'],
  '.': ['.', '.', '.', '.', '#'],
  ',': ['.', '.', '.', '#', '#'],
  ':': ['.', '#', '.', '#', '.'],
  '-': ['...', '...', '###', '...', '...'],
  '?': ['.##.', '...#', '..#.', '....', '..#.'],
};

export function textToScrollingFrames(text: string): boolean[][][] {
  const clean = (text || ' ').trim() || ' ';
  const columns: boolean[][] = Array.from({ length: 4 }, () => [false, false, false, false, false]);

  for (const ch of clean) {
    const glyph = CHAR_BITMAPS[ch] ?? CHAR_BITMAPS[ch.toUpperCase()] ?? CHAR_BITMAPS[' '];
    const width = glyph[0].length;
    for (let c = 0; c < width; c++) {
      columns.push([
        glyph[0][c] === '#',
        glyph[1][c] === '#',
        glyph[2][c] === '#',
        glyph[3][c] === '#',
        glyph[4][c] === '#',
      ]);
    }
    columns.push([false, false, false, false, false]);
  }

  for (let i = 0; i < 4; i++) {
    columns.push([false, false, false, false, false]);
  }

  const frames: boolean[][][] = [];
  for (let offset = 0; offset <= columns.length - 5; offset++) {
    const grid: boolean[][] = Array.from({ length: 5 }, (_, r) =>
      Array.from({ length: 5 }, (__, c) => columns[offset + c][r])
    );
    frames.push(grid);
  }
  return frames.length > 0 ? frames : [createEmptyGrid()];
}

export interface SimulationStep {
  state: MicrobitHardwareState;
  delayMs: number;
  toneHz?: number;
}

function cloneHwState(s: MicrobitHardwareState): MicrobitHardwareState {
  return {
    ...s,
    leds: s.leds.map((r) => [...r]),
    numberSequence: [...s.numberSequence],
    eventLog: [...s.eventLog],
    sprite: s.sprite ? { ...s.sprite } : null,
  };
}

function buildStepsForStatements(
  statements: MicrobitBlock[],
  initialState: MicrobitHardwareState,
  sensors: MicrobitSensors,
  steps: SimulationStep[]
): MicrobitHardwareState {
  let next = cloneHwState(initialState);

  for (const block of statements) {
    switch (block.type) {
      case 'show_icon': {
        const icon = block.params?.icon ?? 'heart';
        next.leds = patternToGrid(ICON_PATTERNS[icon]);
        next.displayLabel = `رمز: ${ICON_LABELS_AR[icon]}`;
        next.scrollText = null;
        next.eventLog.push(`عرض رمز ${ICON_LABELS_AR[icon]}`);
        steps.push({ state: cloneHwState(next), delayMs: 650 });
        break;
      }
      case 'show_leds': {
        const matrix = block.params?.ledMatrix ?? LETTER_A_MATRIX;
        next.leds = matrix.map((r) => [...r]);
        next.displayLabel = 'نمط مصفوفة LED مخصص (show_leds)';
        next.scrollText = null;
        next.eventLog.push('تشغيل مصفوفة show_leds مخصصة');
        steps.push({ state: cloneHwState(next), delayMs: 600 });
        break;
      }
      case 'show_string': {
        const text = block.params?.text ?? 'Hello KSA';
        next.scrollText = text;
        next.displayLabel = `نص متحرك: "${text}"`;
        next.eventLog.push(`عرض نص "${text}"`);
        const frames = textToScrollingFrames(text);
        for (const frameGrid of frames) {
          next.leds = frameGrid;
          steps.push({ state: cloneHwState(next), delayMs: 85 });
        }
        break;
      }
      case 'show_value': {
        const source = block.params?.valueSource ?? 'counter';
        const val = readValueSource(source, next, sensors, block.params?.number ?? 0);
        next.lastNumber = val;
        next.numberSequence.push(val);
        next.scrollText = null;
        next.leds = numberToGrid(val);
        next.displayLabel = `قيمة رقمية: ${val}`;
        next.eventLog.push(`عرض الرقم ${val}`);
        steps.push({ state: cloneHwState(next), delayMs: 600 });
        break;
      }
      case 'show_random': {
        const min = block.params?.min ?? 1;
        const max = block.params?.max ?? 9;
        const rand = Math.floor(Math.random() * (max - min + 1)) + min;
        next.lastNumber = rand;
        next.numberSequence.push(rand);
        next.scrollText = null;
        next.leds = numberToGrid(rand);
        next.displayLabel = `رقم عشوائي (${min}..${max}): ${rand}`;
        next.eventLog.push(`رقم عشوائي randint(${min}, ${max}) ← ${rand}`);
        steps.push({ state: cloneHwState(next), delayMs: 600 });
        break;
      }
      case 'clear_screen': {
        next.leds = createEmptyGrid();
        next.scrollText = null;
        next.lastNumber = null;
        next.sprite = null;
        next.displayLabel = 'تم مسح الشاشة';
        next.eventLog.push('مسح شاشة LED');
        steps.push({ state: cloneHwState(next), delayMs: 350 });
        break;
      }
      case 'set_var': {
        const num = block.params?.number ?? 0;
        next.counter = num;
        next.eventLog.push(`ضبط المتغير N = ${num}`);
        steps.push({ state: cloneHwState(next), delayMs: 120 });
        break;
      }
      case 'change_var': {
        const delta = block.params?.number ?? 1;
        next.counter += delta;
        next.eventLog.push(`تغيير المتغير بمقدار ${delta > 0 ? `+${delta}` : delta} ← ${next.counter}`);
        steps.push({ state: cloneHwState(next), delayMs: 120 });
        break;
      }
      case 'create_sprite': {
        const x = Math.min(4, Math.max(0, block.params?.x ?? 4));
        const y = Math.min(4, Math.max(0, block.params?.y ?? 2));
        const grid = createEmptyGrid();
        grid[y][x] = true;
        next.sprite = { x, y };
        next.leds = grid;
        next.scrollText = null;
        next.displayLabel = `كائن رسومي عند الإحداثيات (${x}, ${y})`;
        next.eventLog.push(`إنشاء كائن رسومي player عند (${x}, ${y})`);
        steps.push({ state: cloneHwState(next), delayMs: 350 });
        break;
      }
      case 'move_sprite': {
        const step = block.params?.number ?? -1;
        const cur = next.sprite ?? { x: 4, y: 2 };
        const nx = Math.min(4, Math.max(0, cur.x + step));
        const grid = createEmptyGrid();
        grid[cur.y][nx] = true;
        next.sprite = { x: nx, y: cur.y };
        next.leds = grid;
        next.displayLabel = `تحريك الكائن ← الإحداثيات (${nx}, ${cur.y})`;
        next.eventLog.push(`تحريك الكائن player.move(${step}) ← (${nx}, ${cur.y})`);
        steps.push({ state: cloneHwState(next), delayMs: 320 });
        break;
      }
      case 'plot_led': {
        const x = Math.min(4, Math.max(0, block.params?.x ?? 2));
        const y = Math.min(4, Math.max(0, block.params?.y ?? 2));
        next.leds[y][x] = true;
        next.displayLabel = `إضاءة النقطة (${x}, ${y})`;
        next.eventLog.push(`إضاءة LED (${x}, ${y})`);
        steps.push({ state: cloneHwState(next), delayMs: 280 });
        break;
      }
      case 'play_tone': {
        const hz = block.params?.toneHz ?? 523;
        const label = block.params?.toneLabel ?? 'نغمة تنبيه';
        next.lastToneHz = hz;
        next.lastToneAt = Date.now();
        next.eventLog.push(`صوت: ${label} (${hz}Hz)`);
        steps.push({ state: cloneHwState(next), delayMs: 250, toneHz: hz });
        break;
      }
      case 'pause_ms': {
        const ms = block.params?.ms ?? 400;
        next.eventLog.push(`انتظار ${ms} مللي ثانية`);
        steps.push({ state: cloneHwState(next), delayMs: Math.min(1000, Math.max(100, ms)) });
        break;
      }
      case 'repeat_times': {
        const count = block.params?.useVarAsCount
          ? Math.min(9, Math.max(1, next.counter))
          : Math.min(10, Math.max(1, block.params?.number ?? 5));
        for (let i = 0; i < count; i++) {
          next.loopIndex = i;
          next = buildStepsForStatements(block.children ?? [], next, sensors, steps);
        }
        break;
      }
      case 'if_condition': {
        const source = block.params?.valueSource ?? 'temperature';
        const op = block.params?.operator ?? '>';
        const target = block.params?.number ?? 30;
        const left = readValueSource(source, next, sensors);
        if (compareValues(left, op, target)) {
          next = buildStepsForStatements(block.children ?? [], next, sensors, steps);
        } else if (block.elseChildren && block.elseChildren.length > 0) {
          next = buildStepsForStatements(block.elseChildren, next, sensors, steps);
        }
        break;
      }
      default:
        break;
    }
  }
  return next;
}

export function executeMicrobitTimeline(
  blocks: MicrobitBlock[],
  triggers: TriggerEventType[],
  currentState: MicrobitHardwareState,
  sensors: MicrobitSensors
): { steps: SimulationStep[]; finalState: MicrobitHardwareState } {
  const steps: SimulationStep[] = [];
  let next = cloneHwState(currentState);

  for (const trigger of triggers) {
    const matchingRoots = blocks.filter((b) => b.type === trigger);
    for (const root of matchingRoots) {
      next = buildStepsForStatements(root.children ?? [], next, sensors, steps);
    }
  }

  return { steps, finalState: next };
}

export function blocksToJavaScript(blocks: MicrobitBlock[]): string {
  const lines: string[] = ['// Microsoft MakeCode JavaScript (TypeScript)', 'let N = 0;', ''];

  const sourceToJs = (s: ValueSource = 'counter', literalNumber = 0): string => {
    switch (s) {
      case 'counter':
        return 'N';
      case 'counter_squared':
        return 'N * N';
      case 'loop_index':
        return 'index';
      case 'loop_index_squared':
        return '(index + 1) * (index + 1)';
      case 'temperature':
        return 'input.temperature()';
      case 'light':
        return 'input.lightLevel()';
      case 'compass':
        return 'input.compassHeading()';
      case 'literal':
        return String(literalNumber);
    }
  };

  const iconToJs = (icon: MicrobitIconId = 'heart'): string => {
    const map: Record<MicrobitIconId, string> = {
      heart: 'IconNames.Heart',
      happy: 'IconNames.Happy',
      sad: 'IconNames.Sad',
      confused: 'IconNames.Confused',
      check: 'IconNames.Yes',
      cross: 'IconNames.No',
      snake: 'IconNames.Snake',
      duck: 'IconNames.Duck',
      square: 'IconNames.Square',
      arrow_n: 'IconNames.North',
      arrow_s: 'IconNames.South',
      arrow_e: 'IconNames.East',
      arrow_w: 'IconNames.West',
      diamond: 'IconNames.Diamond',
    };
    return map[icon];
  };

  const renderStatements = (stmts: MicrobitBlock[], indent: string): string[] => {
    if (stmts.length === 0) return [];
    const out: string[] = [];
    for (const b of stmts) {
      switch (b.type) {
        case 'show_icon':
          out.push(`${indent}basic.showIcon(${iconToJs(b.params?.icon)})`);
          break;
        case 'show_leds': {
          const m = b.params?.ledMatrix ?? LETTER_A_MATRIX;
          out.push(`${indent}basic.showLeds(\``);
          for (const row of m) {
            out.push(`${indent}    ${row.map((cell) => (cell ? '#' : '.')).join(' ')}`);
          }
          out.push(`${indent}    \`)`);
          break;
        }
        case 'show_string':
          out.push(`${indent}basic.showString("${b.params?.text ?? 'Hello KSA'}")`);
          break;
        case 'show_value':
          out.push(`${indent}basic.showNumber(${sourceToJs(b.params?.valueSource, b.params?.number ?? 0)})`);
          break;
        case 'show_random':
          out.push(`${indent}basic.showNumber(randint(${b.params?.min ?? 1}, ${b.params?.max ?? 9}))`);
          break;
        case 'clear_screen':
          out.push(`${indent}basic.clearScreen()`);
          break;
        case 'pause_ms':
          out.push(`${indent}basic.pause(${b.params?.ms ?? 400})`);
          break;
        case 'set_var':
          out.push(`${indent}N = ${b.params?.number ?? 0}`);
          break;
        case 'change_var': {
          const val = b.params?.number ?? 1;
          out.push(val >= 0 ? `${indent}N += ${val}` : `${indent}N -= ${Math.abs(val)}`);
          break;
        }
        case 'create_sprite':
          out.push(`${indent}let player = game.createSprite(${b.params?.x ?? 4}, ${b.params?.y ?? 2})`);
          break;
        case 'move_sprite':
          out.push(`${indent}player.move(${b.params?.number ?? -1})`);
          break;
        case 'plot_led':
          out.push(`${indent}led.plot(${b.params?.x ?? 2}, ${b.params?.y ?? 2})`);
          break;
        case 'play_tone':
          out.push(`${indent}music.playTone(${b.params?.toneHz ?? 523}, music.beat(BeatFraction.Half))`);
          break;
        case 'repeat_times': {
          const countExpr = b.params?.useVarAsCount ? 'N' : String(b.params?.number ?? 5);
          out.push(`${indent}for (let index = 0; index < ${countExpr}; index++) {`);
          out.push(...renderStatements(b.children ?? [], indent + '    '));
          out.push(`${indent}}`);
          break;
        }
        case 'if_condition': {
          const renderIfChain = (node: MicrobitBlock, isElseIf: boolean) => {
            const left = sourceToJs(node.params?.valueSource ?? 'temperature');
            const op = node.params?.operator ?? '>';
            const right = node.params?.number ?? 30;
            out.push(`${indent}${isElseIf ? 'else if' : 'if'} (${left} ${op} ${right}) {`);
            out.push(...renderStatements(node.children ?? [], indent + '    '));
            if (node.elseChildren && node.elseChildren.length > 0) {
              if (node.elseChildren.length === 1 && node.elseChildren[0].type === 'if_condition') {
                out.push(`${indent}}`);
                renderIfChain(node.elseChildren[0], true);
              } else {
                out.push(`${indent}} else {`);
                out.push(...renderStatements(node.elseChildren, indent + '    '));
                out.push(`${indent}}`);
              }
            } else {
              out.push(`${indent}}`);
            }
          };
          renderIfChain(b, false);
          break;
        }
        default:
          break;
      }
    }
    return out;
  };

  for (const root of blocks) {
    if (root.type === 'on_start') {
      lines.push('// عند البدء (on start)');
      lines.push(...renderStatements(root.children ?? [], ''));
      lines.push('');
    } else if (root.type === 'forever') {
      lines.push('basic.forever(function () {');
      lines.push(...renderStatements(root.children ?? [], '    '));
      lines.push('})');
      lines.push('');
    } else if (root.type === 'on_button_a') {
      lines.push('input.onButtonPressed(Button.A, function () {');
      lines.push(...renderStatements(root.children ?? [], '    '));
      lines.push('})');
      lines.push('');
    } else if (root.type === 'on_button_b') {
      lines.push('input.onButtonPressed(Button.B, function () {');
      lines.push(...renderStatements(root.children ?? [], '    '));
      lines.push('})');
      lines.push('');
    } else if (root.type === 'on_button_ab') {
      lines.push('input.onButtonPressed(Button.AB, function () {');
      lines.push(...renderStatements(root.children ?? [], '    '));
      lines.push('})');
      lines.push('');
    } else if (root.type === 'on_shake') {
      lines.push('input.onGesture(Gesture.Shake, function () {');
      lines.push(...renderStatements(root.children ?? [], '    '));
      lines.push('})');
      lines.push('');
    }
  }

  return lines.join('\n').trim();
}

function normalizeIconToken(token: string): MicrobitIconId {
  const clean = token.replace(/IconNames\./i, '').trim().toLowerCase();
  const map: Record<string, MicrobitIconId> = {
    heart: 'heart',
    happy: 'happy',
    sad: 'sad',
    confused: 'confused',
    yes: 'check',
    check: 'check',
    no: 'cross',
    cross: 'cross',
    snake: 'snake',
    duck: 'duck',
    square: 'square',
    arrow_n: 'arrow_n',
    north: 'arrow_n',
    arrow_s: 'arrow_s',
    south: 'arrow_s',
    arrow_e: 'arrow_e',
    east: 'arrow_e',
    arrow_w: 'arrow_w',
    west: 'arrow_w',
    diamond: 'diamond',
  };
  return map[clean] ?? 'heart';
}

function parseValueExpr(expr: string): { valueSource: ValueSource; literalNumber?: number } {
  const e = expr.replace(/\s+/g, '');
  if (/^\(index\+1\)\*\*2$/i.test(e) || /^\(index\+1\)\*\(index\+1\)$/i.test(e)) {
    return { valueSource: 'loop_index_squared' };
  }
  if (/^N\*\*2$/i.test(e) || /^N\*N$/i.test(e)) {
    return { valueSource: 'counter_squared' };
  }
  if (/^index$/i.test(e)) return { valueSource: 'loop_index' };
  if (/input\.temperature\(\)/i.test(e)) return { valueSource: 'temperature' };
  if (/input\.light_level\(\)|input\.lightLevel\(\)/i.test(e)) return { valueSource: 'light' };
  if (/input\.compass_heading\(\)|input\.compassHeading\(\)/i.test(e)) return { valueSource: 'compass' };
  if (/^N$/i.test(e)) return { valueSource: 'counter' };
  const num = Number(e);
  if (!Number.isNaN(num)) {
    return { valueSource: 'literal', literalNumber: num };
  }
  return { valueSource: 'counter' };
}

function parseConditionExpr(cond: string): {
  valueSource: ValueSource;
  operator: CompareOperator;
  number: number;
} {
  const m = cond.match(/(.+?)(>=|<=|!=|==|>|<)(-?\d+(?:\.\d+)?)/);
  if (!m) {
    return { valueSource: 'temperature', operator: '>=', number: 30 };
  }
  const { valueSource } = parseValueExpr(m[1]);
  return {
    valueSource,
    operator: m[2] as CompareOperator,
    number: Number(m[3]),
  };
}

function parseSimpleStatementLine(trimmed: string, uid: () => string): MicrobitBlock | null {
  // show_string / showString
  let m = trimmed.match(/^basic\.(?:show_string|showString)\(\s*(['"])(.*?)\1\s*\);?$/);
  if (m) {
    return { id: uid(), type: 'show_string', params: { text: m[2] } };
  }

  // show_icon / showIcon
  m = trimmed.match(/^basic\.(?:show_icon|showIcon)\(\s*(.+?)\s*\);?$/);
  if (m) {
    return { id: uid(), type: 'show_icon', params: { icon: normalizeIconToken(m[1]) } };
  }

  // show_number(randint(a, b))
  m = trimmed.match(/^basic\.(?:show_number|showNumber)\(\s*(?:Math\.)?randint\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)\s*\);?$/);
  if (m) {
    return { id: uid(), type: 'show_random', params: { min: Number(m[1]), max: Number(m[2]) } };
  }

  // show_number(...)
  m = trimmed.match(/^basic\.(?:show_number|showNumber)\(\s*(.+?)\s*\);?$/);
  if (m) {
    const parsed = parseValueExpr(m[1]);
    return {
      id: uid(),
      type: 'show_value',
      params: { valueSource: parsed.valueSource, number: parsed.literalNumber },
    };
  }

  // clear_screen / clearScreen
  if (/^basic\.(?:clear_screen|clearScreen)\(\s*\);?$/.test(trimmed)) {
    return { id: uid(), type: 'clear_screen' };
  }

  // pause
  m = trimmed.match(/^basic\.pause\(\s*(\d+)\s*\);?$/);
  if (m) {
    return { id: uid(), type: 'pause_ms', params: { ms: Number(m[1]) } };
  }

  // plot_led
  m = trimmed.match(/^led\.plot\(\s*(\d+)\s*,\s*(\d+)\s*\);?$/);
  if (m) {
    return { id: uid(), type: 'plot_led', params: { x: Number(m[1]), y: Number(m[2]) } };
  }

  // create_sprite
  m = trimmed.match(/^(?:let\s+)?player\s*=\s*game\.(?:create_sprite|createSprite)\(\s*(\d+)\s*,\s*(\d+)\s*\);?$/);
  if (m) {
    return { id: uid(), type: 'create_sprite', params: { x: Number(m[1]), y: Number(m[2]) } };
  }

  // move_sprite
  m = trimmed.match(/^player\.move\(\s*(-?\d+)\s*\);?$/);
  if (m) {
    return { id: uid(), type: 'move_sprite', params: { number: Number(m[1]) } };
  }

  // play_tone
  m = trimmed.match(/^music\.(?:play_tone|playTone)\(\s*(\d+)/);
  if (m) {
    const hz = Number(m[1]);
    return { id: uid(), type: 'play_tone', params: { toneHz: hz, toneLabel: `نغمة (${hz}Hz)` } };
  }

  // N += / N -= / N =
  m = trimmed.match(/^N\s*\+=\s*(-?\d+);?$/);
  if (m) {
    return { id: uid(), type: 'change_var', params: { number: Number(m[1]) } };
  }
  m = trimmed.match(/^N\s*-=\s*(-?\d+);?$/);
  if (m) {
    return { id: uid(), type: 'change_var', params: { number: -Number(m[1]) } };
  }
  m = trimmed.match(/^(?:let\s+)?N\s*=\s*(-?\d+);?$/);
  if (m) {
    return { id: uid(), type: 'set_var', params: { number: Number(m[1]) } };
  }

  return null;
}

export function parseMakeCodeSourceToBlocks(
  source: string,
  lang: 'python' | 'javascript'
): { blocks: MicrobitBlock[]; warnings: string[] } {
  let seq = 1;
  const uid = () => `mc-${Date.now()}-${seq++}`;
  const warnings: string[] = [];
  const rawLines = source.replace(/\r\n/g, '\n').split('\n');

  const roots: MicrobitBlock[] = [];
  const onStartChildren: MicrobitBlock[] = [];

  if (lang === 'python') {
    const fnBodies: Record<string, MicrobitBlock[]> = {};
    let idx = 0;

    const getIndent = (s: string) => s.match(/^(\s*)/)?.[1].length ?? 0;

    const parsePyBlock = (minIndent: number): MicrobitBlock[] => {
      const out: MicrobitBlock[] = [];
      while (idx < rawLines.length) {
        const line = rawLines[idx];
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#') || trimmed === 'pass' || trimmed.startsWith('global ')) {
          idx++;
          continue;
        }
        const indent = getIndent(line);
        if (indent < minIndent) break;

        if (
          minIndent === 0 &&
          (/^def\s+\w+\(\)\s*:$/.test(trimmed) ||
            /^basic\.forever\(/.test(trimmed) ||
            /^input\.on_button_pressed\(/.test(trimmed) ||
            /^input\.on_gesture\(/.test(trimmed))
        ) {
          break;
        }

        // Multi-line show_leds(""" ... """)
        if (/^basic\.show_leds\(\s*"""/.test(trimmed)) {
          idx++;
          const rows: boolean[][] = [];
          while (idx < rawLines.length) {
            const ledLine = rawLines[idx].trim();
            idx++;
            if (ledLine.includes('"""')) break;
            const cells = ledLine.split(/\s+/).filter((c) => c === '#' || c === '.');
            if (cells.length >= 5) {
              rows.push(cells.slice(0, 5).map((c) => c === '#'));
            }
          }
          while (rows.length < 5) rows.push([false, false, false, false, false]);
          out.push({ id: uid(), type: 'show_leds', params: { ledMatrix: rows.slice(0, 5) } });
          continue;
        }

        // for index in range(...):
        const forMatch = trimmed.match(/^for\s+\w+\s+in\s+range\(\s*(.+?)\s*\)\s*:$/);
        if (forMatch) {
          idx++;
          const countArg = forMatch[1].trim();
          const children = parsePyBlock(indent + 1);
          out.push({
            id: uid(),
            type: 'repeat_times',
            params:
              countArg === 'N'
                ? { useVarAsCount: true, number: 4 }
                : { useVarAsCount: false, number: Math.max(1, Number(countArg) || 4) },
            children,
          });
          continue;
        }

        // if / elif / else chain
        const ifMatch = trimmed.match(/^if\s+(.+?)\s*:$/);
        if (ifMatch) {
          const buildIfChain = (condText: string, baseIndent: number): MicrobitBlock => {
            const parsedCond = parseConditionExpr(condText);
            idx++;
            const thenChildren = parsePyBlock(baseIndent + 1);
            let elseChildren: MicrobitBlock[] = [];
            while (idx < rawLines.length && (!rawLines[idx].trim() || rawLines[idx].trim().startsWith('#'))) {
              idx++;
            }
            if (idx < rawLines.length && getIndent(rawLines[idx]) === baseIndent) {
              const nextTrimmed = rawLines[idx].trim();
              const elifMatch = nextTrimmed.match(/^elif\s+(.+?)\s*:$/);
              if (elifMatch) {
                elseChildren = [buildIfChain(elifMatch[1], baseIndent)];
              } else if (/^else\s*:$/.test(nextTrimmed)) {
                idx++;
                elseChildren = parsePyBlock(baseIndent + 1);
              }
            }
            return {
              id: uid(),
              type: 'if_condition',
              params: parsedCond,
              children: thenChildren,
              elseChildren,
            };
          };
          out.push(buildIfChain(ifMatch[1], indent));
          continue;
        }

        if (/^(?:elif\s+.+|else)\s*:$/.test(trimmed)) {
          break;
        }

        const stmt = parseSimpleStatementLine(trimmed, uid);
        if (stmt) {
          // Avoid duplicating default header `N = 0` at start if nothing changes? Keep if explicitly written outside header
          out.push(stmt);
        } else {
          warnings.push(`سطر غير معروف: ${trimmed}`);
        }
        idx++;
      }
      return out;
    };

    while (idx < rawLines.length) {
      const line = rawLines[idx];
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) {
        idx++;
        continue;
      }

      const defMatch = trimmed.match(/^def\s+(\w+)\(\)\s*:$/);
      if (defMatch) {
        const fnName = defMatch[1];
        idx++;
        fnBodies[fnName] = parsePyBlock(getIndent(line) + 1);
        continue;
      }

      let reg = trimmed.match(/^basic\.forever\(\s*(\w+)\s*\)$/);
      if (reg) {
        roots.push({ id: uid(), type: 'forever', children: fnBodies[reg[1]] ?? [] });
        idx++;
        continue;
      }
      reg = trimmed.match(/^input\.on_button_pressed\(\s*Button\.(A|B|AB)\s*,\s*(\w+)\s*\)$/);
      if (reg) {
        const type =
          reg[1] === 'A' ? 'on_button_a' : reg[1] === 'B' ? 'on_button_b' : 'on_button_ab';
        roots.push({ id: uid(), type, children: fnBodies[reg[2]] ?? [] });
        idx++;
        continue;
      }
      reg = trimmed.match(/^input\.on_gesture\(\s*Gesture\.SHAKE\s*,\s*(\w+)\s*\)$/);
      if (reg) {
        roots.push({ id: uid(), type: 'on_shake', children: fnBodies[reg[1]] ?? [] });
        idx++;
        continue;
      }

      // Skip default leading `N = 0` if followed by other roots and not explicitly needed unless standalone
      if (trimmed === 'N = 0' && onStartChildren.length === 0) {
        idx++;
        continue;
      }

      const topStmts = parsePyBlock(0);
      onStartChildren.push(...topStmts);
    }
  } else {
    // JavaScript / TypeScript parser
    let idx = 0;

    const parseJsBlock = (): MicrobitBlock[] => {
      const out: MicrobitBlock[] = [];
      while (idx < rawLines.length) {
        const trimmed = rawLines[idx].trim();
        if (!trimmed || trimmed.startsWith('//')) {
          idx++;
          continue;
        }
        if (trimmed === '}' || trimmed === '})' || trimmed === '});' || trimmed.startsWith('} else')) {
          break;
        }

        // basic.showLeds(`...`)
        if (/^basic\.showLeds\(\s*`/.test(trimmed)) {
          idx++;
          const rows: boolean[][] = [];
          while (idx < rawLines.length) {
            const ledLine = rawLines[idx].trim();
            idx++;
            if (ledLine.includes('`')) break;
            const cells = ledLine.split(/\s+/).filter((c) => c === '#' || c === '.');
            if (cells.length >= 5) {
              rows.push(cells.slice(0, 5).map((c) => c === '#'));
            }
          }
          while (rows.length < 5) rows.push([false, false, false, false, false]);
          out.push({ id: uid(), type: 'show_leds', params: { ledMatrix: rows.slice(0, 5) } });
          continue;
        }

        // for (let index = 0; index < X; index++) {
        const forMatch = trimmed.match(/^for\s*\([^;]*;\s*\w+\s*<\s*(.+?)\s*;[^)]*\)\s*\{$/);
        if (forMatch) {
          idx++;
          const countArg = forMatch[1].trim();
          const children = parseJsBlock();
          if (idx < rawLines.length && rawLines[idx].trim().startsWith('}')) idx++;
          out.push({
            id: uid(),
            type: 'repeat_times',
            params:
              countArg === 'N'
                ? { useVarAsCount: true, number: 4 }
                : { useVarAsCount: false, number: Math.max(1, Number(countArg) || 4) },
            children,
          });
          continue;
        }

        // if (...) { ... } else if / else { ... }
        const ifMatch = trimmed.match(/^if\s*\((.+)\)\s*\{$/);
        if (ifMatch) {
          const parseJsIf = (condText: string): MicrobitBlock => {
            const parsedCond = parseConditionExpr(condText);
            idx++;
            const thenChildren = parseJsBlock();
            let elseChildren: MicrobitBlock[] = [];
            if (idx < rawLines.length) {
              const closeLine = rawLines[idx].trim();
              const inlineElseIf = closeLine.match(/^\}\s*else\s+if\s*\((.+)\)\s*\{$/);
              if (inlineElseIf) {
                elseChildren = [parseJsIf(inlineElseIf[1])];
              } else if (/^\}\s*else\s*\{$/.test(closeLine)) {
                idx++;
                elseChildren = parseJsBlock();
                if (idx < rawLines.length && rawLines[idx].trim() === '}') idx++;
              } else if (closeLine === '}') {
                idx++;
                const nextTrimmed = idx < rawLines.length ? rawLines[idx].trim() : '';
                const nextElseIf = nextTrimmed.match(/^else\s+if\s*\((.+)\)\s*\{$/);
                if (nextElseIf) {
                  elseChildren = [parseJsIf(nextElseIf[1])];
                } else if (/^else\s*\{$/.test(nextTrimmed)) {
                  idx++;
                  elseChildren = parseJsBlock();
                  if (idx < rawLines.length && rawLines[idx].trim() === '}') idx++;
                }
              }
            }
            return {
              id: uid(),
              type: 'if_condition',
              params: parsedCond,
              children: thenChildren,
              elseChildren,
            };
          };
          out.push(parseJsIf(ifMatch[1]));
          continue;
        }

        const stmt = parseSimpleStatementLine(trimmed, uid);
        if (stmt) {
          out.push(stmt);
        } else {
          warnings.push(`سطر غير معروف: ${trimmed}`);
        }
        idx++;
      }
      return out;
    };

    while (idx < rawLines.length) {
      const trimmed = rawLines[idx].trim();
      if (!trimmed || trimmed.startsWith('//')) {
        idx++;
        continue;
      }
      if (trimmed === 'let N = 0;' && onStartChildren.length === 0) {
        idx++;
        continue;
      }

      if (/^basic\.forever\(\s*function\s*\(\)\s*\{$/.test(trimmed)) {
        idx++;
        const children = parseJsBlock();
        if (idx < rawLines.length && rawLines[idx].trim().startsWith('}')) idx++;
        roots.push({ id: uid(), type: 'forever', children });
        continue;
      }

      const btnMatch = trimmed.match(/^input\.onButtonPressed\(\s*Button\.(A|B|AB)\s*,\s*function\s*\(\)\s*\{$/);
      if (btnMatch) {
        idx++;
        const children = parseJsBlock();
        if (idx < rawLines.length && rawLines[idx].trim().startsWith('}')) idx++;
        const type =
          btnMatch[1] === 'A'
            ? 'on_button_a'
            : btnMatch[1] === 'B'
              ? 'on_button_b'
              : 'on_button_ab';
        roots.push({ id: uid(), type, children });
        continue;
      }

      if (/^input\.onGesture\(\s*Gesture\.Shake\s*,\s*function\s*\(\)\s*\{$/.test(trimmed)) {
        idx++;
        const children = parseJsBlock();
        if (idx < rawLines.length && rawLines[idx].trim().startsWith('}')) idx++;
        roots.push({ id: uid(), type: 'on_shake', children });
        continue;
      }

      const stmt = parseSimpleStatementLine(trimmed, uid);
      if (stmt) {
        onStartChildren.push(stmt);
        idx++;
        continue;
      }

      // Single-line for/if at top-level
      if (/^(?:for|if)\b/.test(trimmed) || /^basic\.showLeds\(/.test(trimmed)) {
        onStartChildren.push(...parseJsBlock());
        continue;
      }

      warnings.push(`سطر غير معروف: ${trimmed}`);
      idx++;
    }
  }

  const finalBlocks: MicrobitBlock[] = [];
  if (onStartChildren.length > 0) {
    finalBlocks.push({ id: uid(), type: 'on_start', children: onStartChildren });
  }
  finalBlocks.push(...roots);

  return {
    blocks: finalBlocks.length > 0 ? finalBlocks : [{ id: uid(), type: 'on_start', children: [] }],
    warnings,
  };
}
