
import { Suspense } from 'react';

// Separate component for reading searchParams since it requires client-side hook (or async server component handling)
// In Next.js App Router, using searchParams in a Page Component is supported.
// But to be safe and use client-side interactivity, we often make it a Client Component or use a client wrapper.
// For MVP simplicity, we can make this a Server Component that accepts searchParams.

import Link from 'next/link';
import { ArrowLeft, CheckCircle } from 'lucide-react';

export default async function OnboardingPage({
    searchParams,
}: {
    searchParams: Promise<{ segment: string }>;
}) {
    const { segment } = await searchParams;
    const isPatient = segment === 'patient';

    return (
        <div className="min-h-screen bg-deep-navy text-white p-8 overflow-y-auto">
            <Link href="/segmentation" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                유형 선택으로 돌아가기
            </Link>

            <div className="max-w-2xl mx-auto">
                <div className="mb-8">
                    <div className="flex items-center gap-4 mb-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isPatient ? 'bg-premium-purple/20 text-premium-purple' : 'bg-eco-green/20 text-eco-green'}`}>
                            <span className="font-bold text-lg">1</span>
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold">
                                {isPatient ? '환자 케어 평가' : '라이프스타일 선호도 조사'}
                            </h1>
                            <p className="text-gray-400">
                                {isPatient ? '의료적 필요사항과 이동 편의성 요구사항을 알려주세요.' : '예산 및 원하시는 스타일을 알려주세요.'}
                            </p>
                        </div>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full w-full overflow-hidden">
                        <div className={`h-full ${isPatient ? 'bg-premium-purple' : 'bg-eco-green'} w-1/3 rounded-full`} />
                    </div>
                </div>

                <form action="/simulation" className="space-y-6">
                    {/* Dynamic Fields */}
                    {isPatient ? (
                        <>
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-gray-300">주요 의료 상태</label>
                                <input type="text" placeholder="예: 천식, 관절염, 회복기..." className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-premium-purple focus:border-transparent text-white placeholder-gray-500 outline-none" required />
                            </div>
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-gray-300">이동성 수준</label>
                                <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-premium-purple focus:border-transparent text-white outline-none">
                                    <option className="text-black dark:text-black">정상 이동 가능</option>
                                    <option className="text-black dark:text-black">지팡이/보행기 사용</option>
                                    <option className="text-black dark:text-black">휠체어 사용</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-gray-300">필요한 안전 기능</label>
                                <div className="grid grid-cols-2 gap-4">
                                    <label className="flex items-center space-x-3 p-4 bg-white/5 rounded-xl border border-white/10 cursor-pointer hover:bg-white/10">
                                        <input type="checkbox" className="form-checkbox text-premium-purple rounded bg-white/10 border-white/20" />
                                        <span>안전 손잡이 (Grab Bars)</span>
                                    </label>
                                    <label className="flex items-center space-x-3 p-4 bg-white/5 rounded-xl border border-white/10 cursor-pointer hover:bg-white/10">
                                        <input type="checkbox" className="form-checkbox text-premium-purple rounded bg-white/10 border-white/20" />
                                        <span>미끄럼 방지 바닥</span>
                                    </label>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-gray-300">예산 범위</label>
                                <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-eco-green focus:border-transparent text-white outline-none">
                                    <option className="text-black">스탠다드 (경제형)</option>
                                    <option className="text-[#D4AF37] font-semibold">프리미엄</option>
                                    <option className="text-[#B76E79] font-semibold">럭셔리</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-gray-300">목표</label>
                                <div className="grid grid-cols-2 gap-4">
                                    <label className="flex items-center space-x-3 p-4 bg-white/5 rounded-xl border border-white/10 cursor-pointer hover:bg-white/10">
                                        <input type="checkbox" className="form-checkbox text-eco-green rounded bg-white/10 border-white/20" />
                                        <span>비용 효율성</span>
                                    </label>
                                    <label className="flex items-center space-x-3 p-4 bg-white/5 rounded-xl border border-white/10 cursor-pointer hover:bg-white/10">
                                        <input type="checkbox" className="form-checkbox text-eco-green rounded bg-white/10 border-white/20" />
                                        <span>공간 확장</span>
                                    </label>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-gray-300">선호 스타일</label>
                                <input type="text" placeholder="예: 모던, 바이오필릭, 미니멀리스트..." className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-eco-green focus:border-transparent text-white placeholder-gray-500 outline-none" />
                            </div>
                        </>
                    )}

                    <div className="pt-8">
                        <Link href={`/simulation?segment=${segment}`}>
                            <button type="button" className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all hover:scale-[1.02] ${isPatient ? 'bg-premium-purple hover:shadow-premium-purple/30' : 'bg-eco-green hover:shadow-eco-green/30'}`}>
                                시뮬레이션 생성하기
                            </button>
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
