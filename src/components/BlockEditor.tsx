import React, { useState } from 'react';
import { Plus, Trash2, ArrowUp, ArrowDown, RotateCcw, Code2, Blocks } from 'lucide-react';
import {
  BlockType,
  CompareOperator,
  MicrobitBlock,
  MicrobitIconId,
  ValueSource,
} from '../types';
import {
  ICON_LABELS_AR,
  LETTER_A_MATRIX,
  LETTER_B_MATRIX,
  createEmptyGrid,
} from '../utils/microbitEngine';

interface BlockEditorProps {
  blocks: MicrobitBlock[];
  pythonCode: string;
  onChangeBlocks: (next: MicrobitBlock[]) => void;
  onResetToStarter: () => void;
}

const PALETTE_ROOT_EVENTS: { type: BlockType; label: string }[] = [
  { type: 'on_start', label: 'عند البدء' },
  { type: 'forever', label: 'باستمرار' },
  { type: 'on_button_a', label: 'عند الضغط على زر A' },
  { type: 'on_button_b', label: 'عند الضغط على زر B' },
  { type: 'on_button_ab', label: 'عند الضغط على A+B' },
  { type: 'on_shake', label: 'عند الهز' },
];

const PALETTE_STATEMENTS: { type: BlockType; label: string; group: string }[] = [
  { type: 'show_icon', label: 'إظهار رمز', group: 'أساسي' },
  { type: 'show_leds', label: 'إظهار مصفوفة LED', group: 'أساسي' },
  { type: 'show_string', label: 'إظهار نص', group: 'أساسي' },
  { type: 'show_value', label: 'إظهار قيمة', group: 'أساسي' },
  { type: 'show_random', label: 'إظهار رقم عشوائي', group: 'أساسي' },
  { type: 'clear_screen', label: 'مسح الشاشة', group: 'أساسي' },
  { type: 'plot_led', label: 'إضاءة نقطة (x, y)', group: 'LED' },
  { type: 'create_sprite', label: 'إنشاء كائن رسومي', group: 'الألعاب' },
  { type: 'move_sprite', label: 'تحريك الكائن', group: 'الألعاب' },
  { type: 'set_var', label: 'ضبط المتغير N إلى', group: 'المتغيرات' },
  { type: 'change_var', label: 'تغيير المتغير N بمقدار', group: 'المتغيرات' },
  { type: 'repeat_times', label: 'تكرار (for)', group: 'التكرارات' },
  { type: 'if_condition', label: 'إذا / وإلا (شرط)', group: 'المنطق' },
  { type: 'play_tone', label: 'تشغيل نغمة تنبيه', group: 'الصوت' },
];

