'use client'

import React from "react";
import Image from "next/image";
import clsx from "clsx";
import { handleBtnClick } from "../utils/handleBtnClick";


const Button = ({
    children,
    style = "primary",
    src,
    className = "",
    ...props
}) => {
    const baseStyles =
        "hover:cursor-none inline-flex items-center justify-center gap-2 rounded-full font-[400] transition-all duration-200 hover:scale-[0.97]";

    const variants = {
        primary:
            "bg-foreground text-white hover:bg-[#222] active:bg-[#111]",

        secondary:
            "bg-accent text-white hover:bg-accent/50 active:bg-accent",

        outline:
            "border border-black text-black hover:bg-black hover:text-white active:opacity-80",

        danger:
            "bg-red-500 text-white hover:bg-red-600 active:bg-red-700",
    };

    

    return (
        <button
            className={clsx(
                baseStyles,
                variants[style],
                "h-[50px] px-6", // ✅ Default Padding
                className // ✅ Override Allowed
            )}
            {...props}
            data-cursor="2"
            onClick={handleBtnClick(src, props.onClick)}
        >

            {/* Button Text */}
            {children}
        </button>
    );
};

export default Button;
