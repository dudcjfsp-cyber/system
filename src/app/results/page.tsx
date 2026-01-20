import Link from 'next/link';
import { Check, ShieldCheck, TrendingUp, DollarSign, Leaf } from 'lucide-react';
import ResultsInteractive from '@/components/ResultsInteractive';

export default async function ResultsPage({
    searchParams,
}: {
    searchParams: Promise<{ segment: string }>;
}) {
    const { segment } = await searchParams;
    const isPatient = segment === 'patient';

    return (
        <div className="min-h-screen bg-deep-navy text-white p-6 md:p-12">
            <header className="flex justify-between items-center mb-12 max-w-6xl mx-auto">
                <div className="text-xl font-bold tracking-tight">AI 리모델링 플랫폼</div>
                <Link href="/" className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-sm">
                    처음으로
                </Link>
            </header>

            <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Visualizer Column (Interactive) */}
                <div className="lg:col-span-2 space-y-8">
                    <ResultsInteractive segment={segment} />

                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                            <div className="text-gray-400 text-sm mb-1">예상 견적</div>
                            <div className="text-2xl font-bold text-white flex items-center">
                                <DollarSign className="w-5 h-5 mr-1 text-yellow-500" />
                                {isPatient ? '45,000,000' : '28,000,000'} 원
                            </div>
                        </div>
                        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                            <div className="text-gray-400 text-sm mb-1">예상 소요 기간</div>
                            <div className="text-2xl font-bold text-white">4주</div>
                        </div>
                    </div>
                </div>

                {/* Value Proposition Column */}
                <div className="space-y-6">
                    <div className={`p-8 rounded-3xl border ${isPatient ? 'bg-premium-purple/10 border-premium-purple/20' : 'bg-eco-green/10 border-eco-green/20'}`}>
                        <h2 className="text-2xl font-bold mb-6">왜 이 솔루션인가요?</h2>

                        <div className="space-y-6">
                            <div>
                                <h3 className={`text-sm font-bold uppercase tracking-wider mb-3 ${isPatient ? 'text-premium-purple' : 'text-eco-green'}`}>Gain Creators (제공 가치)</h3>
                                <ul className="space-y-3">
                                    {isPatient ? (
                                        <>
                                            <li className="flex items-start"><Check className="w-5 h-5 mr-3 text-premium-purple shrink-0" /> <span>실시간 건강 모니터링 시스템 통합</span></li>
                                            <li className="flex items-start"><Check className="w-5 h-5 mr-3 text-premium-purple shrink-0" /> <span>휠체어 이동을 고려한 단차 제거</span></li>
                                        </>
                                    ) : (
                                        <>
                                            <li className="flex items-start"><Check className="w-5 h-5 mr-3 text-eco-green shrink-0" /> <span>자연 채광 극대화 (+30% 조도 향상)</span></li>
                                            <li className="flex items-start"><Check className="w-5 h-5 mr-3 text-eco-green shrink-0" /> <span>다목적 활용 가능한 가변형 가구</span></li>
                                        </>
                                    )}
                                </ul>
                            </div>

                            <div className="w-full h-px bg-white/10" />

                            <div>
                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Pain Relievers (문제 해결)</h3>
                                <ul className="space-y-3">
                                    {isPatient ? (
                                        <>
                                            <li className="flex items-start"><ShieldCheck className="w-5 h-5 mr-3 text-gray-400 shrink-0" /> <span>미끄러짐 및 낙상 사고 예방</span></li>
                                            <li className="flex items-start"><ShieldCheck className="w-5 h-5 mr-3 text-gray-400 shrink-0" /> <span>보호자의 신체적 부담 경감</span></li>
                                        </>
                                    ) : (
                                        <>
                                            <li className="flex items-start"><TrendingUp className="w-5 h-5 mr-3 text-gray-400 shrink-0" /> <span>불필요한 복도 공간 낭비 제거</span></li>
                                            <li className="flex items-start"><TrendingUp className="w-5 h-5 mr-3 text-gray-400 shrink-0" /> <span>에너지 유지 관리 비용 절감</span></li>
                                        </>
                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>

                    <button className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all hover:scale-[1.02] ${isPatient ? 'bg-premium-purple hover:shadow-premium-purple/30' : 'bg-eco-green hover:shadow-eco-green/30'}`}>
                        상세 견적서 요청하기
                    </button>
                    <div className="text-center text-xs text-gray-500">
                        * 제공된 데이터를 기반으로 산출된 추정치입니다.
                    </div>
                </div>
            </main>
        </div>
    );
}
