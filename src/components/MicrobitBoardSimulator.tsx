import React, { useId } from 'react';
import { Play, RotateCcw, Volume2, VolumeX, Smartphone } from 'lucide-react';
import { MicrobitHardwareState, MicrobitSensors } from '../types';

interface MicrobitBoardSimulatorProps {
  hardware: MicrobitHardwareState;
  sensors: MicrobitSensors;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSensorsChange: (next: MicrobitSensors) => void;
  onRunStart: () => void;
  onPressA: () => void;
  onPressB: () => void;
  onPressAB: () => void;
  onShake: () => void;
  onReset: () => void;
}

export const MicrobitBoardSimulator: React.FC<MicrobitBoardSimulatorProps> = ({
  hardware,
  sensors,
  soundEnabled,
  onToggleSound,
  onSensorsChange,
  onRunStart,
  onPressA,
  onPressB,
  onPressAB,
  onShake,
  onReset,
}) => {
  const uid = useId();
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
      {/* Simulator Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <h3 className="font-display text-base font-bold text-slate-900">
            محاكي المايكروبت التفاعلي
          </h3>
          <p className="text-xs text-slate-500">BBC micro:bit V2 · استجابة فورية للبنات والمستشعرات</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onRunStart}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>تشغيل</span>
          </button>

          <button
            type="button"
            onClick={onPressAB}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-900 transition-colors hover:bg-sky-100 whitespace-nowrap shrink-0"
          >
            <span className="font-mono font-bold">A+B</span>
            <span>معاً</span>
          </button>

          <button
            type="button"
            onClick={onShake}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>هز اللوح</span>
          </button>

          <button
            type="button"
            onClick={onReset}
            aria-label="إعادة تعيين المحاكي"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>إعادة</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'كتم الصوت' : 'تفعيل الصوت'}
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white p-2 text-slate-700 transition-colors hover:bg-slate-50"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-400" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Horizontal Uncluttered Deck: Physical Board (left/right) + Live Readout & Sensors */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Physical Board Representation */}
        <div className="md:col-span-6">
          <div
            dir="ltr"
            className="mx-auto max-w-[300px] rounded-2xl border-2 border-slate-800 bg-slate-900 p-3.5 text-white shadow-sm"
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-300">
                BBC micro:bit
              </span>
              <span className="font-mono text-[10px] font-semibold text-amber-300">V2</span>
            </div>

            <div className="flex items-center justify-between gap-2.5 py-1.5">
              <button
                type="button"
                onClick={onPressA}
                aria-label="الضغط على الزر A"
                className="flex h-11 w-11 flex-col items-center justify-center rounded-xl border border-slate-600 bg-slate-800 text-xs font-bold text-white transition-transform active:scale-95 hover:border-sky-400 hover:bg-slate-700 shrink-0"
              >
                <span className="h-3 w-3 rounded-full bg-slate-950 border border-slate-500 mb-0.5" />
                <span className="font-mono text-[11px]">A</span>
              </button>

              <div
                role="img"
                aria-label={`مصفوفة 5 في 5: ${hardware.displayLabel}`}
                className="grid grid-cols-5 gap-1.5 rounded-xl border border-slate-800 bg-slate-950 p-2.5"
              >
                {hardware.leds.map((row, rIdx) =>
                  row.map((lit, cIdx) => (
                    <div
                      key={`${rIdx}-${cIdx}`}
                      className={`h-3.5 w-3 rounded-sm transition-colors duration-100 ${
                        lit
                          ? 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.85)]'
                          : 'bg-slate-800/80'
                      }`}
                    />
                  ))
                )}
              </div>

              <button
                type="button"
                onClick={onPressB}
                aria-label="الضغط على الزر B"
                className="flex h-11 w-11 flex-col items-center justify-center rounded-xl border border-slate-600 bg-slate-800 text-xs font-bold text-white transition-transform active:scale-95 hover:border-sky-400 hover:bg-slate-700 shrink-0"
              >
                <span className="h-3 w-3 rounded-full bg-slate-950 border border-slate-500 mb-0.5" />
                <span className="font-mono text-[11px]">B</span>
              </button>
            </div>

            {hardware.scrollText && (
              <div className="mt-2 rounded-md bg-slate-950/90 border border-slate-800 px-2 py-1 text-center font-mono text-[11px] font-semibold tracking-wide text-rose-400">
                {hardware.scrollText}
              </div>
            )}

            <div className="mt-3 flex items-center justify-between border-t border-slate-800 pt-2 font-mono text-[10px] font-bold text-amber-300">
              <span>0</span>
              <span>1</span>
              <span>2</span>
              <span>3V</span>
              <span>GND</span>
            </div>
          </div>
        </div>

        {/* Live Readout + Environmental Sensors */}
        <div className="md:col-span-6 space-y-3.5">
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 space-y-1.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-slate-900">{hardware.displayLabel}</span>
              <span className="font-mono tabular-nums text-slate-600">
                المتغير N = {hardware.counter}
              </span>
            </div>
            {hardware.sprite && (
              <p className="font-mono text-[11px] tabular-nums text-emerald-800">
                موقع الكائن: ({hardware.sprite.x}, {hardware.sprite.y})
              </p>
            )}
            {hardware.scrollText && (
              <p className="text-[11px] font-medium text-sky-800">
                النص المعروض: <span className="font-bold">"{hardware.scrollText}"</span>
              </p>
            )}
            {hardware.numberSequence.length > 1 && (
              <p className="text-[11px] font-medium text-emerald-800">
                السلسلة:{' '}
                <span dir="ltr" className="font-mono font-bold tabular-nums">
                  {hardware.numberSequence.slice(-8).join(' → ')}
                </span>
              </p>
            )}
          </div>

          <div className="space-y-2.5">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor={`${uid}-temp`} className="font-medium text-slate-700">
                  مستشعر الحرارة
                </label>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {sensors.temperature} °C
                </span>
              </div>
              <input
                id={`${uid}-temp`}
                type="range"
                min={-10}
                max={50}
                value={sensors.temperature}
                onChange={(e) =>
                  onSensorsChange({ ...sensors, temperature: Number(e.target.value) })
                }
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor={`${uid}-light`} className="font-medium text-slate-700">
                  مستشعر الإضاءة
                </label>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {sensors.lightLevel} / 255 وحدة
                </span>
              </div>
              <input
                id={`${uid}-light`}
                type="range"
                min={0}
                max={255}
                value={sensors.lightLevel}
                onChange={(e) =>
                  onSensorsChange({ ...sensors, lightLevel: Number(e.target.value) })
                }
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor={`${uid}-compass`} className="font-medium text-slate-700">
                  اتجاه البوصلة
                </label>
                <span className="font-mono font-semibold tabular-nums text-slate-900">
                  {sensors.compassHeading}°
                </span>
              </div>
              <input
                id={`${uid}-compass`}
                type="range"
                min={0}
                max={359}
                value={sensors.compassHeading}
                onChange={(e) =>
                  onSensorsChange({ ...sensors, compassHeading: Number(e.target.value) })
                }
                className="w-full accent-amber-600 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
