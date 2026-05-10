"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import Experience from "./Experience";

const Scene = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const experienceRef = useRef<Experience | null>(null);

    useEffect(() => {
        if (!canvasRef.current) return;

        // Initialize Experience
        experienceRef.current = new Experience(canvasRef.current);

        // Cleanup
        return () => {
            experienceRef.current?.destroy();
        };
    }, []);

    return (
        <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
            <canvas ref={canvasRef} className="w-full h-full block" />
        </div>
    );
};

export default Scene;