function createBlockInstance(type: BlockType): MicrobitBlock {
  const id = `blk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  switch (type) {
    case 'on_start':
    case 'forever':
    case 'on_button_a':
    case 'on_button_b':
    case 'on_button_ab':
    case 'on_shake':
      return { id, type, children: [] };
    case 'show_icon':
      return { id, type, params: { icon: 'heart' } };
    case 'show_leds':
      return { id, type, params: { ledMatrix: LETTER_B_MATRIX.map((r) => [...r]) } };
    case 'show_string':
      return { id, type, params: { text: 'Hello KSA' } };
    case 'show_value':
      return { id, type, params: { valueSource: 'counter' } };
    case 'show_random':
      return { id, type, params: { min: 1, max: 9 } };
    case 'clear_screen':
      return { id, type };
    case 'plot_led':
      return { id, type, params: { x: 2, y: 2 } };
    case 'create_sprite':
      return { id, type, params: { x: 4, y: 2 } };
    case 'move_sprite':
      return { id, type, params: { number: -1 } };
    case 'set_var':
      return { id, type, params: { number: 0 } };
    case 'change_var':
      return { id, type, params: { number: 1 } };
    case 'if_condition':
      return {
        id,
        type,
        params: { valueSource: 'temperature', operator: '>=', number: 30 },
        children: [],
        elseChildren: [],
      };
    case 'repeat_times':
      return { id, type, params: { number: 5, useVarAsCount: false }, children: [] };
    case 'play_tone':
      return { id, type, params: { toneHz: 523, toneLabel: 'نغمة تأكيد لطيفة (523Hz)' } };
    default:
      return { id, type };
  }
}

const ROOT_LABELS: Record<string, { title: string; colorClass: string }> = {
  on_start: { title: 'عند البدء (on start)', colorClass: 'border-sky-300 bg-sky-50/70' },
  forever: { title: 'باستمرار (forever)', colorClass: 'border-sky-300 bg-sky-50/70' },
  on_button_a: { title: 'عند الضغط على زر A', colorClass: 'border-indigo-300 bg-indigo-50/70' },
  on_button_b: { title: 'عند الضغط على زر B', colorClass: 'border-indigo-300 bg-indigo-50/70' },
  on_button_ab: { title: 'عند الضغط على زر A+B', colorClass: 'border-indigo-300 bg-indigo-50/70' },
  on_shake: { title: 'عند الهز (Gesture.SHAKE)', colorClass: 'border-indigo-300 bg-indigo-50/70' },
};

type InsertionTarget = {
  containerId: string;
  branch: 'children' | 'elseChildren';
  label: string;
};

export const BlockEditor: React.FC<BlockEditorProps> = ({
  blocks,
  pythonCode,
  onChangeBlocks,
  onResetToStarter,
}) => {
  const [editorMode, setEditorMode] = useState<'blocks' | 'python'>('blocks');
  const [target, setTarget] = useState<InsertionTarget>(() => {
    const first = blocks[0];
    return {
      containerId: first?.id ?? '',
      branch: 'children',
      label: first ? ROOT_LABELS[first.type]?.title ?? 'الكتلة الأولى' : 'اختر كتلة حدث أولاً',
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

  const handleAddRoot = (type: BlockType) => {
    const existing = blocks.find((b) => b.type === type);
    if (existing) {
      setTarget({
        containerId: existing.id,
        branch: 'children',
        label: ROOT_LABELS[type]?.title ?? type,
      });
      return;
    }
    const created = createBlockInstance(type);
    onChangeBlocks([...blocks, created]);
    setTarget({
      containerId: created.id,
      branch: 'children',
      label: ROOT_LABELS[type]?.title ?? type,
    });
  };

  const handleAddStatement = (type: BlockType) => {
    const newBlock = createBlockInstance(type);
    if (!validTargetId) {
      const root = createBlockInstance('on_start');
      root.children = [newBlock];
      onChangeBlocks([root]);
      setTarget({ containerId: root.id, branch: 'children', label: ROOT_LABELS.on_start.title });
      return;
    }

    const next = updateTree(blocks, (b) => {
      if (b.id !== validTargetId) return b;
      if (target.branch === 'elseChildren') {
        return { ...b, elseChildren: [...(b.elseChildren ?? []), newBlock] };
      }
      return { ...b, children: [...(b.children ?? []), newBlock] };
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

  const renderStatement = (
    block: MicrobitBlock,
    parentId: string,
    branch: 'children' | 'elseChildren',
    index: number,
    siblingsCount: number
  ) => {
    const isThenTarget = validTargetId === block.id && target.branch === 'children';
    const isElseTarget = validTargetId === block.id && target.branch === 'elseChildren';

    return (
      <div
        key={block.id}
        className="rounded-lg border border-slate-200 bg-white p-3 space-y-2.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-800">
            {block.type === 'show_icon' && (
              <>
                <span>إظهار رمز:</span>
                <select
                  aria-label="اختيار الرمز"
                  value={block.params?.icon ?? 'heart'}
                  onChange={(e) => handleUpdateParams(block.id, { icon: e.target.value as MicrobitIconId })}
                  className="rounded border border-slate-300 bg-slate-50 px-2 py-1 text-xs"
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
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span>مصفوفة LED (5×5):</span>
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateParams(block.id, {
                        ledMatrix: LETTER_A_MATRIX.map((r) => [...r]),
                      })
                    }
                    className="rounded border border-slate-300 bg-slate-50 px-2 py-0.5 text-[11px] hover:bg-slate-100"
                  >
                    حرف A
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateParams(block.id, {
                        ledMatrix: LETTER_B_MATRIX.map((r) => [...r]),
                      })
                    }
                    className="rounded border border-slate-300 bg-slate-50 px-2 py-0.5 text-[11px] hover:bg-slate-100"
                  >
                    حرف B
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateParams(block.id, { ledMatrix: createEmptyGrid() })
                    }
                    className="rounded border border-slate-300 bg-slate-50 px-2 py-0.5 text-[11px] hover:bg-slate-100"
                  >
                    تفريغ
                  </button>
                </div>
                <div
                  dir="ltr"
                  className="inline-grid grid-cols-5 gap-1 rounded-lg bg-slate-900 p-2"
                >
                  {(block.params?.ledMatrix ?? LETTER_B_MATRIX).map((row, rIdx) =>
                    row.map((lit, cIdx) => (
                      <button
                        key={`${rIdx}-${cIdx}`}
                        type="button"
                        aria-label={`مصباح صف ${rIdx + 1} عمود ${cIdx + 1}`}
                        onClick={() => {
                          const current = (block.params?.ledMatrix ?? LETTER_B_MATRIX).map((r) => [
                            ...r,
                          ]);
                          current[rIdx][cIdx] = !current[rIdx][cIdx];
                          handleUpdateParams(block.id, { ledMatrix: current });
                        }}
                        className={`h-4 w-4 rounded-sm transition-colors ${
                          lit ? 'bg-rose-500' : 'bg-slate-700 hover:bg-slate-600'
                        }`}
                      />
                    ))
                  )}
                </div>
              </div>
            )}

            {block.type === 'show_string' && (
              <>
                <span>إظهار نص:</span>
                <input
                  type="text"
                  aria-label="النص المراد عرضه"
                  value={block.params?.text ?? ''}
                  onChange={(e) => handleUpdateParams(block.id, { text: e.target.value })}
                  className="w-44 rounded border border-slate-300 bg-slate-50 px-2 py-1 text-xs"
                />
              </>
            )}

            {block.type === 'show_value' && (
              <>
                <span>إظهار قيمة:</span>
                <select
                  aria-label="اختيار مصدر القيمة"
                  value={block.params?.valueSource ?? 'counter'}
                  onChange={(e) =>
                    handleUpdateParams(block.id, { valueSource: e.target.value as ValueSource })
                  }
                  className="rounded border border-slate-300 bg-slate-50 px-2 py-1 text-xs"
                >
                  <option value="counter">المتغير (N)</option>
                  <option value="counter_squared">مربع المتغير (N ** 2)</option>
                  <option value="loop_index">عداد التكرار (index)</option>
                  <option value="loop_index_squared">مربع رقم الدورة (index+1)²</option>
                  <option value="temperature">درجة الحرارة</option>
                  <option value="light">شدة الإضاءة</option>
                  <option value="compass">زاوية البوصلة</option>
                  <option value="literal">رقم ثابت</option>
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
              <div className="flex flex-wrap items-center gap-2">
                <span>إظهار رقم عشوائي من:</span>
                <input
                  type="number"
                  value={block.params?.min ?? 1}
                  onChange={(e) => handleUpdateParams(block.id, { min: Number(e.target.value) })}
                  className="w-12 rounded border border-slate-300 px-1.5 py-1 text-xs font-mono"
                />
                <span>إلى:</span>
                <input
                  type="number"
                  value={block.params?.max ?? 9}
                  onChange={(e) => handleUpdateParams(block.id, { max: Number(e.target.value) })}
                  className="w-12 rounded border border-slate-300 px-1.5 py-1 text-xs font-mono"
                />
              </div>
            )}

            {block.type === 'clear_screen' && <span>مسح شاشة LED</span>}

            {block.type === 'plot_led' && (
              <div className="flex items-center gap-2">
                <span>إضاءة نقطة X:</span>
                <input
                  type="number"
                  min={0}
                  max={4}
                  value={block.params?.x ?? 2}
                  onChange={(e) => handleUpdateParams(block.id, { x: Number(e.target.value) })}
                  className="w-12 rounded border border-slate-300 px-1.5 py-1 text-xs font-mono"
                />
                <span>Y:</span>
                <input
                  type="number"
                  min={0}
                  max={4}
                  value={block.params?.y ?? 2}
                  onChange={(e) => handleUpdateParams(block.id, { y: Number(e.target.value) })}
                  className="w-12 rounded border border-slate-300 px-1.5 py-1 text-xs font-mono"
                />
              </div>
            )}

            {block.type === 'create_sprite' && (
              <div className="flex items-center gap-2">
                <span>إنشاء كائن رسومي (player) عند X:</span>
                <input
                  type="number"
                  min={0}
                  max={4}
                  value={block.params?.x ?? 4}
                  onChange={(e) => handleUpdateParams(block.id, { x: Number(e.target.value) })}
                  className="w-12 rounded border border-slate-300 px-1.5 py-1 text-xs font-mono"
                />
                <span>Y:</span>
                <input
                  type="number"
                  min={0}
                  max={4}
                  value={block.params?.y ?? 2}
                  onChange={(e) => handleUpdateParams(block.id, { y: Number(e.target.value) })}
                  className="w-12 rounded border border-slate-300 px-1.5 py-1 text-xs font-mono"
                />
              </div>
            )}

            {block.type === 'move_sprite' && (
              <div className="flex items-center gap-2">
                <span>تحريك الكائن بمقدار:</span>
                <input
                  type="number"
                  min={-4}
                  max={4}
                  value={block.params?.number ?? -1}
                  onChange={(e) => handleUpdateParams(block.id, { number: Number(e.target.value) })}
                  className="w-14 rounded border border-slate-300 px-1.5 py-1 text-xs font-mono"
                />
              </div>
            )}

            {block.type === 'set_var' && (
              <>
                <span>ضبط المتغير N إلى:</span>
                <input
                  type="number"
                  value={block.params?.number ?? 0}
                  onChange={(e) => handleUpdateParams(block.id, { number: Number(e.target.value) })}
                  className="w-16 rounded border border-slate-300 px-2 py-1 text-xs font-mono"
                />
              </>
            )}

            {block.type === 'change_var' && (
              <>
                <span>تغيير المتغير N بمقدار:</span>
                <input
                  type="number"
                  value={block.params?.number ?? 1}
                  onChange={(e) => handleUpdateParams(block.id, { number: Number(e.target.value) })}
                  className="w-16 rounded border border-slate-300 px-2 py-1 text-xs font-mono"
                />
              </>
            )}

            {block.type === 'play_tone' && (
              <>
                <span>تشغيل نغمة:</span>
                <select
                  aria-label="اختيار النغمة"
                  value={block.params?.toneHz ?? 523}
                  onChange={(e) => {
                    const hz = Number(e.target.value);
                    const label = e.target.options[e.target.selectedIndex].text;
                    handleUpdateParams(block.id, { toneHz: hz, toneLabel: label });
                  }}
                  className="rounded border border-slate-300 bg-slate-50 px-2 py-1 text-xs"
                >
                  <option value={523}>نغمة تأكيد لطيفة (523Hz)</option>
                  <option value={880}>نغمة تنبيه عالية (880Hz)</option>
                  <option value={392}>نغمة هادئة (392Hz)</option>
                </select>
              </>
            )}

            {block.type === 'repeat_times' && (
              <div className="flex flex-wrap items-center gap-2">
                <span>تكرار (for index in range):</span>
                <select
                  aria-label="نوع عدد التكرار"
                  value={block.params?.useVarAsCount ? 'var' : 'fixed'}
                  onChange={(e) =>
                    handleUpdateParams(block.id, { useVarAsCount: e.target.value === 'var' })
                  }
                  className="rounded border border-slate-300 bg-slate-50 px-2 py-1 text-xs"
                >
                  <option value="fixed">عدد محدد</option>
                  <option value="var">بقيمة المتغير (N)</option>
                </select>
                {!block.params?.useVarAsCount && (
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={block.params?.number ?? 5}
                    onChange={(e) => handleUpdateParams(block.id, { number: Number(e.target.value) })}
                    className="w-14 rounded border border-slate-300 px-2 py-1 text-xs font-mono"
                  />
                )}
              </div>
            )}

            {block.type === 'if_condition' && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-semibold text-emerald-800">إذا كان</span>
                <select
                  aria-label="المستشعر أو المتغير"
                  value={block.params?.valueSource ?? 'temperature'}
                  onChange={(e) =>
                    handleUpdateParams(block.id, { valueSource: e.target.value as ValueSource })
                  }
                  className="rounded border border-slate-300 bg-slate-50 px-2 py-1 text-xs"
                >
                  <option value="temperature">درجة الحرارة</option>
                  <option value="light">شدة الإضاءة</option>
                  <option value="compass">زاوية البوصلة</option>
                  <option value="counter">المتغير (N)</option>
                </select>
                <select
                  aria-label="المعامل المنطقي"
                  value={block.params?.operator ?? '>='}
                  onChange={(e) =>
                    handleUpdateParams(block.id, { operator: e.target.value as CompareOperator })
                  }
                  className="rounded border border-slate-300 bg-slate-50 px-2 py-1 text-xs font-mono"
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
                  className="w-16 rounded border border-slate-300 px-2 py-1 text-xs font-mono"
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
              className="rounded p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={index === siblingsCount - 1}
              onClick={() => handleMoveInList(parentId, branch, index, 1)}
              aria-label="تحريك للأسفل"
              className="rounded p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
            >
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleDeleteBlock(block.id)}
              aria-label="حذف اللبنة"
              className="rounded p-1.5 text-rose-600 hover:bg-rose-50"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Nested Children for repeat_times */}
        {block.type === 'repeat_times' && (
          <div className="mr-4 space-y-2 rounded-lg border border-dashed border-amber-300 bg-amber-50/40 p-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-amber-900">أوامر داخل التكرار</span>
              <button
                type="button"
                onClick={() =>
                  setTarget({ containerId: block.id, branch: 'children', label: 'داخل حلقة التكرار' })
                }
                className={`rounded px-2 py-1 text-[11px] font-semibold ${
                  isThenTarget
                    ? 'bg-emerald-700 text-white'
                    : 'bg-white border border-slate-300 text-slate-700'
                }`}
              >
                {isThenTarget ? 'وجهة الإضافة النشطة' : 'أضف هنا'}
              </button>
            </div>
            {(block.children ?? []).map((child, idx) =>
              renderStatement(child, block.id, 'children', idx, block.children?.length ?? 0)
            )}
          </div>
        )}

        {/* Nested Children for if_condition */}
        {block.type === 'if_condition' && (
          <div className="mr-4 space-y-3">
            <div className="space-y-2 rounded-lg border border-dashed border-emerald-300 bg-emerald-50/35 p-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-emerald-900">عند تحقق الشرط (نعم)</span>
                <button
                  type="button"
                  onClick={() =>
                    setTarget({ containerId: block.id, branch: 'children', label: 'فرع إذا (تحقق الشرط)' })
                  }
                  className={`rounded px-2 py-1 text-[11px] font-semibold ${
                    isThenTarget
                      ? 'bg-emerald-700 text-white'
                      : 'bg-white border border-slate-300 text-slate-700'
                  }`}
                >
                  {isThenTarget ? 'وجهة الإضافة النشطة' : 'أضف هنا'}
                </button>
              </div>
              {(block.children ?? []).length === 0 ? (
                <p className="text-[11px] text-slate-400">لا توجد لبنات بعد</p>
              ) : (
                (block.children ?? []).map((child, idx) =>
                  renderStatement(child, block.id, 'children', idx, block.children?.length ?? 0)
                )
              )}
            </div>

            <div className="space-y-2 rounded-lg border border-dashed border-slate-300 bg-slate-50/70 p-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-700">وإلا (عند عدم التحقق)</span>
                <button
                  type="button"
                  onClick={() =>
                    setTarget({
                      containerId: block.id,
                      branch: 'elseChildren',
                      label: 'فرع وإلا (عدم تحقق الشرط)',
                    })
                  }
                  className={`rounded px-2 py-1 text-[11px] font-semibold ${
                    isElseTarget
                      ? 'bg-emerald-700 text-white'
                      : 'bg-white border border-slate-300 text-slate-700'
                  }`}
                >
                  {isElseTarget ? 'وجهة الإضافة النشطة' : 'أضف هنا'}
                </button>
              </div>
              {(block.elseChildren ?? []).length === 0 ? (
                <p className="text-[11px] text-slate-400">فرع اختياري — يمكنك إضافة لبنات هنا</p>
              ) : (
                (block.elseChildren ?? []).map((child, idx) =>
                  renderStatement(child, block.id, 'elseChildren', idx, block.elseChildren?.length ?? 0)
                )
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      {/* Editor Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
        <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => setEditorMode('blocks')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              editorMode === 'blocks' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }`}
          >
            <Blocks className="h-3.5 w-3.5" aria-hidden="true" />
            <span>البرمجة باللبنات</span>
          </button>
          <button
            type="button"
            onClick={() => setEditorMode('python')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              editorMode === 'python' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }`}
          >
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>كود بايثون (MakeCode Python)</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onResetToStarter}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>استعادة قالب الدرس</span>
        </button>
      </div>

      {editorMode === 'python' ? (
        <div className="p-4 bg-slate-950 text-slate-100">
          <p className="text-xs text-slate-400 mb-3">
            الكود المولّد لحظياً بلغة بايثون وفق صياغة كتاب التقنية الرقمية (MakeCode):
          </p>
          <pre
            dir="ltr"
            className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-emerald-300"
          >
            <code>{pythonCode}</code>
          </pre>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12">
          {/* Palette Column */}
          <div className="xl:col-span-4 border-b xl:border-b-0 xl:border-l border-slate-200 bg-slate-50/70 p-4 space-y-4">
            <div>
              <p className="text-xs font-bold text-slate-700 mb-2">1. كتل الأحداث الرئيسية</p>
              <div className="flex flex-wrap gap-1.5">
                {PALETTE_ROOT_EVENTS.map((ev) => (
                  <button
                    key={ev.type}
                    type="button"
                    onClick={() => handleAddRoot(ev.type)}
                    className="inline-flex items-center gap-1 rounded-md border border-sky-200 bg-white px-2.5 py-1.5 text-xs font-medium text-sky-900 hover:bg-sky-50"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                    <span>{ev.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-bold text-slate-700">2. لبنات الأوامر</p>
              </div>
              <p className="text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-md px-2.5 py-1.5 mb-2.5">
                تُضاف اللبنات إلى: <span className="font-semibold">{target.label}</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-1.5">
                {PALETTE_STATEMENTS.map((st) => (
                  <button
                    key={st.type}
                    type="button"
                    onClick={() => handleAddStatement(st.type)}
                    className="flex items-center justify-between rounded-md border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium text-slate-800 hover:border-emerald-400 hover:bg-emerald-50/50 text-right"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Plus className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                      <span>{st.label}</span>
                    </span>
                    <span className="text-[10px] text-slate-400">{st.group}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Workspace Canvas */}
          <div className="xl:col-span-8 p-4 space-y-4 min-h-[380px] bg-white">
            {blocks.length === 0 ? (
              <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 text-center p-6">
                <p className="text-sm font-semibold text-slate-700">مساحة العمل فارغة</p>
                <p className="mt-1 text-xs text-slate-500">
                  اختر إحدى كتل الأحداث من القائمة (مثل "عند البدء") للبدء ببناء برنامجك.
                </p>
              </div>
            ) : (
              blocks.map((root) => {
                const meta = ROOT_LABELS[root.type] ?? {
                  title: root.type,
                  colorClass: 'border-slate-300 bg-slate-50',
                };
                const isActiveTarget = validTargetId === root.id && target.branch === 'children';

                return (
                  <div
                    key={root.id}
                    className={`rounded-xl border p-3.5 space-y-2.5 ${meta.colorClass}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-slate-900">
                        {meta.title}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setTarget({ containerId: root.id, branch: 'children', label: meta.title })
                          }
                          className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                            isActiveTarget
                              ? 'bg-emerald-700 text-white'
                              : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {isActiveTarget ? 'وجهة الإضافة النشطة' : 'إضافة أوامر هنا'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteBlock(root.id)}
                          aria-label={`حذف كتلة ${meta.title}`}
                          className="rounded-md bg-white border border-slate-200 p-1.5 text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {(root.children ?? []).length === 0 ? (
                        <p className="rounded-lg border border-dashed border-slate-300 bg-white/70 px-3 py-2 text-xs text-slate-500">
                          اضغط على "إضافة أوامر هنا" ثم اختر لبنة من القائمة لإضافتها داخل هذا الحدث.
                        </p>
                      ) : (
                        (root.children ?? []).map((child, idx) =>
                          renderStatement(child, root.id, 'children', idx, root.children?.length ?? 0)
                        )
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
