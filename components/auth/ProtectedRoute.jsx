"use client";

import { useAuth } from "@/lib/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

export const ProtectedRoute = ({ children, roles = [] }) => {
    const { user, loading, isAuthenticated } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        // Only redirect if we ARE NOT loading and NO USER is found
        if (!loading && !user) {
            router.push(`/login?redirectTo=${pathname}`);
        }

        // Check roles if user is authenticated and not loading
        if (!loading && user && roles.length > 0) {
            const userRole = user?.role || 'faculty';
            if (!roles.includes(userRole)) {
                router.push("/dashboard");
            }
        }
    }, [loading, user, router, pathname, roles]);

    // SHOW LOADER while checking session or if state isn't ready
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#FEF7F8]">
                <div className="text-center">
                    <Loader2 className="w-12 h-12 text-[#22819A] animate-spin mx-auto mb-4" />
                    <p className="text-[#90C2E7] font-black uppercase text-[10px] tracking-widest">Validating Session...</p>
                </div>
            </div>
        );
    }

    // Don't render children if not authenticated
    if (!user) return null;

    // Role check for render-safety
    if (roles.length > 0) {
        const userRole = user?.role || 'faculty';
        if (!roles.includes(userRole)) return null;
    }

    return <>{children}</>;
};
