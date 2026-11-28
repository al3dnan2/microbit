import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MicrobitBlock, MicrobitHardwareState, MicrobitSensors } from '../types';
import {
  SimulationStep,
  TriggerEventType,
  createInitialHardwareState,
  executeMicrobitTimeline,
  playWebAudioTone,
} from '../utils/microbitEngine';
import { MicrobitBoardSimulator } from './MicrobitBoardSimulator';

interface ExampleSimulatorProps {
  blocks: MicrobitBlock[];
  onCodeRun?: () => void;
}

export const ExampleSimulator: React.FC<ExampleSimulatorProps> = ({ blocks, onCodeRun }) => {
  const [sensors, setSensors] = useState<MicrobitSensors>({
    temperature: 25,
    lightLevel: 140,
    compassHeading: 180,
  });
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [hardware, setHardware] = useState<MicrobitHardwareState>(() =>
    createInitialHardwareState()
  );

  const timersRef = useRef<number[]>([]);
  const hardwareRef = useRef<MicrobitHardwareState>(hardware);
  hardwareRef.current = hardware;

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const playTimeline = useCallback(
    (steps: SimulationStep[], playAudio: boolean) => {
      clearTimers();
      if (steps.length === 0) return;

      let elapsed = 0;
      steps.forEach((step) => {
        const timerId = window.setTimeout(() => {
          setHardware(step.state);
          if (playAudio && step.toneHz) {
            playWebAudioTone(step.toneHz);
          }
        }, elapsed);
        timersRef.current.push(timerId);
        elapsed += step.delayMs;
      });
    },
    [clearTimers]
  );

  const runTriggers = useCallback(
    (
      triggers: TriggerEventType[],
      fromFresh: boolean,
      customSensors: MicrobitSensors,
      playAudio: boolean
    ) => {
      const base = fromFresh ? createInitialHardwareState() : hardwareRef.current;
      const { steps } = executeMicrobitTimeline(blocks, triggers, base, customSensors);
      if (fromFresh && steps.length === 0) {
        setHardware(base);
        return;
      }
      playTimeline(steps, playAudio);
    },
    [blocks, playTimeline]
  );

  useEffect(() => {
    runTriggers(['on_start', 'forever'], true, sensors, false);
    return () => clearTimers();
  }, [blocks]);

  const handleRunStart = () => {
    runTriggers(['on_start', 'forever'], true, sensors, soundEnabled);
    onCodeRun?.();
  };

  const handleSensorsChange = (nextSensors: MicrobitSensors) => {
    setSensors(nextSensors);
    if (blocks.some((b) => b.type === 'forever')) {
      runTriggers(['forever'], false, nextSensors, soundEnabled);
    }
  };

  return (
    <MicrobitBoardSimulator
      hardware={hardware}
      sensors={sensors}
      soundEnabled={soundEnabled}
      onToggleSound={() => setSoundEnabled((s) => !s)}
      onSensorsChange={handleSensorsChange}
      onRunStart={handleRunStart}
      onPressA={() => runTriggers(['on_button_a'], false, sensors, soundEnabled)}
      onPressB={() => runTriggers(['on_button_b'], false, sensors, soundEnabled)}
      onPressAB={() => runTriggers(['on_button_ab'], false, sensors, soundEnabled)}
      onShake={() => runTriggers(['on_shake'], false, sensors, soundEnabled)}
      onReset={() => {
        clearTimers();
        setHardware(createInitialHardwareState());
      }}
    />
  );
};
