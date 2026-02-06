'use client'
import React, { useEffect } from 'react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Lenis from 'lenis'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'


const ClientLayout = ({ children }) => {

    useEffect(() => {
        const lenis = new Lenis();
        let animationFrameId;

        function raf(time) {
            lenis.raf(time);
            animationFrameId = requestAnimationFrame(raf);
        }
        animationFrameId = requestAnimationFrame(raf);

        return () => {
            if (animationFrameId) cancelAnimationFrame(animationFrameId);
            if (lenis) lenis.destroy && lenis.destroy();
        };
    }, []);

    return (
        <>
            <span className='hidden lg:block'>
                <CustomCursor />
            </span>

            <Navbar />


            {children}

            <SpeedInsights />

        </>
    )
}

export default ClientLayout