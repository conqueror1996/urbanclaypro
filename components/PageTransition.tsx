'use client';

import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function PageTransition({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const isStudio = pathname?.startsWith('/studio');

    if (isStudio) return <>{children}</>;

    // Only key on pathname — NOT range. Range switch handled by RangeTransition sweep.
    // Keying on range caused full page remount = jump.
    return (
        <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
                duration: 0.2,
                ease: 'easeOut'
            }}
            className="min-h-screen bg-[var(--sand)] relative transform-gpu overflow-x-hidden"
        >
            {children}
        </motion.div>
    );
}
