"use client";

import { useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import { supabase } from '../../../lib/supabase';
import { Trophy, ShoppingCart, CheckCircle2, Loader2, AlertCircle, Mail, Send, Check, ArrowRight } from 'lucide-react';

function ResultContent() {
  const searchParams = useSearchParams();
  const [shoes, setShoes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorInfo, setErrorInfo] = useState<string | null>(null);
  
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const answers = {
    purpose: searchParams.get('purpose'),
    distance: searchParams.get('distance'),
    weight: searchParams.get('weight'),
    width: searchParams.get('width'),
    injury: searchParams.get('injury'),
    surface: searchParams.get('surface'),
    preference: searchParams.get('preference'),
    budget: searchParams.get('budget'),
  };

  useEffect(() => {
    async function getShoes() {
      try {
        const { data, error } = await supabase.from('shoes').select('*');
        if (error) {
          setErrorInfo(`${error.message} (코드: ${error.code})`);
        } else if (data) {
          setShoes(data);
        }
      } catch (err: any) {
        setErrorInfo(`연결 실패: ${err.message}`);
      } finally {
        setLoading(false);
      }
    }
    getShoes();
  }, []);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from('leads').insert([{ email, user_purpose: answers.purpose || "unknown" }]);
      if (error) throw error;
      setIsSubmitted(true);
    } catch (err: any) {
      alert("신청 중 오류가 발생했습니다.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-slate-50"><Loader2 className="w-12 h-12 text-blue-600 animate-spin" /></div>;

  if (errorInfo) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
      <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
      <h2 className="text-xl font-bold text-slate-900 mb-2">데이터 연결 오류</h2>
      <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl break-all font-mono text-xs max-w-sm">{errorInfo}</div>
      <button onClick={() => window.location.reload()} className="mt-4 bg-white border px-6 py-2 rounded-xl font-bold text-slate-700">다시 시도</button>
    </div>
  );

  const recommended = shoes.map(shoe => {
    let score = 0;
    const c = shoe.match_criteria;
    if (!c) return { ...shoe, score: 0 };
    if (c.purpose?.includes(answers.purpose)) score += 20;
    if (c.weight?.includes(answers.weight)) score += 20; 
    if (c.injury?.includes(answers.injury)) score += 20; 
    if (c.width?.includes(answers.width)) score += 10;
    if (c.surface?.includes(answers.surface)) score += 10;
    if (c.preference?.includes(answers.preference)) score += 10;
    if (c.budget?.includes(answers.budget)) score += 10;
    return { ...shoe, score };
  }).sort((a, b) => b.score - a.score).slice(0, 3);

  return (
    <main className="min-h-screen bg-slate-50 p-6 flex flex-col items-center pb-20">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center py-10">
          <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h1 className="text-3xl font-black text-slate-900">RunChoice 처방전</h1>
          <p className="text-slate-500 text-sm mt-2 font-semibold">10k 43분 러너의 전문 분석 결과입니다.</p>
        </div>

        {recommended.length > 0 ? recommended.map((shoe, index) => (
          <div key={shoe.id} className="bg-white rounded-3xl p-7 shadow-2xl relative overflow-hidden">
            {index === 0 && <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-black px-4 py-1.5 rounded-bl-xl">BEST MATCH</div>}
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-6 h-6 text-blue-600" />
              <span className="text-blue-700 font-extrabold">{shoe.score}% 일치</span>
            </div>
            <h2 className="text-2xl font-black text-slate-900">{shoe.model_name}</h2>
            <p className="text-slate-400 font-bold text-xs mb-5 uppercase">{shoe.brand}</p>
            <p className="text-sm text-slate-600 bg-slate-50 p-5 rounded-2xl border mb-6 font-medium italic">"{shoe.description}"</p>
            <div className="text-2xl font-black text-slate-900 mb-6">{shoe.price?.toLocaleString()}원</div>
            <a href={shoe.link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full bg-slate-950 text-white py-5 rounded-2xl font-black">
              <ShoppingCart className="w-5 h-5" /> 최저가 확인 및 구매
            </a>
          </div>
        )) : (
          <div className="text-center p-10 bg-white rounded-3xl shadow-xl">
            <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-600 font-bold">추천할 수 있는 신발 데이터가 없습니다.</p>
          </div>
        )}

        <div className="bg-blue-600 rounded-3xl p-8 text-white shadow-2xl mt-8">
          <div className="flex items-center gap-2 mb-4"><Mail className="w-5 h-5" /><h3 className="text-xl font-bold">맞춤형 훈련 플랜 (무료)</h3></div>
          {isSubmitted ? (
            <div className="bg-blue-500/50 border border-blue-400 rounded-2xl p-6 text-center">
              <Check className="w-10 h-10 mx-auto mb-2 text-white" /><p className="font-black text-lg">신청이 완료되었습니다!</p>
            </div>
          ) : (
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div className="space-y-2">
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="이메일 주소" className="w-full p-4 rounded-xl text-slate-900 font-medium outline-none" />
                <p className="text-[10px] text-blue-100 opacity-80">* 이메일 제출 시 개인정보 수집 및 이용에 동의함으로 간주합니다.</p>
              </div>
              <button type="submit" disabled={isSubmitting} className="w-full bg-white text-blue-600 py-4 rounded-xl font-black shadow-xl">
                {isSubmitting ? "처리 중..." : "무료 플랜 받기"}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

export default function ResultPage() {
  return <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-50"><Loader2 className="w-10 h-10 text-blue-600 animate-spin" /></div>}><ResultContent /></Suspense>;
}