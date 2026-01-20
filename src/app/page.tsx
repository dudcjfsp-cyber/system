import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-8 text-center bg-deep-navy relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-premium-purple/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-eco-green/20 rounded-full blur-3xl pointer-events-none" />

      <main className="relative z-10 flex flex-col items-center max-w-4xl space-y-8 p-12 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg shadow-2xl">
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-gray-300 mb-4">
          <Sparkles className="w-4 h-4 mr-2 text-premium-purple" />
          AI 기반 리모델링 솔루션
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-2 leading-tight">
          데이터로 완성하는 <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-premium-purple to-eco-green">나만의 맞춤 공간</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed">
          시스템 사고(System Thinking) 접근법으로 정밀함과 효율성을 경험하세요.
          여러분의 고유한 데이터를 분석하여 최적의 환경을 설계해 드립니다.
        </p>

        <Link href="/segmentation">
          <button className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-all duration-200 bg-gradient-to-r from-premium-purple to-eco-green rounded-full hover:shadow-lg hover:shadow-premium-purple/25 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-premium-purple focus:ring-offset-gray-900 cursor-pointer">
            분석 시작하기
            <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
          </button>
        </Link>
      </main>

      <footer className="absolute bottom-8 text-sm text-gray-500">
        Integrated Value Proposition Canvas 기반
      </footer>
    </div>
  );
}
