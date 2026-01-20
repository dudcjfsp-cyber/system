
import Link from 'next/link';
import { Loader2 } from 'lucide-react';

export default async function SimulationPage({
    searchParams,
}: {
    searchParams: Promise<{ segment: string }>;
}) {
    // In a real app, this would be a client component with a timeout effect.
    // For MVP, we'll design a static "analyzing" view that invites the user to click "View Results" 
    // or mocks a quick load. Let's make it a simple transition page.

    const { segment } = await searchParams;
    const isPatient = segment === 'patient';

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-deep-navy relative overflow-hidden text-center p-8">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />

            <div className="relative z-10 flex flex-col items-center">
                <div className="w-24 h-24 mb-8 relative">
                    <div className={`absolute inset-0 rounded-full border-t-4 border-r-4 animate-spin ${isPatient ? 'border-premium-purple' : 'border-eco-green'}`} />
                    <div className="absolute inset-4 rounded-full border-b-4 border-l-4 border-white/20 animate-spin-reverse" />
                    <Loader2 className={`w-full h-full p-6 animate-pulse ${isPatient ? 'text-premium-purple' : 'text-eco-green'}`} />
                </div>

                <h2 className="text-3xl font-bold text-white mb-4">
                    AI 에이전트 분석 중...
                </h2>
                <p className="text-gray-400 max-w-md mb-8">
                    {isPatient ? '의료 기록과 이동성 데이터' : '예산 제약과 디자인 선호도'}를 종합하여
                    최적의 리모델링 솔루션을 도출하고 있습니다.
                </p>

                <div className="space-y-2 mb-12 w-full max-w-xs text-sm text-gray-500">
                    <div className="flex justify-between">
                        <span>구조적 안전성</span>
                        <span className="text-white">계산 중...</span>
                    </div>
                    <div className="flex justify-between">
                        <span>비용 효율성</span>
                        <span className="text-white">최적화 중...</span>
                    </div>
                    <div className="flex justify-between">
                        <span>미적 요소</span>
                        <span className="text-white">렌더링 중...</span>
                    </div>
                </div>

                <Link href={`/results?segment=${segment}`}>
                    <button className={`px-8 py-3 rounded-full font-semibold bg-white/10 hover:bg-white/20 border border-white/20 transition-all ${isPatient ? 'text-premium-purple' : 'text-eco-green'}`}>
                        결과 보기 (데모 건너뛰기)
                    </button>
                </Link>
            </div>
        </div>
    );
}
