"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronRight, ChevronLeft, Footprints, CheckCircle2 } from 'lucide-react';

// 시각 가이드를 포함한 고도화된 8문항 질문 데이터
const questions = [
  {
    id: 'purpose',
    question: "러닝을 시작하는 가장 큰 이유는 무엇인가요?",
    layout: 'grid', // 2x2 그리드 배치
    options: [
      { label: "체중 감량 (다이어트)", value: "diet", icon: "🔥" },
      { label: "체력 증진 및 건강 관리", value: "health", icon: "💪" },
      { label: "마라톤 대회 및 기록 단축", value: "race", icon: "⏱️" },
      { label: "일상의 스트레스 해소", value: "stress", icon: "🧘" }
    ]
  },
  {
    id: 'distance',
    question: "일주일에 총 몇 km 정도 달리실 계획인가요?",
    layout: 'list',
    options: [
      { label: "0~10km (주말 가벼운 조깅)", value: "low" },
      { label: "10~30km (규칙적인 운동)", value: "mid" },
      { label: "30km 이상 (본격적인 훈련)", value: "high" }
    ]
  },
  {
    id: 'weight',
    question: "현재 체중 구간을 알려주세요.",
    layout: 'list',
    options: [
      { label: "60kg 미만", value: "under60" },
      { label: "60kg ~ 80kg", value: "normal" },
      { label: "80kg 이상", value: "over80" }
    ]
  },
  {
    id: 'width',
    question: "평소 신발을 신을 때 발 옆부분이 꽉 끼어 아픈 적이 있나요?",
    layout: 'visual', // 시각 가이드 배치
    options: [
      { 
        label: "아니요, 보통 신발이 잘 맞아요", 
        value: "normal",
        description: "표준적인 발볼 너비입니다.",
        // 표준 발볼 SVG 일러스트
        visual: (
          <svg viewBox="0 0 100 120" className="w-20 h-24 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 110C65 110 75 90 75 60C75 30 65 10 50 10C35 10 25 30 25 60C25 90 35 110 50 110Z" stroke="#CBD5E1" strokeWidth="3"/>
            <path d="M50 110C60 110 68 95 68 60C68 25 60 10 50 10C40 10 32 25 32 60C32 95 40 110 50 110Z" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="3"/>
          </svg>
        )
      },
      { 
        label: "네, 발볼이 넓어 자주 불편해요", 
        value: "wide",
        description: "넓은 발볼 전용(Wide) 모델이 필요합니다.",
        // 넓은 발볼 SVG 일러스트
        visual: (
          <svg viewBox="0 0 100 120" className="w-20 h-24 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 110C65 110 75 90 75 60C75 30 65 10 50 10C35 10 25 30 25 60C25 90 35 110 50 110Z" stroke="#CBD5E1" strokeWidth="3"/>
            <path d="M50 110C68 110 82 90 82 60C82 30 68 10 50 10C32 10 18 30 18 60C18 90 32 110 50 110Z" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="4"/>
          </svg>
        )
      }
    ]
  },
  {
    id: 'injury',
    question: "평소 러닝 시 통증을 느끼거나 걱정되는 부위가 있나요?",
    layout: 'grid',
    options: [
      { label: "무릎 (충격 흡수 필요)", value: "knee", icon: "🦵" },
      { label: "발목 (지지력 필요)", value: "ankle", icon: "🦶" },
      { label: "발바닥 (족저근막염 등)", value: "foot", icon: "🦶" },
      { label: "특별히 아픈 곳은 없음", value: "none", icon: "✨" }
    ]
  },
  {
    id: 'surface',
    question: "주로 어떤 장소에서 달리실 예정인가요?",
    layout: 'list',
    options: [
      { label: "딱딱한 아스팔트나 보도블록", value: "road" },
      { label: "실내 헬스장 (트레드밀)", value: "gym" },
      { label: "우레탄 트랙 또는 흙길", value: "track" }
    ]
  },
  {
    id: 'preference',
    question: "어떤 느낌의 쿠션을 선호하시나요?",
    layout: 'visual',
    options: [
      { 
        label: "구름 위를 걷는 듯한 푹신함", 
        value: "soft",
        description: "충격 흡수를 최우선으로 합니다.",
        // 푹신한 구름 SVG 일러스트
        visual: (
          <svg viewBox="0 0 100 60" className="w-24 h-16 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M25 40C25 45.5 29.5 50 35 50H65C70.5 50 75 45.5 75 40C75 34.5 70.5 30 65 30C65 24.5 60.5 20 55 20H45C39.5 20 35 24.5 35 30C29.5 30 25 34.5 25 40Z" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="3"/>
          </svg>
        )
      },
      { 
        label: "땅을 치고 나가는 탄탄한 반발력", 
        value: "firm",
        description: "속도를 내기에 유리합니다.",
        // 탄탄한 스프링 SVG 일러스트
        visual: (
          <svg viewBox="0 0 100 60" className="w-20 h-16 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M30 10H70M30 50H70M50 10V50M35 20H65M35 40H65" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round"/>
          </svg>
        )
      },
      {
        label: "적당한 중간 느낌",
        value: "balanced",
        description: "안정적이고 범용적입니다.",
        visual: <div className="w-20 h-16 mx-auto flex items-center justify-center text-4xl">⚖️</div>
      }
    ]
  },
  {
    id: 'budget',
    question: "생각하시는 러닝화 예산 범위는 어떻게 되나요?",
    layout: 'list',
    options: [
      { label: "10만 원 미만 (가성비 입문)", value: "budget" },
      { label: "10만 원 ~ 20만 원 (가장 대중적)", value: "standard" },
      { label: "20만 원 이상 (최상급 성능)", value: "premium" }
    ]
  }
];

