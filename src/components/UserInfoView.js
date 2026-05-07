import { useState } from "react";
import { motion } from "framer-motion";

export default function UserInfoView({ onNext }) {
  const [formData, setFormData] = useState({
    restActivity: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.restActivity.trim()) {
      alert("내용을 입력해 주세요.");
      return;
    }
    onNext(formData);
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center w-full max-w-lg min-h-[80vh]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8 }}
    >
      <div className="w-full bg-white/50 backdrop-blur-sm p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
        <h2 className="text-xl md:text-3xl font-noto-serif text-[#2A2A2A] text-center mb-8 whitespace-nowrap">
          시작하기에 앞서 궁금한게 있어요.
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* 쉴 때 뭘 하나요? */}
          <div className="flex flex-col gap-2">
            <label htmlFor="restActivity" className="text-sm font-medium text-gray-600">당신은 쉴 때 뭘 하나요?</label>
            <textarea
              id="restActivity"
              name="restActivity"
              value={formData.restActivity}
              onChange={handleChange}
              placeholder="주말이나 여유 시간에 주로 무엇을 하며 보내시나요?"
              rows="4"
              className="px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#2A2A2A] focus:border-transparent transition-all resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="mt-4 w-full py-4 bg-[#2A2A2A] text-white rounded-xl font-medium tracking-wider hover:bg-black transition-colors"
          >
            Next
          </button>
        </form>
      </div>
    </motion.div>
  );
}
