import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

export default function DashboardLayout({ children }) {
    return (
        <ProtectedRoute roles={["faculty", "admin"]}>
            {children}
        </ProtectedRoute>
    );
}
