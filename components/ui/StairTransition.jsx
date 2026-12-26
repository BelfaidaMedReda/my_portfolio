"use client";

import { AnimatePresence,easeInOut,motion } from "framer-motion";
import { usePathname } from "next/navigation";

//components
import { Stairs } from "./Stairs";

export const StairTransition = () => {
    const pathname = usePathname();
    return (
        <>
            <AnimatePresence mode="wait">
                <div key={pathname}>
                    <div className="h-screen w-screen fixed inset-0
                    pointer-events-none z-[50] flex">
                        <Stairs />
                    </div>
                    <motion.div 
                    className="h-screen w-screen fixed inset-0 z-[40] bg-primary pointer-events-none"
                    initial={{ opacity:1 }}
                    animate={{
                        opacity:0,
                        transition:{ delay:1, duration:0.4, ease:"easeInOut"},
                    }}
                    />
                </div>
            </AnimatePresence>
            
        </>
    )
}
