import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Blocks,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  BlockType,
  CompareOperator,
  CurriculumUnit,
  LessonExample,
  MicrobitBlock,
  MicrobitHardwareState,
  MicrobitIconId,
  MicrobitSensors,
  ValueSource,
} from '../types';
import {
  ICON_LABELS_AR,
  LETTER_A_MATRIX,
  LETTER_B_MATRIX,
  blocksToJavaScript,
  createEmptyGrid,
  parseMakeCodeSourceToBlocks,
} from '../utils/microbitEngine';
import { MicrobitBoardSimulator } from './MicrobitBoardSimulator';

interface MakeCodePanelProps {
  unit: CurriculumUnit;
  blocks: MicrobitBlock[];
  currentPythonCode: string;
  hardware: MicrobitHardwareState;
  sensors: MicrobitSensors;
  soundEnabled: boolean;
  onChangeBlocks: (next: MicrobitBlock[]) => void;
  onResetToStarter: () => void;
  onApplyBlocksAndRun: (nextBlocks: MicrobitBlock[]) => void;
  onToggleSound: () => void;
  onSensorsChange: (next: MicrobitSensors) => void;
  onRunStart: () => void;
  onPressA: () => void;
  onPressB: () => void;
  onPressAB: () => void;
  onShake: () => void;
  onReset: () => void;
}

type MakeCodeMode = 'blocks' | 'python' | 'javascript';
type CategoryId = 'basic' | 'input' | 'music' | 'led' | 'loops' | 'logic' | 'variables' | 'game';

interface DrawerItem {
  id: string;
  category: CategoryId;
  ar: string;
  en: string;
  isRoot?: boolean;
  createBlock: () => MicrobitBlock;
}

