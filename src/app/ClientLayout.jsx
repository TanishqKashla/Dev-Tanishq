'use client'
import React, { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Lenis from 'lenis'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'


const ClientLayout = ({ children }) => {
    const pathname = usePathname();

    useEffect(() => {
        // ============= MINIMAL SCROLL REVEAL ANIMATION ===============
        const revealObserver = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("in-view");
                        obs.unobserve(entry.target); // reveal once
                    }
                });
            },
            {
                threshold: 0.1, // Trigger when just a small part is visible...
                rootMargin: "0px 0px -20% 0px", // ...strictly within the top 80% (delayed by 20%)
            }
        );

        const targets = document.querySelectorAll(".animate-section");
        targets.forEach((el) => {
            revealObserver.observe(el);
        });

        return () => {
            targets.forEach((el) => {
                revealObserver.unobserve(el);
            });
            revealObserver.disconnect();
        };
    }, [pathname]);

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