
import Link from 'next/link';
import { User, Users } from 'lucide-react';

export default function SegmentationPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-8 bg-deep-navy relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-premium-purple/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-eco-green/10 rounded-full blur-[100px] pointer-events-none" />

            <h1 className="text-3xl md:text-5xl font-bold text-white mb-12 z-10 text-center">
                어떤 유형에 해당하시나요?
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full z-10">
                {/* Card 1: Premium Care (Patient) */}
                <Link href="/onboarding?segment=patient" className="group">
                    <div className="h-full p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-premium-purple/50 transition-all duration-300 backdrop-blur-md flex flex-col items-center text-center cursor-pointer hover:bg-white/10 hover:scale-105 hover:shadow-2xl hover:shadow-premium-purple/20">
                        <div className="w-20 h-20 rounded-full bg-premium-purple/20 flex items-center justify-center mb-6 text-premium-purple group-hover:bg-premium-purple group-hover:text-white transition-colors">
                            <User className="w-10 h-10" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">프리미엄 케어 (환자/노약자)</h2>
                        <p className="text-premium-purple text-sm font-semibold mb-4 uppercase tracking-wide">For 환자 & 접근성</p>
                        <p className="text-gray-400">
                            안전, 이동 편의성, 의료적 통합을 위한 전문 설계.
                            여러분의 건강과 편안함을 최우선으로 생각합니다.
                        </p>
                    </div>
                </Link>

                {/* Card 2: General Public */}
                <Link href="/onboarding?segment=public" className="group">
                    <div className="h-full p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-eco-green/50 transition-all duration-300 backdrop-blur-md flex flex-col items-center text-center cursor-pointer hover:bg-white/10 hover:scale-105 hover:shadow-2xl hover:shadow-eco-green/20">
                        <div className="w-20 h-20 rounded-full bg-eco-green/20 flex items-center justify-center mb-6 text-eco-green group-hover:bg-eco-green group-hover:text-white transition-colors">
                            <Users className="w-10 h-10" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">일반 라이프스타일</h2>
                        <p className="text-eco-green text-sm font-semibold mb-4 uppercase tracking-wide">For 라이프스타일 & 효율성</p>
                        <p className="text-gray-400">
                            비용 효율성, 공간 최적화, 바이오필릭 디자인에 초점을 맞춘
                            현대적인 주거 솔루션입니다.
                        </p>
                    </div>
                </Link>
            </div>

            <div className="mt-12 text-gray-500 text-sm">
                본인에게 맞는 카테고리를 선택하여 맞춤형 분석을 받아보세요.
            </div>
        </div>
    );
}
