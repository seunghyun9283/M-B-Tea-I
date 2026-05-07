import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { questions } from "@/constants/questions";

const OPTIONS = [
  { label: "매우 동의", value: 2 },
  { label: "동의", value: 1 },
  { label: "보통", value: 0 },
  { label: "비동의", value: -1 },
  { label: "매우 비동의", value: -2 },
];

const TRAIT_PAIRS = {
  E: "I", I: "E",
  N: "S", S: "N",
  T: "F", F: "T",
  P: "J", J: "P",
};

export default function TestFlow({ onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scores, setScores] = useState({
    E: 0, I: 0,
    N: 0, S: 0,
    T: 0, F: 0,
    P: 0, J: 0,
  });

  const question = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleSelect = (value) => {
    // 점수 계산
    const currentTrait = question.type;
    const oppositeTrait = TRAIT_PAIRS[currentTrait];
    
    setScores((prev) => {
      const newScores = { ...prev };
      if (value > 0) {
        newScores[currentTrait] += value;
      } else if (value < 0) {
        newScores[oppositeTrait] += Math.abs(value);
      }
      return newScores;
    });

    // 다음 질문으로 넘어가거나 완료 처리
    if (currentIndex < questions.length - 1) {
      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
      }, 300); // 부드러운 전환을 위해 약간의 딜레이
    } else {
      setTimeout(() => {
        onComplete(scores); // 마지막 문항인 경우 (사실 scores 업데이트가 비동기이므로 약간의 오차가 있을 수 있지만, 여기서는 콜백에서 최신 상태를 못 받음. 그래서 수정 필요)
      }, 300);
    }
  };

  const handleSelectWithScore = (value) => {
    const currentTrait = question.type;
    const oppositeTrait = TRAIT_PAIRS[currentTrait];
    
    const newScores = { ...scores };
    if (value > 0) {
      newScores[currentTrait] += value;
    } else if (value < 0) {
      newScores[oppositeTrait] += Math.abs(value);
    }
    
    setScores(newScores);

    if (currentIndex < questions.length - 1) {
      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
      }, 300);
    } else {
      setTimeout(() => {
        onComplete(newScores);
      }, 300);
    }
  };

  return (
    <div className="w-full max-w-2xl flex flex-col h-[80vh] justify-between">
      {/* Progress Bar */}
      <div className="w-full pt-8">
        <div className="flex justify-between text-xs text-gray-400 mb-2 font-sans">
          <span>{currentIndex + 1}</span>
          <span>{questions.length}</span>
        </div>
        <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#2A2A2A]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="flex-1 flex flex-col items-center justify-center relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full text-center"
          >
            <p className="text-sm font-sans text-gray-500 mb-6 tracking-wider">
              {question.section}
            </p>
            <h2 className="text-2xl md:text-3xl font-noto-serif leading-relaxed text-[#2A2A2A] mb-12 min-h-[120px]">
              {question.text}
            </h2>

            {/* Options */}
            <div className="flex flex-col gap-3 max-w-md mx-auto">
              {OPTIONS.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelectWithScore(opt.value)}
                  className="w-full py-4 px-6 rounded-2xl border border-gray-200 bg-white/50 hover:bg-[#2A2A2A] hover:text-white transition-all duration-300 font-sans text-sm md:text-base shadow-sm hover:shadow-md"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
