'use client'
import { motion, useMotionValue } from "framer-motion"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"

const CustomCursor = () => {
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)
    const [cursorScale, setCursorScale] = useState(1)
    const pathname = usePathname()

    useEffect(() => {
        const moveCursor = (e) => {
            mouseX.set(e.clientX)
            mouseY.set(e.clientY)
        }
        window.addEventListener("mousemove", moveCursor)

        return () => {
            window.removeEventListener("mousemove", moveCursor)
        }
    }, [mouseX, mouseY])

    useEffect(() => {
        const handleMouseOver = (e) => {
            const target = e.target.closest("[data-cursor]")
            if (target) {
                const scaleValue = parseFloat(target.getAttribute("data-cursor")) || 1.5
                setCursorScale(scaleValue)
            } else {
                setCursorScale(1)
            }
        }

        window.addEventListener("mouseover", handleMouseOver)

        return () => {
            window.removeEventListener("mouseover", handleMouseOver)
        }
    }, [])

    return (
        <motion.div
            className="fixed top-0 left-0 w-6 h-6 rounded-full bg-[#50fc00] pointer-events-none z-[9999] mix-blend-difference"
            style={{
                x: mouseX,
                y: mouseY,
                translateX: "-50%",
                translateY: "-50%",
            }}
            animate={{ scale: cursorScale }}
            transition={{
                scale: { type: "spring", stiffness: 400, damping: 25 },
            }}
        />
    )
}

export default CustomCursor
