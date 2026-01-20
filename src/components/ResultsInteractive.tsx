"use client";

import { useState } from 'react';
import { ShieldCheck, Leaf, Plus, Trash2, Undo } from 'lucide-react';
import Scene3D from '@/components/Scene3D';

interface ResultsInteractiveProps {
    segment: string;
}

interface FurnitureItem {
    id: string;
    type: 'chair' | 'table' | 'bed';
    position: [number, number, number];
    rotation: [number, number, number];
}

export default function ResultsInteractive({ segment }: ResultsInteractiveProps) {
    const isPatient = segment === 'patient';
    const [items, setItems] = useState<FurnitureItem[]>([]);

    const addItem = (type: 'chair' | 'table' | 'bed') => {
        // Calculate Y to sit on floor (y=-2) based on height
        // Chair height 0.5 -> center -0.25 relative to base -> -2 + 0.25 = -1.75
        // Table height 0.8 -> center -0.4 relative to base -> -2 + 0.4 = -1.6
        // Bed height 0.4 -> center -0.2 relative to base -> -2 + 0.2 = -1.8
        const initialY = type === 'chair' ? -1.75 : type === 'table' ? -1.6 : -1.8;

        const newItem: FurnitureItem = {
            id: Math.random().toString(36).substr(2, 9),
            type,
            position: [0, initialY, 2], // Spawn closer to camera (Z=2)
            rotation: [0, 0, 0],
        };
        setItems([...items, newItem]);
    };

    const resetItems = () => {
        setItems([]);
    };

    return (
        <div className="rounded-3xl overflow-hidden border border-white/10 bg-black/40 relative aspect-video group flex flex-col">
            {/* 3D Scene Interaction Area - Flexible Height */}
            <div className="flex-grow relative z-0">
                <Scene3D segment={segment} items={items} setItems={setItems} />
            </div>

            {/* Toolbar UI */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 p-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md z-20">
                <button
                    onClick={() => addItem('chair')}
                    className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-black tooltip-trigger group/btn relative"
                    title="의자 추가"
                >
                    <Plus className="w-5 h-5" />
                    <span className="sr-only">의자 추가</span>
                    <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 text-xs bg-black text-white px-2 py-1 rounded opacity-0 group-hover/btn:opacity-100 transition-opacity whitespace-nowrap">의자</span>
                </button>
                <button
                    onClick={() => addItem('table')}
                    className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-black group/btn relative"
                    title="테이블 추가"
                >
                    <div className="w-5 h-5 border-2 border-black rounded-sm" />
                    <span className="sr-only">테이블 추가</span>
                    <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 text-xs bg-black text-white px-2 py-1 rounded opacity-0 group-hover/btn:opacity-100 transition-opacity whitespace-nowrap">테이블</span>
                </button>
                <button
                    onClick={() => addItem('bed')}
                    className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-black group/btn relative"
                    title="침대 추가"
                >
                    <div className="w-5 h-3 border-2 border-black rounded-sm mt-1" />
                    <span className="sr-only">침대 추가</span>
                    <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 text-xs bg-black text-white px-2 py-1 rounded opacity-0 group-hover/btn:opacity-100 transition-opacity whitespace-nowrap">침대</span>
                </button>

                <div className="w-px h-6 bg-white/20 mx-1" />

                <button
                    onClick={resetItems}
                    className="p-3 rounded-full hover:bg-red-500/20 text-red-400 transition-colors group/btn relative"
                    title="초기화"
                >
                    <Trash2 className="w-5 h-5" />
                    <span className="sr-only">초기화</span>
                    <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 text-xs bg-black px-2 py-1 rounded opacity-0 group-hover/btn:opacity-100 transition-opacity whitespace-nowrap">초기화</span>
                </button>
            </div>

            {/* Top Overlay Info */}
            <div className="absolute top-4 left-0 right-0 flex justify-center pointer-events-none z-10">
                {isPatient ? (
                    <div className="text-center px-4 py-2 bg-black/40 backdrop-blur-sm rounded-full border border-white/5 flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-premium-purple" />
                        <span className="text-sm font-bold text-white">디자인 모드: 스마트 안전 케어</span>
                    </div>
                ) : (
                    <div className="text-center px-4 py-2 bg-black/40 backdrop-blur-sm rounded-full border border-white/5 flex items-center gap-2">
                        <Leaf className="w-4 h-4 text-eco-green" />
                        <span className="text-sm font-bold text-white">디자인 모드: 에코 라이프스타일</span>
                    </div>
                )}
            </div>
        </div>
    );
}
