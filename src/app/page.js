"use client";

import { useState } from "react";
import LandingView from "@/components/LandingView";
import UserInfoView from "@/components/UserInfoView";
import TestFlow from "@/components/TestFlow";
import ResultView from "@/components/ResultView";

export default function Home() {
  const [step, setStep] = useState("landing"); // 'landing' | 'userInfo' | 'test' | 'result'
  const [userInfo, setUserInfo] = useState(null);
  const [resultScores, setResultScores] = useState(null);

  const handleStart = () => {
    setStep("userInfo");
  };

  const handleUserInfoNext = (info) => {
    setUserInfo(info);
    setStep("test");
  };

  const handleTestComplete = (scores) => {
    setResultScores(scores);
    setStep("result");
  };

  const handleRestart = () => {
    setUserInfo(null);
    setResultScores(null);
    setStep("landing");
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-4">
      {step === "landing" && <LandingView onStart={handleStart} />}
      {step === "userInfo" && <UserInfoView onNext={handleUserInfoNext} />}
      {step === "test" && <TestFlow onComplete={handleTestComplete} />}
      {step === "result" && (
        <ResultView scores={resultScores} userInfo={userInfo} onRestart={handleRestart} />
      )}
    </main>
  );
}