export default function QuizPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const router = useRouter();

  const handleAnswer = (value: string) => {
    const currentQuestion = questions[currentStep];
    const newAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      const queryParams = new URLSearchParams(newAnswers).toString();
      router.push(`/quiz/result?${queryParams}`);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const progress = ((currentStep + 1) / questions.length) * 100;
  const currentQuestion = questions[currentStep];

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center p-6">
      <div className="max-w-xl w-full mt-10 space-y-8">
        
        {/* 프로그레스 바 */}
        <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden shadow-inner">
          <div 
            className="bg-blue-600 h-full transition-all duration-500 ease-out" 
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* 퀴즈 카드 */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-2xl space-y-8 border border-slate-100 relative overflow-hidden">
          {/* 장식용 배경 배경 */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-50 rounded-full opacity-50"/>
          
          <div className="flex justify-between items-center relative z-10">
            <span className="text-sm font-bold text-blue-700 px-4 py-1.5 bg-blue-100 rounded-full flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> 질문 {currentStep + 1} / {questions.length}
            </span>
            {currentStep > 0 && (
              <button 
                onClick={prevStep} 
                className="text-slate-400 hover:text-slate-700 flex items-center text-sm font-semibold transition-colors gap-1"
              >
                <ChevronLeft className="w-4 h-4" /> 이전으로
              </button>
            )}
          </div>
          
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 leading-tight tracking-tight relative z-10">
            {currentQuestion.question}
          </h2>

          {/* 질문 레이아웃에 따른 동적 렌더링 */}
          <div className={`relative z-10 ${
            currentQuestion.layout === 'grid' ? 'grid grid-cols-2 gap-4' : 
            currentQuestion.layout === 'visual' ? 'grid grid-cols-1 sm:grid-cols-2 gap-6' : 
            'grid gap-4'
          }`}>
            {currentQuestion.options.map((option: any) => (
              <button
                key={option.value}
                onClick={() => handleAnswer(option.value)}
                className={`w-full text-left rounded-3xl border-2 border-slate-100 hover:border-blue-400 hover:bg-blue-50 transition-all group flex active:scale-[0.97] shadow-sm hover:shadow-md ${
                  currentQuestion.layout === 'visual' ? 'flex-col p-6' : 
                  currentQuestion.layout === 'grid' ? 'flex-col p-6 gap-3 items-center text-center' :
                  'p-6 justify-between items-center'
                }`}
              >
                {/* 시각 가이드 (visual 레이아웃) */}
                {currentQuestion.layout === 'visual' && option.visual && (
                  <div className="w-full mb-5 py-4 bg-slate-50 rounded-2xl border border-slate-100 group-hover:bg-white transition-colors">
                    {option.visual}
                  </div>
                )}

                {/* 아이콘 (grid 레이아웃) */}
                {currentQuestion.layout === 'grid' && option.icon && (
                  <div className="text-5xl mb-2">{option.icon}</div>
                )}

                <div className={`${currentQuestion.layout === 'grid' ? '' : 'flex-1'}`}>
                    <span className={`font-bold text-slate-900 group-hover:text-blue-800 ${
                      currentQuestion.layout === 'visual' ? 'text-lg' : 
                      currentQuestion.layout === 'grid' ? 'text-base' :
                      'text-lg'
                    }`}>
                        {option.label}
                    </span>
                    {option.description && (
                        <p className="text-xs text-slate-500 mt-1 group-hover:text-blue-600 opacity-80">
                            {option.description}
                        </p>
                    )}
                </div>
                
                {/* 화살표 아이콘 (list 레이아웃에서만 표시) */}
                {currentQuestion.layout === 'list' && (
                    <ChevronRight className="w-6 h-6 text-slate-300 group-hover:text-blue-500 transition-transform group-hover:translate-x-1 shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* 푸터 */}
        <div className="flex items-center justify-center gap-2.5 text-slate-400 text-xs pb-10">
          <Footprints className="w-5 h-5 opacity-70" />
          <span className="font-medium">RunChoice의 시각 진단 알고리즘이 작동 중입니다.</span>
        </div>
      </div>
    </main>
  );
}