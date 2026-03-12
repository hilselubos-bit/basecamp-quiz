"use client";

import { useState } from "react";
import Image from "next/image";

type PersonalityKey = "cozy-classic" | "sweet-enthusiast" | "night-owl" | "practical-pragmatist";

interface Personality {
  name: string;
  tagline: string;
  coffee: string;
  image: string;
}

const personalities: Record<PersonalityKey, Personality> = {
  "cozy-classic": {
    name: "Cozy Classic",
    tagline: "Comfort in every cup",
    coffee: "Medium Roast Drip",
    image: "/cozy-classic.jpg",
  },
  "sweet-enthusiast": {
    name: "Sweet Enthusiast",
    tagline: "Life's too short for bitter",
    coffee: "Caramel Latte",
    image: "/sweet-enthusiast.jpg",
  },
  "night-owl": {
    name: "Night Owl",
    tagline: "Sleep is optional",
    coffee: "Red Eye",
    image: "/night-owl.jpg",
  },
  "practical-pragmatist": {
    name: "Practical Pragmatist",
    tagline: "Just make it work",
    coffee: "Large Drip",
    image: "/practical-pragmatist.jpg",
  },
};

interface Question {
  text: string;
  options: { label: string; value: PersonalityKey }[];
}

const questions: Question[] = [
  {
    text: "What does your ideal Saturday morning look like?",
    options: [
      { label: "Slow breakfast, good book, zero plans", value: "cozy-classic" },
      { label: "Brunch with friends, maybe mimosas", value: "sweet-enthusiast" },
      { label: "Still asleep — it's Saturday", value: "night-owl" },
      { label: "Errands done by 9am, day optimized", value: "practical-pragmatist" },
    ],
  },
  {
    text: "What are you watching on Netflix tonight?",
    options: [
      { label: "A cozy mystery or period drama", value: "cozy-classic" },
      { label: "Rom-com or reality TV — something fun", value: "sweet-enthusiast" },
      { label: "Dark thriller, three episodes deep at 2am", value: "night-owl" },
      { label: "Documentary — learning something useful", value: "practical-pragmatist" },
    ],
  },
  {
    text: "You have a free afternoon with no obligations. You:",
    options: [
      { label: "Find a quiet corner and decompress", value: "cozy-classic" },
      { label: "Call someone and make it a whole thing", value: "sweet-enthusiast" },
      { label: "Start a new project at midnight", value: "night-owl" },
      { label: "Tackle the to-do list you've been avoiding", value: "practical-pragmatist" },
    ],
  },
  {
    text: "Your ideal travel style is:",
    options: [
      { label: "Cozy cabin, local trails, no itinerary", value: "cozy-classic" },
      { label: "Beach resort with good cocktails and company", value: "sweet-enthusiast" },
      { label: "Red-eye flight, arrive at dawn, go immediately", value: "night-owl" },
      { label: "Spreadsheet, backup plans, everything booked", value: "practical-pragmatist" },
    ],
  },
  {
    text: "Pick your color:",
    options: [
      { label: "Warm amber — like firelight", value: "cozy-classic" },
      { label: "Rose gold — soft and sweet", value: "sweet-enthusiast" },
      { label: "Deep navy — the color of 11pm", value: "night-owl" },
      { label: "Forest green — grounded, reliable", value: "practical-pragmatist" },
    ],
  },
];

