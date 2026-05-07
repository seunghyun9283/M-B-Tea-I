import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { results } from "@/constants/results";
import html2canvas from "html2canvas";
import { Download, RotateCcw } from "lucide-react";

const getMBTI = (scores) => {
  if (!scores) return "INFJ"; // fallback
  const eOrI = scores.E >= scores.I ? "E" : "I";
  const nOrS = scores.N >= scores.S ? "N" : "S";
  const tOrF = scores.T >= scores.F ? "T" : "F";
  const pOrJ = scores.P >= scores.J ? "P" : "J";
  return `${eOrI}${nOrS}${tOrF}${pOrJ}`;
};

export default function ResultView({ scores, userInfo, onRestart }) {
  const [mbti, setMbti] = useState("");
  const [teaData, setTeaData] = useState(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const type = getMBTI(scores);
    setMbti(type);
    setTeaData(results[type]);
  }, [scores]);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    try {
      const canvas = await html2canvas(cardRef.current, { scale: 2, useCORS: true });
      const image = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = image;
      link.download = `MBTeaI_${mbti}.png`;
      link.click();
    } catch (err) {
      console.error("Failed to save image", err);
    }
  };

  if (!teaData) return null;

  return (
    <motion.div
      className="w-full max-w-lg flex flex-col items-center justify-center min-h-[90vh] py-10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Result Card */}
      <div
        ref={cardRef}
        className="w-full rounded-3xl overflow-hidden shadow-xl bg-white relative"
        style={{
          boxShadow: `0 20px 40px -10px ${teaData.color}40`,
        }}
      >
        <div
          className="h-32 md:h-40 w-full relative flex items-center justify-center"
          style={{ backgroundColor: teaData.color }}
        >
          <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
          <h2 className="text-white text-4xl md:text-5xl font-serif tracking-widest z-10">
            {mbti}
          </h2>
        </div>

        <div className="p-8 md:p-10 flex flex-col items-center text-center">
          <p className="text-sm text-gray-500 font-sans tracking-widest mb-2 uppercase">
            {userInfo && userInfo.nickname ? `${userInfo.nickname}님의 Tea Type` : "Your Tea Type"}
          </p>
          <h3
            className="text-2xl md:text-3xl font-noto-serif font-bold mb-4"
            style={{ color: teaData.color }}
          >
            {teaData.tea}
          </h3>
          <p className="text-lg font-sans font-medium text-gray-800 mb-6">
            &quot;{teaData.description}&quot;
          </p>
          <div className="w-12 h-px bg-gray-200 mb-6"></div>
          <p className="text-sm md:text-base text-gray-600 font-noto-serif leading-relaxed">
            {teaData.details}
          </p>

          {/* Footer of the card for sharing */}
          <div className="mt-10 text-xs text-gray-400 font-serif tracking-widest">
            M B Tea I
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <motion.div
        className="flex gap-4 mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 px-6 py-3 bg-white text-gray-800 rounded-full font-sans text-sm shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
        >
          <Download size={18} />
          <span>이미지 저장</span>
        </button>
        <button
          onClick={onRestart}
          className="flex items-center gap-2 px-6 py-3 bg-white text-gray-800 rounded-full font-sans text-sm shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
        >
          <RotateCcw size={18} />
          <span>다시하기</span>
        </button>
      </motion.div>
    </motion.div>
  );
}
