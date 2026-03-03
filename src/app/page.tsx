import Link from 'next/link';
import { Footprints } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-slate-50">
      <div className="max-w-md w-full text-center space-y-8 bg-white p-10 rounded-3xl shadow-xl">
        {/* 아이콘 */}
        <div className="flex justify-center">
          <div className="bg-blue-100 p-4 rounded-full">
            <Footprints className="w-12 h-12 text-blue-600" />
          </div>
        </div>

        {/* 제목 및 설명 */}
        <div className="space-y-4">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            RunChoice
          </h1>
          <p className="text-slate-600 leading-relaxed">
            정보 과부하 시대, <br />
            당신의 발과 목적에 딱 맞는 <br />
            <span className="font-bold text-blue-600">단 3켤레의 러닝화</span>를 찾아드립니다.
          </p>
        </div>

        {/* 시작 버튼 */}
        <Link 
          href="/quiz" 
          className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg active:scale-95"
        >
          3분 만에 내 신발 찾기
        </Link>

        {/* 하단 안내 */}
        <p className="text-xs text-slate-400">
          이미 1,000명 이상의 러너가 진단을 완료했습니다.
        </p>
      </div>
    </main>
  );
}