const uid = () => `mk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

const CATEGORIES: {
  id: CategoryId;
  ar: string;
  en: string;
  colorHex: string;
  badgeClass: string;
  blockClass: string;
}[] = [
  {
    id: 'basic',
    ar: 'أساسي',
    en: 'Basic',
    colorHex: '#0284c7',
    badgeClass: 'bg-sky-600 text-white',
    blockClass: 'border-sky-500 bg-sky-600 text-white',
  },
  {
    id: 'input',
    ar: 'إدخال',
    en: 'Input',
    colorHex: '#a21caf',
    badgeClass: 'bg-fuchsia-700 text-white',
    blockClass: 'border-fuchsia-600 bg-fuchsia-700 text-white',
  },
  {
    id: 'music',
    ar: 'موسيقى',
    en: 'Music',
    colorHex: '#e11d48',
    badgeClass: 'bg-rose-600 text-white',
    blockClass: 'border-rose-500 bg-rose-600 text-white',
  },
  {
    id: 'led',
    ar: 'مصابيح LED',
    en: 'Led',
    colorHex: '#4338ca',
    badgeClass: 'bg-indigo-700 text-white',
    blockClass: 'border-indigo-600 bg-indigo-700 text-white',
  },
  {
    id: 'loops',
    ar: 'حلقات',
    en: 'Loops',
    colorHex: '#15803d',
    badgeClass: 'bg-emerald-700 text-white',
    blockClass: 'border-emerald-600 bg-emerald-700 text-white',
  },
  {
    id: 'logic',
    ar: 'منطق',
    en: 'Logic',
    colorHex: '#0f766e',
    badgeClass: 'bg-teal-700 text-white',
    blockClass: 'border-teal-600 bg-teal-700 text-white',
  },
  {
    id: 'variables',
    ar: 'متغيرات',
    en: 'Variables',
    colorHex: '#c2410c',
    badgeClass: 'bg-orange-700 text-white',
    blockClass: 'border-orange-600 bg-orange-700 text-white',
  },
  {
    id: 'game',
    ar: 'ألعاب',
    en: 'Game',
    colorHex: '#6d28d9',
    badgeClass: 'bg-violet-700 text-white',
    blockClass: 'border-violet-600 bg-violet-700 text-white',
  },
];

const DRAWER_ITEMS: DrawerItem[] = [
  // Basic
  {
    id: 'b-on-start',
    category: 'basic',
    ar: 'عند البدء (on start)',
    en: 'on start',
    isRoot: true,
    createBlock: () => ({ id: uid(), type: 'on_start', children: [] }),
  },
  {
    id: 'b-forever',
    category: 'basic',
    ar: 'باستمرار (forever)',
    en: 'forever',
    isRoot: true,
    createBlock: () => ({ id: uid(), type: 'forever', children: [] }),
  },
  {
    id: 'b-show-string',
    category: 'basic',
    ar: 'إظهار نص "Hello KSA"',
    en: 'show string "Hello KSA"',
    createBlock: () => ({ id: uid(), type: 'show_string', params: { text: 'Hello KSA' } }),
  },
  {
    id: 'b-show-icon',
    category: 'basic',
    ar: 'إظهار رمز قلب ♥',
    en: 'show icon Heart',
    createBlock: () => ({ id: uid(), type: 'show_icon', params: { icon: 'heart' } }),
  },
  {
    id: 'b-show-leds',
    category: 'basic',
    ar: 'إظهار مصفوفة LED (5×5)',
    en: 'show leds (5×5)',
    createBlock: () => ({
      id: uid(),
      type: 'show_leds',
      params: { ledMatrix: LETTER_A_MATRIX.map((r) => [...r]) },
    }),
  },
  {
    id: 'b-show-number',
    category: 'basic',
    ar: 'إظهار رقم 5',
    en: 'show number 5',
    createBlock: () => ({
      id: uid(),
      type: 'show_value',
      params: { valueSource: 'literal', number: 5 },
    }),
  },
  {
    id: 'b-clear',
    category: 'basic',
    ar: 'مسح الشاشة (clear screen)',
    en: 'clear screen',
    createBlock: () => ({ id: uid(), type: 'clear_screen' }),
  },
  {
    id: 'b-pause',
    category: 'basic',
    ar: 'انتظار 500 مللي ثانية',
    en: 'pause (ms) 500',
    createBlock: () => ({ id: uid(), type: 'pause_ms', params: { ms: 500 } }),
  },

  // Input
  {
    id: 'i-btn-a',
    category: 'input',
    ar: 'عند الضغط على زر A',
    en: 'on button A pressed',
    isRoot: true,
    createBlock: () => ({ id: uid(), type: 'on_button_a', children: [] }),
  },
  {
    id: 'i-btn-b',
    category: 'input',
    ar: 'عند الضغط على زر B',
    en: 'on button B pressed',
    isRoot: true,
    createBlock: () => ({ id: uid(), type: 'on_button_b', children: [] }),
  },
  {
    id: 'i-btn-ab',
    category: 'input',
    ar: 'عند الضغط على A+B',
    en: 'on button A+B pressed',
    isRoot: true,
    createBlock: () => ({ id: uid(), type: 'on_button_ab', children: [] }),
  },
  {
    id: 'i-shake',
    category: 'input',
    ar: 'عند الهز (on shake)',
    en: 'on shake',
    isRoot: true,
    createBlock: () => ({ id: uid(), type: 'on_shake', children: [] }),
  },
  {
    id: 'i-temp',
    category: 'input',
    ar: 'عرض درجة الحرارة (°C)',
    en: 'show temperature (°C)',
    createBlock: () => ({ id: uid(), type: 'show_value', params: { valueSource: 'temperature' } }),
  },
  {
    id: 'i-light',
    category: 'input',
    ar: 'عرض شدة الإضاءة',
    en: 'show light level',
    createBlock: () => ({ id: uid(), type: 'show_value', params: { valueSource: 'light' } }),
  },
  {
    id: 'i-compass',
    category: 'input',
    ar: 'عرض اتجاه البوصلة',
    en: 'show compass heading',
    createBlock: () => ({ id: uid(), type: 'show_value', params: { valueSource: 'compass' } }),
  },

  // Music
  {
    id: 'm-tone-523',
    category: 'music',
    ar: 'تشغيل نغمة تأكيد (523Hz)',
    en: 'play tone Middle C (523Hz)',
    createBlock: () => ({
      id: uid(),
      type: 'play_tone',
      params: { toneHz: 523, toneLabel: 'نغمة تأكيد لطيفة (523Hz)' },
    }),
  },
  {
    id: 'm-tone-880',
    category: 'music',
    ar: 'تشغيل نغمة تنبيه (880Hz)',
    en: 'play tone High A (880Hz)',
    createBlock: () => ({
      id: uid(),
      type: 'play_tone',
      params: { toneHz: 880, toneLabel: 'نغمة تنبيه عالية (880Hz)' },
    }),
  },
  {
    id: 'm-tone-392',
    category: 'music',
    ar: 'تشغيل نغمة هادئة (392Hz)',
    en: 'play tone Low G (392Hz)',
    createBlock: () => ({
      id: uid(),
      type: 'play_tone',
      params: { toneHz: 392, toneLabel: 'نغمة هادئة (392Hz)' },
    }),
  },

  // LED
  {
    id: 'l-plot',
    category: 'led',
    ar: 'إضاءة نقطة plot(x, y)',
    en: 'plot x 2 y 2',
    createBlock: () => ({ id: uid(), type: 'plot_led', params: { x: 2, y: 2 } }),
  },
  {
    id: 'l-leds',
    category: 'led',
    ar: 'رسم مصفوفة LED (5×5)',
    en: 'show leds grid',
    createBlock: () => ({
      id: uid(),
      type: 'show_leds',
      params: { ledMatrix: LETTER_B_MATRIX.map((r) => [...r]) },
    }),
  },

  // Loops
  {
    id: 'lp-repeat',
    category: 'loops',
    ar: 'تكرار (repeat 4 times)',
    en: 'repeat 4 times',
    createBlock: () => ({
      id: uid(),
      type: 'repeat_times',
      params: { number: 4, useVarAsCount: false },
      children: [],
    }),
  },
  {
    id: 'lp-index-sq',
    category: 'loops',
    ar: 'عرض مربع رقم التكرار (index+1)²',
    en: 'show (index + 1) ** 2',
    createBlock: () => ({
      id: uid(),
      type: 'show_value',
      params: { valueSource: 'loop_index_squared' },
    }),
  },

  // Logic
  {
    id: 'lg-if-temp',
    category: 'logic',
    ar: 'إذا كانت الحرارة >= 30 / وإلا',
    en: 'if temperature >= 30 then / else',
    createBlock: () => ({
      id: uid(),
      type: 'if_condition',
      params: { valueSource: 'temperature', operator: '>=', number: 30 },
      children: [],
      elseChildren: [],
    }),
  },
  {
    id: 'lg-if-light',
    category: 'logic',
    ar: 'إذا كانت الإضاءة < 50 / وإلا',
    en: 'if light level < 50 then / else',
    createBlock: () => ({
      id: uid(),
      type: 'if_condition',
      params: { valueSource: 'light', operator: '<', number: 50 },
      children: [],
      elseChildren: [],
    }),
  },

  // Variables
  {
    id: 'v-set',
    category: 'variables',
    ar: 'ضبط المتغير N إلى 0',
    en: 'set N to 0',
    createBlock: () => ({ id: uid(), type: 'set_var', params: { number: 0 } }),
  },
  {
    id: 'v-change',
    category: 'variables',
    ar: 'تغيير المتغير N بمقدار 1',
    en: 'change N by 1',
    createBlock: () => ({ id: uid(), type: 'change_var', params: { number: 1 } }),
  },
  {
    id: 'v-show',
    category: 'variables',
    ar: 'إظهار قيمة المتغير N',
    en: 'show number N',
    createBlock: () => ({ id: uid(), type: 'show_value', params: { valueSource: 'counter' } }),
  },
  {
    id: 'v-show-sq',
    category: 'variables',
    ar: 'إظهار مربع المتغير (N²)',
    en: 'show number N * N',
    createBlock: () => ({
      id: uid(),
      type: 'show_value',
      params: { valueSource: 'counter_squared' },
    }),
  },

  // Game
  {
    id: 'g-create',
    category: 'game',
    ar: 'إنشاء كائن (player) عند (4, 2)',
    en: 'create sprite at x: 4 y: 2',
    createBlock: () => ({ id: uid(), type: 'create_sprite', params: { x: 4, y: 2 } }),
  },
  {
    id: 'g-move',
    category: 'game',
    ar: 'تحريك الكائن بمقدار -1',
    en: 'sprite move by -1',
    createBlock: () => ({ id: uid(), type: 'move_sprite', params: { number: -1 } }),
  },
  {
    id: 'g-random',
    category: 'game',
    ar: 'رقم عشوائي بين 1 و 9',
    en: 'pick random 1 to 9',
    createBlock: () => ({ id: uid(), type: 'show_random', params: { min: 1, max: 9 } }),
  },
];

function getBlockCategory(type: BlockType): CategoryId {
  switch (type) {
    case 'on_start':
    case 'forever':
    case 'show_string':
    case 'show_icon':
    case 'show_value':
    case 'clear_screen':
    case 'pause_ms':
      return 'basic';
    case 'on_button_a':
    case 'on_button_b':
    case 'on_button_ab':
    case 'on_shake':
      return 'input';
    case 'play_tone':
      return 'music';
    case 'show_leds':
    case 'plot_led':
      return 'led';
    case 'repeat_times':
      return 'loops';
    case 'if_condition':
      return 'logic';
    case 'set_var':
    case 'change_var':
      return 'variables';
    case 'create_sprite':
    case 'move_sprite':
    case 'show_random':
      return 'game';
  }
}

const ROOT_LABELS: Record<string, { ar: string; en: string }> = {
  on_start: { ar: 'عند البدء', en: 'on start' },
  forever: { ar: 'باستمرار', en: 'forever' },
  on_button_a: { ar: 'عند الضغط على زر A', en: 'on button A pressed' },
  on_button_b: { ar: 'عند الضغط على زر B', en: 'on button B pressed' },
  on_button_ab: { ar: 'عند الضغط على زر A+B', en: 'on button A+B pressed' },
  on_shake: { ar: 'عند الهز', en: 'on shake' },
};

export const MakeCodePanel: React.FC<MakeCodePanelProps> = ({
  unit,
  blocks,
  currentPythonCode,
  hardware,
  sensors,
  soundEnabled,
  onChangeBlocks,
  onResetToStarter,
  onApplyBlocksAndRun,
  onToggleSound,
  onSensorsChange,
  onRunStart,
  onPressA,
  onPressB,
  onPressAB,
  onShake,
  onReset,
}) => {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [mode, setMode] = useState<MakeCodeMode>('blocks');
  const [selectedCategoryId, setSelectedCategoryId] = useState<CategoryId>('basic');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const javascriptCode = useMemo(() => blocksToJavaScript(blocks), [blocks]);

  const [pythonDraft, setPythonDraft] = useState<string>(currentPythonCode);
  const [jsDraft, setJsDraft] = useState<string>(javascriptCode);
  const [codeStatus, setCodeStatus] = useState<{
    type: 'ok' | 'warn';
    message: string;
  } | null>(null);

  useEffect(() => {
    setPythonDraft(currentPythonCode);
  }, [currentPythonCode]);

  useEffect(() => {
    setJsDraft(javascriptCode);
  }, [javascriptCode]);

  const [target, setTarget] = useState<{
    containerId: string;
    branch: 'children' | 'elseChildren';
    label: string;
  }>(() => {
    const first = blocks[0];
    return {
      containerId: first?.id ?? '',
      branch: 'children',
      label: first ? ROOT_LABELS[first.type]?.ar ?? 'عند البدء' : 'عند البدء',
    };
  });

  function containsContainer(block: MicrobitBlock, id: string): boolean {
    if (block.id === id) return true;
    if (block.children?.some((c) => containsContainer(c, id))) return true;
    if (block.elseChildren?.some((c) => containsContainer(c, id))) return true;
    return false;
  }

  const validTargetId = blocks.some((b) => containsContainer(b, target.containerId))
    ? target.containerId
    : blocks[0]?.id ?? '';

  const updateTree = (
    list: MicrobitBlock[],
    fn: (b: MicrobitBlock) => MicrobitBlock | null
  ): MicrobitBlock[] => {
    const next: MicrobitBlock[] = [];
    for (const item of list) {
      const updated = fn(item);
      if (!updated) continue;
      next.push({
        ...updated,
        children: updated.children ? updateTree(updated.children, fn) : undefined,
        elseChildren: updated.elseChildren ? updateTree(updated.elseChildren, fn) : undefined,
      });
    }
    return next;
  };

  const handleInsertDrawerItem = (item: DrawerItem) => {
    const created = item.createBlock();
    if (item.isRoot) {
      const existing = blocks.find((b) => b.type === created.type);
      if (existing) {
        setTarget({
          containerId: existing.id,
          branch: 'children',
          label: lang === 'ar' ? ROOT_LABELS[existing.type]?.ar ?? existing.type : ROOT_LABELS[existing.type]?.en ?? existing.type,
        });
        return;
      }
      onChangeBlocks([...blocks, created]);
      setTarget({
        containerId: created.id,
        branch: 'children',
        label: lang === 'ar' ? item.ar : item.en,
      });
      return;
    }

    if (!validTargetId) {
      const root: MicrobitBlock = { id: uid(), type: 'on_start', children: [created] };
      onChangeBlocks([root]);
      setTarget({
        containerId: root.id,
        branch: 'children',
        label: lang === 'ar' ? 'عند البدء' : 'on start',
      });
      return;
    }

    const next = updateTree(blocks, (b) => {
      if (b.id !== validTargetId) return b;
      if (target.branch === 'elseChildren') {
        return { ...b, elseChildren: [...(b.elseChildren ?? []), created] };
      }
      return { ...b, children: [...(b.children ?? []), created] };
    });
    onChangeBlocks(next);
  };

  const handleDeleteBlock = (id: string) => {
    onChangeBlocks(updateTree(blocks, (b) => (b.id === id ? null : b)));
  };

  const handleUpdateParams = (id: string, patch: Partial<NonNullable<MicrobitBlock['params']>>) => {
    onChangeBlocks(
      updateTree(blocks, (b) => (b.id === id ? { ...b, params: { ...b.params, ...patch } } : b))
    );
  };

  const handleMoveInList = (
    parentId: string,
    branch: 'children' | 'elseChildren',
    index: number,
    direction: -1 | 1
  ) => {
    onChangeBlocks(
      updateTree(blocks, (b) => {
        if (b.id !== parentId) return b;
        const arr = [...(b[branch] ?? [])];
        const targetIdx = index + direction;
        if (targetIdx < 0 || targetIdx >= arr.length) return b;
        const [item] = arr.splice(index, 1);
        arr.splice(targetIdx, 0, item);
        return { ...b, [branch]: arr };
      })
    );
  };

  const handleApplyAndRunCode = (sourceLang: 'python' | 'javascript') => {
    const source = sourceLang === 'python' ? pythonDraft : jsDraft;
    const { blocks: parsed, warnings } = parseMakeCodeSourceToBlocks(source, sourceLang);
    onApplyBlocksAndRun(parsed);
    if (warnings.length > 0) {
      setCodeStatus({
        type: 'warn',
        message: `تم تشغيل الأوامر المعروفة في المحاكي. ملاحظة حول: ${warnings[0]}`,
      });
    } else {
      setCodeStatus({
        type: 'ok',
        message: 'تم تطبيق الكود ومزامنته مع اللبنات وتشغيله على المايكروبت بنجاح.',
      });
    }
  };

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard blocked safely
    }
  };

  const handleDownloadProgram = () => {
    const isJs = mode === 'javascript';
    const content = isJs ? jsDraft : pythonDraft;
    const ext = isJs ? 'ts' : 'py';
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `makecode-${unit.id}.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const externalMakecodeUrl =
    lang === 'ar' ? 'https://makecode.microbit.org/?lang=ar' : 'https://makecode.microbit.org/';

  const activeCategory = CATEGORIES.find((c) => c.id === selectedCategoryId) ?? CATEGORIES[0];
  const drawerBlocks = DRAWER_ITEMS.filter((d) => d.category === selectedCategoryId);

  const insertCodeSnippet = (snippet: string) => {
    if (mode === 'python') {
      setPythonDraft((prev) => `${prev.trimEnd()}\n${snippet}\n`);
    } else if (mode === 'javascript') {
      setJsDraft((prev) => `${prev.trimEnd()}\n${snippet}\n`);
    }
  };

  const renderMakeCodeBlock = (
    block: MicrobitBlock,
    parentId: string,
    branch: 'children' | 'elseChildren',
    index: number,
    siblingsCount: number
  ) => {
    const cat = getBlockCategory(block.type);
    const catStyle = CATEGORIES.find((c) => c.id === cat) ?? CATEGORIES[0];
    const isThenTarget = validTargetId === block.id && target.branch === 'children';
    const isElseTarget = validTargetId === block.id && target.branch === 'elseChildren';

    return (
      <div
        key={block.id}
        className="rounded-lg border-r-4 border border-slate-200 bg-white p-2.5 shadow-xs space-y-2"
        style={{ borderRightColor: catStyle.colorHex }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-900">
            <span
              className="inline-block h-2.5 w-2.5 rounded-sm shrink-0"
              style={{ backgroundColor: catStyle.colorHex }}
              aria-hidden="true"
            />

            {block.type === 'show_string' && (
              <>
                <span>{lang === 'ar' ? 'إظهار نص' : 'show string'}</span>
                <input
                  type="text"
                  aria-label="نص MakeCode"
                  value={block.params?.text ?? ''}
                  onChange={(e) => handleUpdateParams(block.id, { text: e.target.value })}
                  className="w-40 rounded border border-slate-300 bg-sky-50 px-2 py-1 text-xs font-mono text-slate-900"
                />
              </>
            )}

            {block.type === 'show_icon' && (
              <>
                <span>{lang === 'ar' ? 'إظهار رمز' : 'show icon'}</span>
                <select
                  aria-label="رمز MakeCode"
                  value={block.params?.icon ?? 'heart'}
                  onChange={(e) =>
                    handleUpdateParams(block.id, { icon: e.target.value as MicrobitIconId })
                  }
                  className="rounded border border-slate-300 bg-sky-50 px-2 py-1 text-xs text-slate-900"
                >
                  {Object.entries(ICON_LABELS_AR).map(([val, lbl]) => (
                    <option key={val} value={val}>
                      {lbl}
                    </option>
                  ))}
                </select>
              </>
            )}

            {block.type === 'show_leds' && (
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span>{lang === 'ar' ? 'مصفوفة LED (5×5)' : 'show leds'}</span>
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateParams(block.id, {
                        ledMatrix: createEmptyGrid(),
                      })
                    }
                    className="rounded border border-slate-300 bg-slate-50 px-2 py-0.5 text-[11px] hover:bg-slate-100"
                  >
                    {lang === 'ar' ? 'مسح الشبكة' : 'Clear'}
                  </button>
                </div>
                <div dir="ltr" className="inline-grid grid-cols-5 gap-1 rounded-md bg-slate-900 p-1.5">
                  {(block.params?.ledMatrix ?? LETTER_A_MATRIX).map((row, rIdx) =>
                    row.map((lit, cIdx) => (
                      <button
                        key={`${rIdx}-${cIdx}`}
                        type="button"
                        aria-label={`LED ${rIdx + 1}-${cIdx + 1}`}
                        onClick={() => {
                          const nextGrid = (block.params?.ledMatrix ?? LETTER_A_MATRIX).map((r) => [
                            ...r,
                          ]);
                          nextGrid[rIdx][cIdx] = !nextGrid[rIdx][cIdx];
                          handleUpdateParams(block.id, { ledMatrix: nextGrid });
                        }}
                        className={`h-3.5 w-3.5 rounded-sm ${
                          lit ? 'bg-rose-500' : 'bg-slate-700 hover:bg-slate-600'
                        }`}
                      />
                    ))
                  )}
                </div>
              </div>
            )}

            {block.type === 'show_value' && (
              <>
                <span>{lang === 'ar' ? 'إظهار رقم' : 'show number'}</span>
                <select
                  aria-label="مصدر الرقم"
                  value={block.params?.valueSource ?? 'counter'}
                  onChange={(e) =>
                    handleUpdateParams(block.id, { valueSource: e.target.value as ValueSource })
                  }
                  className="rounded border border-slate-300 bg-sky-50 px-2 py-1 text-xs"
                >
                  <option value="literal">رقم ثابت</option>
                  <option value="counter">المتغير N</option>
                  <option value="counter_squared">مربع N (N²)</option>
                  <option value="loop_index">عداد الحلقة (index)</option>
                  <option value="loop_index_squared">مربع الدورة (index+1)²</option>
                  <option value="temperature">درجة الحرارة</option>
                  <option value="light">شدة الإضاءة</option>
                  <option value="compass">زاوية البوصلة</option>
                </select>
                {block.params?.valueSource === 'literal' && (
                  <input
                    type="number"
                    value={block.params?.number ?? 0}
                    onChange={(e) => handleUpdateParams(block.id, { number: Number(e.target.value) })}
                    className="w-16 rounded border border-slate-300 px-2 py-1 text-xs font-mono"
                  />
                )}
              </>
            )}

            {block.type === 'show_random' && (
              <div className="flex items-center gap-1.5">
                <span>{lang === 'ar' ? 'عشوائي من' : 'pick random'}</span>
                <input
                  type="number"
                  value={block.params?.min ?? 1}
                  onChange={(e) => handleUpdateParams(block.id, { min: Number(e.target.value) })}
                  className="w-12 rounded border border-slate-300 px-1.5 py-0.5 text-xs font-mono"
                />
                <span>{lang === 'ar' ? 'إلى' : 'to'}</span>
                <input
                  type="number"
                  value={block.params?.max ?? 9}
                  onChange={(e) => handleUpdateParams(block.id, { max: Number(e.target.value) })}
                  className="w-12 rounded border border-slate-300 px-1.5 py-0.5 text-xs font-mono"
                />
              </div>
            )}

            {block.type === 'clear_screen' && (
              <span>{lang === 'ar' ? 'مسح الشاشة' : 'clear screen'}</span>
            )}

            {block.type === 'pause_ms' && (
              <div className="flex items-center gap-1.5">
                <span>{lang === 'ar' ? 'انتظار (ms)' : 'pause (ms)'}</span>
                <input
                  type="number"
                  min={100}
                  max={2000}
                  step={100}
                  value={block.params?.ms ?? 400}
                  onChange={(e) => handleUpdateParams(block.id, { ms: Number(e.target.value) })}
                  className="w-16 rounded border border-slate-300 px-1.5 py-0.5 text-xs font-mono"
                />
              </div>
            )}

            {block.type === 'plot_led' && (
              <div className="flex items-center gap-1.5">
                <span>plot x:</span>
                <input
                  type="number"
                  min={0}
                  max={4}
                  value={block.params?.x ?? 2}
                  onChange={(e) => handleUpdateParams(block.id, { x: Number(e.target.value) })}
                  className="w-11 rounded border border-slate-300 px-1 py-0.5 text-xs font-mono"
                />
                <span>y:</span>
                <input
                  type="number"
                  min={0}
                  max={4}
                  value={block.params?.y ?? 2}
                  onChange={(e) => handleUpdateParams(block.id, { y: Number(e.target.value) })}
                  className="w-11 rounded border border-slate-300 px-1 py-0.5 text-xs font-mono"
                />
              </div>
            )}

            {block.type === 'create_sprite' && (
              <div className="flex items-center gap-1.5">
                <span>{lang === 'ar' ? 'إنشاء كائن x:' : 'create sprite x:'}</span>
                <input
                  type="number"
                  min={0}
                  max={4}
                  value={block.params?.x ?? 4}
                  onChange={(e) => handleUpdateParams(block.id, { x: Number(e.target.value) })}
                  className="w-11 rounded border border-slate-300 px-1 py-0.5 text-xs font-mono"
                />
                <span>y:</span>
                <input
                  type="number"
                  min={0}
                  max={4}
                  value={block.params?.y ?? 2}
                  onChange={(e) => handleUpdateParams(block.id, { y: Number(e.target.value) })}
                  className="w-11 rounded border border-slate-300 px-1 py-0.5 text-xs font-mono"
                />
              </div>
            )}

            {block.type === 'move_sprite' && (
              <div className="flex items-center gap-1.5">
                <span>{lang === 'ar' ? 'تحريك الكائن بمقدار:' : 'sprite move by:'}</span>
                <input
                  type="number"
                  min={-4}
                  max={4}
                  value={block.params?.number ?? -1}
                  onChange={(e) => handleUpdateParams(block.id, { number: Number(e.target.value) })}
                  className="w-12 rounded border border-slate-300 px-1 py-0.5 text-xs font-mono"
                />
              </div>
            )}

            {block.type === 'set_var' && (
              <div className="flex items-center gap-1.5">
                <span>{lang === 'ar' ? 'ضبط N =' : 'set N to'}</span>
                <input
                  type="number"
                  value={block.params?.number ?? 0}
                  onChange={(e) => handleUpdateParams(block.id, { number: Number(e.target.value) })}
                  className="w-14 rounded border border-slate-300 px-1.5 py-0.5 text-xs font-mono"
                />
              </div>
            )}

            {block.type === 'change_var' && (
              <div className="flex items-center gap-1.5">
                <span>{lang === 'ar' ? 'تغيير N بمقدار' : 'change N by'}</span>
                <input
                  type="number"
                  value={block.params?.number ?? 1}
                  onChange={(e) => handleUpdateParams(block.id, { number: Number(e.target.value) })}
                  className="w-14 rounded border border-slate-300 px-1.5 py-0.5 text-xs font-mono"
                />
              </div>
            )}

            {block.type === 'play_tone' && (
              <>
                <span>{lang === 'ar' ? 'نغمة' : 'play tone'}</span>
                <select
                  aria-label="تردد النغمة"
                  value={block.params?.toneHz ?? 523}
                  onChange={(e) => {
                    const hz = Number(e.target.value);
                    const label = e.target.options[e.target.selectedIndex].text;
                    handleUpdateParams(block.id, { toneHz: hz, toneLabel: label });
                  }}
                  className="rounded border border-slate-300 bg-rose-50 px-2 py-1 text-xs"
                >
                  <option value={523}>تأكيد (523Hz)</option>
                  <option value={880}>تنبيه (880Hz)</option>
                  <option value={392}>هادئة (392Hz)</option>
                </select>
              </>
            )}

            {block.type === 'repeat_times' && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span>{lang === 'ar' ? 'تكرار' : 'repeat'}</span>
                <select
                  aria-label="عدد التكرار"
                  value={block.params?.useVarAsCount ? 'var' : 'fixed'}
                  onChange={(e) =>
                    handleUpdateParams(block.id, { useVarAsCount: e.target.value === 'var' })
                  }
                  className="rounded border border-slate-300 bg-emerald-50 px-2 py-0.5 text-xs"
                >
                  <option value="fixed">{lang === 'ar' ? 'عدد محدد' : 'times'}</option>
                  <option value="var">{lang === 'ar' ? 'بقيمة N' : 'N times'}</option>
                </select>
                {!block.params?.useVarAsCount && (
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={block.params?.number ?? 4}
                    onChange={(e) => handleUpdateParams(block.id, { number: Number(e.target.value) })}
                    className="w-12 rounded border border-slate-300 px-1.5 py-0.5 text-xs font-mono"
                  />
                )}
              </div>
            )}

            {block.type === 'if_condition' && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span>{lang === 'ar' ? 'إذا' : 'if'}</span>
                <select
                  aria-label="قيمة الشرط"
                  value={block.params?.valueSource ?? 'temperature'}
                  onChange={(e) =>
                    handleUpdateParams(block.id, { valueSource: e.target.value as ValueSource })
                  }
                  className="rounded border border-slate-300 bg-teal-50 px-1.5 py-0.5 text-xs"
                >
                  <option value="temperature">الحرارة</option>
                  <option value="light">الإضاءة</option>
                  <option value="compass">البوصلة</option>
                  <option value="counter">N</option>
                </select>
                <select
                  aria-label="المعامل"
                  value={block.params?.operator ?? '>='}
                  onChange={(e) =>
                    handleUpdateParams(block.id, { operator: e.target.value as CompareOperator })
                  }
                  className="rounded border border-slate-300 bg-teal-50 px-1.5 py-0.5 text-xs font-mono"
                >
                  <option value=">">&gt;</option>
                  <option value="<">&lt;</option>
                  <option value="==">==</option>
                  <option value=">=">&gt;=</option>
                  <option value="<=">&lt;=</option>
                  <option value="!=">!=</option>
                </select>
                <input
                  type="number"
                  value={block.params?.number ?? 30}
                  onChange={(e) => handleUpdateParams(block.id, { number: Number(e.target.value) })}
                  className="w-14 rounded border border-slate-300 px-1.5 py-0.5 text-xs font-mono"
                />
              </div>
            )}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => handleMoveInList(parentId, branch, index, -1)}
              aria-label="تحريك للأعلى"
              className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={index === siblingsCount - 1}
              onClick={() => handleMoveInList(parentId, branch, index, 1)}
              aria-label="تحريك للأسفل"
              className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
            >
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleDeleteBlock(block.id)}
              aria-label="حذف اللبنة"
              className="rounded p-1 text-rose-600 hover:bg-rose-50"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {block.type === 'repeat_times' && (
          <div className="mr-3 space-y-2 rounded-md border border-dashed border-emerald-400 bg-emerald-50/40 p-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-emerald-900">
                {lang === 'ar' ? 'أوامر داخل التكرار' : 'do'}
              </span>
              <button
                type="button"
                onClick={() =>
                  setTarget({
                    containerId: block.id,
                    branch: 'children',
                    label: lang === 'ar' ? 'داخل التكرار' : 'inside repeat',
                  })
                }
                className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                  isThenTarget
                    ? 'bg-emerald-700 text-white'
                    : 'border border-slate-300 bg-white text-slate-700'
                }`}
              >
                {isThenTarget ? 'الهدف النشط' : 'أضف هنا'}
              </button>
            </div>
            {(block.children ?? []).map((c, idx) =>
              renderMakeCodeBlock(c, block.id, 'children', idx, block.children?.length ?? 0)
            )}
          </div>
        )}

        {block.type === 'if_condition' && (
          <div className="mr-3 space-y-2">
            <div className="space-y-1.5 rounded-md border border-dashed border-teal-400 bg-teal-50/40 p-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-teal-900">
                  {lang === 'ar' ? 'عند التحقق (then)' : 'then'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setTarget({
                      containerId: block.id,
                      branch: 'children',
                      label: lang === 'ar' ? 'فرع إذا (then)' : 'then branch',
                    })
                  }
                  className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                    isThenTarget
                      ? 'bg-teal-700 text-white'
                      : 'border border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {isThenTarget ? 'الهدف النشط' : 'أضف هنا'}
                </button>
              </div>
              {(block.children ?? []).map((c, idx) =>
                renderMakeCodeBlock(c, block.id, 'children', idx, block.children?.length ?? 0)
              )}
            </div>

            <div className="space-y-1.5 rounded-md border border-dashed border-slate-300 bg-slate-50 p-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-700">
                  {lang === 'ar' ? 'وإلا (else)' : 'else'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setTarget({
                      containerId: block.id,
                      branch: 'elseChildren',
                      label: lang === 'ar' ? 'فرع وإلا (else)' : 'else branch',
                    })
                  }
                  className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                    isElseTarget
                      ? 'bg-teal-700 text-white'
                      : 'border border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {isElseTarget ? 'الهدف النشط' : 'أضف هنا'}
                </button>
              </div>
              {(block.elseChildren ?? []).map((c, idx) =>
                renderMakeCodeBlock(c, block.id, 'elseChildren', idx, block.elseChildren?.length ?? 0)
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Top MakeCode Studio Bar */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        {/* Authentic MakeCode Dark Top Ribbon */}
        <div className="bg-slate-900 text-white px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Blocks className="h-5 w-5 text-sky-400" aria-hidden="true" />
              <span className="font-display text-sm sm:text-base font-bold">
                MakeCode for micro:bit
              </span>
            </div>

            {/* Mode Tabs: Blocks | Python | JavaScript */}
            <div className="flex items-center gap-1 rounded-lg bg-slate-800 p-1">
              <button
                type="button"
                onClick={() => setMode('blocks')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                  mode === 'blocks'
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Blocks className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'ar' ? 'اللبنات' : 'Blocks'}</span>
              </button>

              <button
                type="button"
                onClick={() => setMode('python')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                  mode === 'python'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Python</span>
              </button>

              <button
                type="button"
                onClick={() => setMode('javascript')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                  mode === 'javascript'
                    ? 'bg-amber-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>JavaScript</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Language Switcher */}
            <div className="flex items-center gap-0.5 rounded-lg bg-slate-800 p-0.5">
              <button
                type="button"
                onClick={() => setLang('ar')}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                  lang === 'ar' ? 'bg-white text-slate-900' : 'text-slate-300 hover:text-white'
                }`}
              >
                عربي
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                  lang === 'en' ? 'bg-white text-slate-900' : 'text-slate-300 hover:text-white'
                }`}
              >
                English
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownloadProgram}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{mode === 'javascript' ? 'تنزيل (.ts)' : 'تنزيل (.py)'}</span>
            </button>

            <a
              href={externalMakecodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 hover:bg-slate-700"
              title="يتطلب فتح نافذة خارجية إذا كان الموقع متاحاً في شبكتك"
            >
              <span>الموقع الرسمي</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Quick 1-Click Textbook & Enrichment Lesson Loader */}
        <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
              <span>جرّب أمثلة هذه الحصة مباشرة داخل MakeCode:</span>
            </p>
            <button
              type="button"
              onClick={onResetToStarter}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>استعادة قالب الحصة</span>
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {unit.textbookExamples.map((ex: LessonExample) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => onApplyBlocksAndRun(structuredClone(ex.blocks))}
                className="rounded-md border border-emerald-300 bg-white px-2.5 py-1 text-xs font-semibold text-emerald-900 hover:bg-emerald-50"
              >
                {ex.sourceRef}: {ex.title}
              </button>
            ))}
            {unit.enrichmentExamples.map((ex: LessonExample) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => onApplyBlocksAndRun(structuredClone(ex.blocks))}
                className="rounded-md border border-sky-300 bg-white px-2.5 py-1 text-xs font-semibold text-sky-900 hover:bg-sky-50"
              >
                إثرائي: {ex.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live BBC micro:bit V2 Simulator */}
      <MicrobitBoardSimulator
        hardware={hardware}
        sensors={sensors}
        soundEnabled={soundEnabled}
        onToggleSound={onToggleSound}
        onSensorsChange={onSensorsChange}
        onRunStart={() => {
          if (mode === 'python' || mode === 'javascript') {
            handleApplyAndRunCode(mode);
          } else {
            onRunStart();
          }
        }}
        onPressA={onPressA}
        onPressB={onPressB}
        onPressAB={onPressAB}
        onShake={onShake}
        onReset={onReset}
      />

      {/* MODE 1: INTERACTIVE MAKECODE BLOCKS WORKBENCH (Categories + Drawer + Visual Canvas) */}
      {mode === 'blocks' && (
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* MakeCode Categories Column */}
            <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-l border-slate-200 bg-slate-50 p-3 space-y-1.5">
              <p className="text-[11px] font-bold text-slate-500 px-1 mb-1.5">
                {lang === 'ar' ? 'فئات لبنات MakeCode' : 'MakeCode Toolbox'}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1.5">
                {CATEGORIES.map((cat) => {
                  const active = selectedCategoryId === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategoryId(cat.id)}
                      className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-xs font-bold transition-colors text-right ${
                        active
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-sm shrink-0"
                        style={{ backgroundColor: cat.colorHex }}
                        aria-hidden="true"
                      />
                      <span>{lang === 'ar' ? cat.ar : cat.en}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Category Drawer (Clickable MakeCode Blocks) */}
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-l border-slate-200 bg-slate-100/70 p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <span
                    className="h-2.5 w-2.5 rounded-sm"
                    style={{ backgroundColor: activeCategory.colorHex }}
                    aria-hidden="true"
                  />
                  <span>{lang === 'ar' ? activeCategory.ar : activeCategory.en}</span>
                </span>
                <span className="text-[11px] text-slate-500">
                  {lang === 'ar' ? 'اضغط لإضافة اللبنة' : 'Click to add'}
                </span>
              </div>

              <div className="rounded-md bg-white border border-slate-200 px-2.5 py-1.5 text-[11px] text-slate-700">
                {lang === 'ar' ? 'وجهة الإضافة:' : 'Target:'}{' '}
                <strong className="text-emerald-800">{target.label}</strong>
              </div>

              <div className="space-y-1.5">
                {drawerBlocks.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleInsertDrawerItem(item)}
                    className={`w-full rounded-lg border px-3 py-2 text-xs font-semibold text-right shadow-xs transition-transform active:scale-[0.98] hover:brightness-110 flex items-center justify-between gap-2 ${activeCategory.blockClass}`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{lang === 'ar' ? item.ar : item.en}</span>
                    </span>
                    {item.isRoot && (
                      <span className="text-[10px] bg-black/20 px-1.5 py-0.5 rounded">
                        {lang === 'ar' ? 'حدث' : 'event'}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* MakeCode Visual Block Canvas */}
            <div className="lg:col-span-5 p-3.5 space-y-3 bg-white min-h-[380px]">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-slate-800">
                  {lang === 'ar' ? 'مساحة تركيب اللبنات' : 'Blocks Workspace'}
                </p>
                <button
                  type="button"
                  onClick={onRunStart}
                  className="inline-flex items-center gap-1 rounded-md bg-emerald-700 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-800"
                >
                  <Play className="h-3 w-3" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'تشغيل الآن' : 'Run'}</span>
                </button>
              </div>

              {blocks.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500">
                  اختر لبنة حدث مثل «عند البدء» من درج اللبنات للبدء.
                </div>
              ) : (
                <div className="space-y-3">
                  {blocks.map((root) => {
                    const cat = getBlockCategory(root.type);
                    const catMeta = CATEGORIES.find((c) => c.id === cat) ?? CATEGORIES[0];
                    const rootLabel =
                      lang === 'ar'
                        ? ROOT_LABELS[root.type]?.ar ?? root.type
                        : ROOT_LABELS[root.type]?.en ?? root.type;
                    const isActiveRoot = validTargetId === root.id && target.branch === 'children';

                    return (
                      <div
                        key={root.id}
                        className="rounded-xl border-2 p-3 space-y-2"
                        style={{
                          borderColor: catMeta.colorHex,
                          backgroundColor: '#f8fafc',
                        }}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-bold text-white"
                            style={{ backgroundColor: catMeta.colorHex }}
                          >
                            {rootLabel}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                setTarget({
                                  containerId: root.id,
                                  branch: 'children',
                                  label: rootLabel,
                                })
                              }
                              className={`rounded px-2 py-1 text-[11px] font-semibold ${
                                isActiveRoot
                                  ? 'bg-emerald-700 text-white'
                                  : 'border border-slate-300 bg-white text-slate-700'
                              }`}
                            >
                              {isActiveRoot ? 'الهدف النشط' : 'أضف هنا'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteBlock(root.id)}
                              aria-label={`حذف ${rootLabel}`}
                              className="rounded border border-slate-200 bg-white p-1 text-rose-600 hover:bg-rose-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <div className="space-y-2 pr-2">
                          {(root.children ?? []).length === 0 ? (
                            <p className="rounded-md border border-dashed border-slate-300 bg-white px-3 py-2 text-[11px] text-slate-500">
                              أضف لبنات من القائمة الجانبية لتعمل داخل «{rootLabel}»
                            </p>
                          ) : (
                            (root.children ?? []).map((child, idx) =>
                              renderMakeCodeBlock(
                                child,
                                root.id,
                                'children',
                                idx,
                                root.children?.length ?? 0
                              )
                            )
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODE 2 & 3: LIVE EDITABLE PYTHON / JAVASCRIPT CODE EDITOR */}
      {(mode === 'python' || mode === 'javascript') && (
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 sm:p-5 space-y-3 text-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-emerald-300">
                {mode === 'python'
                  ? 'محرر MakeCode Python التفاعلي — اكتب أو عدّل الكود ثم شغّله'
                  : 'محرر MakeCode JavaScript التفاعلي — اكتب أو عدّل الكود ثم شغّله'}
              </p>
              <p className="text-[11px] text-slate-400">
                أي تعديل تكتبه هنا يتحول تلقائياً إلى لبنات ويعمل على محاكي المايكروبت مباشرة
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleApplyAndRunCode(mode)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>تطبيق وتشغيل الكود</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleCopy('code-ed', mode === 'python' ? pythonDraft : jsDraft)
                }
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-800"
              >
                {copiedKey === 'code-ed' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>تم النسخ</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>نسخ</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quick-Insert MakeCode Code Snippets */}
          <div className="flex flex-wrap gap-1.5">
            {(mode === 'python'
              ? [
                  { label: '+ نص', code: 'basic.show_string("Hello KSA")' },
                  { label: '+ رمز قلب', code: 'basic.show_icon(IconNames.HEART)' },
                  { label: '+ رقم', code: 'basic.show_number(5)' },
                  { label: '+ نغمة', code: 'music.play_tone(523, music.beat(BeatFraction.HALF))' },
                  {
                    label: '+ زر A',
                    code: 'def on_button_pressed_a():\n    basic.show_icon(IconNames.HAPPY)\ninput.on_button_pressed(Button.A, on_button_pressed_a)',
                  },
                ]
              : [
                  { label: '+ showString', code: 'basic.showString("Hello KSA")' },
                  { label: '+ showIcon', code: 'basic.showIcon(IconNames.Heart)' },
                  { label: '+ showNumber', code: 'basic.showNumber(5)' },
                  {
                    label: '+ playTone',
                    code: 'music.playTone(523, music.beat(BeatFraction.Half))',
                  },
                  {
                    label: '+ onButtonA',
                    code: 'input.onButtonPressed(Button.A, function () {\n    basic.showIcon(IconNames.Happy)\n})',
                  },
                ]
            ).map((snip) => (
              <button
                key={snip.label}
                type="button"
                onClick={() => insertCodeSnippet(snip.code)}
                className="rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-sky-300 hover:bg-slate-800"
              >
                {snip.label}
              </button>
            ))}
          </div>

          <textarea
            dir="ltr"
            spellCheck={false}
            aria-label={mode === 'python' ? 'محرر كود بايثون' : 'محرر كود جافاسكربت'}
            value={mode === 'python' ? pythonDraft : jsDraft}
            onChange={(e) => {
              setCodeStatus(null);
              if (mode === 'python') {
                setPythonDraft(e.target.value);
              } else {
                setJsDraft(e.target.value);
              }
            }}
            rows={14}
            className="w-full rounded-lg border border-slate-700 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-emerald-300 focus:border-sky-500 focus:outline-none"
          />

          {codeStatus && (
            <p
              className={`rounded-lg border px-3 py-2 text-xs ${
                codeStatus.type === 'ok'
                  ? 'border-emerald-700 bg-emerald-950/60 text-emerald-200'
                  : 'border-amber-700 bg-amber-950/60 text-amber-200'
              }`}
            >
              {codeStatus.message}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
