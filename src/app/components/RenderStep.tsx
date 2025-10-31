"use client";

import { Input } from "@headlessui/react";

interface Question {
  title: string;
  options: string[];
  correct: string;
  progress: string;
  pontos: number;
}

interface RenderStepProps {
  step: number;
  totalSteps: number;
  currentQuestion: Question;
  selectedAnswer?: string;
  onOptionSelect: (stepNumber: number, option: string) => void;
}

export default function RenderStep({
  step,
  totalSteps,
  currentQuestion,
  selectedAnswer,
  onOptionSelect,
}: RenderStepProps) {
  return (
    <div className="mt-2">
      <div className="flex justify-between items-center py-2">
        <div className="font-semibold text-base text-(--orange)">
          {String(step).padStart(2, "0")} de {String(totalSteps).padStart(2, "0")}
        </div>
        <div className="text-sm text-gray-500">{currentQuestion.progress} completo</div>
      </div>

      <div className="rounded-lg bg-gray-300 w-full h-2">
        <div
          style={{ width: currentQuestion.progress }}
          className="bg-(--orange) h-full rounded-lg"
        ></div>
      </div>

      <p className="font-semibold text-sm mt-5">{currentQuestion.title}</p>

      <ul className="flex gap-3 flex-col text-xs mt-5">
        {currentQuestion.options.map((option, idx) => {
          const letter = String.fromCharCode(65 + idx);
          const checked = selectedAnswer === letter;
          return (
            <li key={idx} className="flex gap-2 items-start">
              <label className="flex gap-2 items-start cursor-pointer">
                <span className="w-4">{letter})</span>
                <Input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onOptionSelect(step, letter)}
                  className="bg-white mt-0.5 accent-(--orange) rounded-sm appearance-none min-w-4 min-h-4 border checked:bg-(--orange) checked:border-(--orange) relative checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:absolute checked:after:top-0 checked:after:left-0.5"
                />{" "}
                {option}
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
