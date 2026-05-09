import React from "react";
import { AuthProvider, ThemeProvider, useAuth, useTheme } from "./context/AppContext";
import LoginPage from "./pages/LoginPage";
import StudentDashboard from "./pages/StudentDashboard";
import FacultyDashboard from "./pages/FacultyDashboard";

function AppContent() {
  const { user } = useAuth();
  const { dark } = useTheme();

  React.useEffect(() => {
    document.body.style.background = dark ? "#0f172a" : "#f8fafc";
  }, [dark]);

  if (!user) return <LoginPage />;
  if (user.role === "student") return <StudentDashboard />;
  if (user.role === "faculty") return <FacultyDashboard />;
  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}