export default function QuizApp() {
  const [step, setStep] = useState<"intro" | "quiz" | "result">("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [tallies, setTallies] = useState<Record<PersonalityKey, number>>({
    "cozy-classic": 0,
    "sweet-enthusiast": 0,
    "night-owl": 0,
    "practical-pragmatist": 0,
  });
  const [selectedOption, setSelectedOption] = useState<PersonalityKey | null>(null);
  const [result, setResult] = useState<PersonalityKey | null>(null);

  function handleStart() {
    setStep("quiz");
  }

  function handleSelect(value: PersonalityKey) {
    setSelectedOption(value);
  }

  function handleNext() {
    if (!selectedOption) return;

    const newTallies = { ...tallies, [selectedOption]: tallies[selectedOption] + 1 };
    setTallies(newTallies);
    setSelectedOption(null);

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate result
      const winner = (Object.keys(newTallies) as PersonalityKey[]).reduce((a, b) =>
        newTallies[a] >= newTallies[b] ? a : b
      );
      setResult(winner);
      setStep("result");
    }
  }

  function handleRetake() {
    setStep("intro");
    setCurrentQuestion(0);
    setTallies({ "cozy-classic": 0, "sweet-enthusiast": 0, "night-owl": 0, "practical-pragmatist": 0 });
    setSelectedOption(null);
    setResult(null);
  }

  return (
    <div className="min-h-screen bg-amber-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl">

        {/* Intro Screen */}
        {step === "intro" && (
          <div className="bg-white rounded-2xl border border-amber-200 shadow-sm p-10 text-center">
            <p className="text-amber-700 text-sm font-medium tracking-widest uppercase mb-4">
              Basecamp Coffee
            </p>
            <h1 className="font-heading text-4xl text-amber-900 leading-tight mb-4">
              What&apos;s Your Coffee Personality?
            </h1>
            <p className="text-amber-800 text-lg mb-8 leading-relaxed">
              Five quick questions. One perfect cup. Discover the coffee that&apos;s been waiting for you.
            </p>
            <button
              onClick={handleStart}
              className="bg-amber-600 hover:bg-amber-700 text-white font-medium text-lg px-10 py-3 rounded-full transition-colors"
            >
              Find My Coffee
            </button>
          </div>
        )}

        {/* Question Screen */}
        {step === "quiz" && (
          <div className="bg-white rounded-2xl border border-amber-200 shadow-sm p-8">
            {/* Progress bar */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-amber-600 mb-2">
                <span>Question {currentQuestion + 1} of {questions.length}</span>
              </div>
              <div className="h-2 bg-amber-100 rounded-full">
                <div
                  className="h-2 bg-amber-500 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            <h2 className="font-heading text-2xl text-amber-900 mb-6 leading-snug">
              {questions[currentQuestion].text}
            </h2>

            <div className="space-y-3 mb-8">
              {questions[currentQuestion].options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleSelect(option.value)}
                  className={`w-full text-left px-5 py-4 rounded-xl border transition-colors text-base ${
                    selectedOption === option.value
                      ? "bg-amber-600 border-amber-600 text-white"
                      : "border-amber-200 text-amber-900 hover:border-amber-400 hover:bg-amber-50"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={!selectedOption}
              className="w-full bg-amber-600 hover:bg-amber-700 disabled:bg-amber-200 disabled:cursor-not-allowed text-white font-medium text-base py-3 rounded-full transition-colors"
            >
              {currentQuestion + 1 < questions.length ? "Next Question" : "See My Result"}
            </button>
          </div>
        )}

        {/* Result Screen */}
        {step === "result" && result && (
          <div className="bg-white rounded-2xl border border-amber-200 shadow-sm overflow-hidden">
            <div className="relative h-64 w-full">
              <Image
                src={personalities[result].image}
                alt={personalities[result].name}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-8 text-center">
              <p className="text-amber-600 text-sm font-medium tracking-widest uppercase mb-2">
                Your coffee personality is
              </p>
              <h2 className="font-heading text-4xl text-amber-900 mb-2">
                {personalities[result].name}
              </h2>
              <p className="text-amber-700 text-lg italic mb-6">
                &ldquo;{personalities[result].tagline}&rdquo;
              </p>
              <div className="bg-amber-50 border border-amber-200 rounded-xl px-6 py-4 mb-8 inline-block">
                <p className="text-sm text-amber-600 uppercase tracking-wide font-medium mb-1">Your perfect cup</p>
                <p className="text-amber-900 text-xl font-semibold">{personalities[result].coffee}</p>
              </div>
              <p className="text-amber-700 mb-8 text-sm">
                Ask your barista about the {personalities[result].coffee} next time you visit.
              </p>
              <button
                onClick={handleRetake}
                className="border border-amber-400 text-amber-700 hover:bg-amber-50 font-medium px-8 py-3 rounded-full transition-colors"
              >
                Retake the Quiz
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
