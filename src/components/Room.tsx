"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

interface RoomProps {
    segment: string;
}

export default function Room({ segment }: RoomProps) {
    const isPatient = segment === 'patient';
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            // subtle rotation for liveliness
            groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.1;
        }
    });

    return (
        <group ref={groupRef}>
            {/* === STRUCTURE: Standard Apartment Layout (approx 8m x 6m scaled down) === */}

            {/* Main Floor (Living Area) - Wood style */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
                <planeGeometry args={[10, 8]} />
                <meshStandardMaterial color={isPatient ? "#e3dac9" : "#d7ccc8"} /> {/* Warm wood tones */}
            </mesh>

            {/* Back Wall (Main Wall) */}
            <mesh position={[0, 1, -4]} receiveShadow>
                <boxGeometry args={[10, 6, 0.2]} />
                <meshStandardMaterial color="#f5f5f5" />
            </mesh>

            {/* Side Wall (Left) */}
            <mesh position={[-5, 1, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
                <boxGeometry args={[8, 6, 0.2]} />
                <meshStandardMaterial color="#fafafa" />
            </mesh>

            {/* Side Wall (Right) with Window cutout representation */}
            <group position={[5, 1, 0]} rotation={[0, Math.PI / 2, 0]}>
                {/* Wall parts around window */}
                <mesh position={[0, 2, 0]}> {/* Top lintel */}
                    <boxGeometry args={[8, 2, 0.2]} />
                    <meshStandardMaterial color="#fafafa" />
                </mesh>
                <mesh position={[0, -2, 0]}> {/* Bottom sill */}
                    <boxGeometry args={[8, 2, 0.2]} />
                    <meshStandardMaterial color="#fafafa" />
                </mesh>
                <mesh position={[-3, 0, 0]}> {/* Left side */}
                    <boxGeometry args={[2, 2, 0.2]} />
                    <meshStandardMaterial color="#fafafa" />
                </mesh>
                <mesh position={[3, 0, 0]}> {/* Right side */}
                    <boxGeometry args={[2, 2, 0.2]} />
                    <meshStandardMaterial color="#fafafa" />
                </mesh>
                {/* Window Glass */}
                <mesh position={[0, 0, 0]}>
                    <planeGeometry args={[4, 2]} />
                    <meshPhysicalMaterial
                        color="#87ceeb"
                        transparent
                        opacity={0.3}
                        roughness={0}
                        metalness={0.8}
                    />
                </mesh>
            </group>

            {/* Baseboards (Molding) */}
            <mesh position={[0, -1.9, -3.9]}>
                <boxGeometry args={[10, 0.2, 0.1]} />
                <meshStandardMaterial color="#5d4037" />
            </mesh>

            {/* === DYNAMIC SEGMENT FEATURES === */}
            {isPatient ? (
                // Safe Handrails & Accessibility Features
                <group>
                    {/* Continuous Safety Rail along back wall */}
                    <mesh position={[0, -0.5, -3.8]} rotation={[0, 0, Math.PI / 2]}>
                        <cylinderGeometry args={[0.05, 0.05, 9]} />
                        <meshStandardMaterial color="#8B5CF6" />
                    </mesh>

                    <Text position={[0, 0.5, -3.8]} color="#8B5CF6" fontSize={0.3}>
                        전구역 안전바 설치
                    </Text>

                    {/* Non-slip Flooring Highlight Area */}
                    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.99, 1]}>
                        <planeGeometry args={[4, 4]} />
                        <meshStandardMaterial color="#e1bee7" transparent opacity={0.3} />
                    </mesh>
                    <Text position={[0, -1.9, 1]} rotation={[-Math.PI / 2, 0, 0]} color="#7b1fa2" fontSize={0.3}>
                        미끄럼 방지 타일
                    </Text>
                </group>
            ) : (
                // Eco & Lifestyle Features
                <group>
                    {/* Large Potted Plant by the window */}
                    <group position={[4, -2, 2]}>
                        <mesh position={[0, 0.4, 0]}>
                            <cylinderGeometry args={[0.4, 0.3, 0.8]} />
                            <meshStandardMaterial color="#5d4037" />
                        </mesh>
                        <mesh position={[0, 1.5, 0]}>
                            <dodecahedronGeometry args={[0.8]} />
                            <meshStandardMaterial color="#2e7d32" />
                        </mesh>
                    </group>

                    <Text position={[4, -0.5, 2]} color="#2e7d32" fontSize={0.3}>
                        공기 정화 식물
                    </Text>

                    {/* Gallery Wall Art */}
                    <mesh position={[-2, 1, -3.9]}>
                        <boxGeometry args={[1.5, 2, 0.1]} />
                        <meshStandardMaterial color="#fff" />
                    </mesh>
                    <mesh position={[-2, 1, -3.84]}>
                        <boxGeometry args={[1.3, 1.8, 0.01]} />
                        <meshStandardMaterial color="#333" />
                    </mesh>
                </group>
            )}

            {/* Central Furniture Stand-in */}
            <mesh position={[0, -1.5, 0]}>
                <boxGeometry args={[3, 1, 2]} />
                <meshStandardMaterial color={isPatient ? "#ddd" : "#a1887f"} />
            </mesh>
        </group>
    );
}
