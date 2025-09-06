// client/src/App.jsx
import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import RegisterUser from "./pages/RegisterUser";
import Dashboard from "./pages/Dashboard";
import AdminNav from "./components/AdminNav";
import AdminUsers from "./pages/AdminUsers";
import UserEdit from "./pages/UserEdit";
import Subjects from "./pages/Subjects";
import Standards from "./pages/Standards";
import MCQCreate from "./pages/MCQCreate";
import MCQList from "./pages/MCQList";
import PaperCreate from "./pages/PaperCreate";
import PaperList from "./pages/PaperList";
import { AuthProvider, useAuth } from "./contexts/AuthContext";

// Protected route wrapper
function Protected({ children, role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login/admin" />; // default redirect

  if (role && user.role !== role) {
    return <Navigate to={`/login/${role}`} />; // prevent role mismatch
  }

  return children;
}

function Layout({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  // Hide AdminNav on login routes
  const hideNav = location.pathname.startsWith("/login");

  return (
    <>
      {!hideNav && user?.role === "admin" && <AdminNav />}
      {children}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Layout>
        <Routes>
          {/* Generalized login */}
          <Route path="/login/:role" element={<Login />} />

          {/* Dashboards per role */}
          <Route
            path="/admin/dashboard"
            element={
              <Protected role="admin">
                <Dashboard />
              </Protected>
            }
          />
          <Route
            path="/staff/dashboard"
            element={
              <Protected role="staff">
                <Dashboard />
              </Protected>
            }
          />
          <Route
            path="/student/dashboard"
            element={
              <Protected role="student">
                <Dashboard />
              </Protected>
            }
          />

          {/* Admin-only routes */}
          <Route
            path="/admin/users"
            element={
              <Protected role="admin">
                <AdminUsers />
              </Protected>
            }
          />
          <Route
            path="/admin/user-edit/:id"
            element={
              <Protected role="admin">
                <UserEdit />
              </Protected>
            }
          />
          <Route
            path="/admin/subjects"
            element={
              <Protected role="admin">
                <Subjects />
              </Protected>
            }
          />
          <Route
            path="/admin/standards"
            element={
              <Protected role="admin">
                <Standards />
              </Protected>
            }
          />
          <Route
            path="/mcq-create"
            element={
              <Protected role="admin">
                <MCQCreate />
              </Protected>
            }
          />
          <Route
            path="/mcq-list"
            element={
              <Protected role="admin">
                <MCQList />
              </Protected>
            }
          />
          <Route
            path="/paper-create"
            element={
              <Protected role="admin">
                <PaperCreate />
              </Protected>
            }
          />
          <Route
            path="/paper-list"
            element={
              <Protected role="admin">
                <PaperList />
              </Protected>
            }
          />
          <Route path="/admin/register" element={<RegisterUser />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/login/admin" />} />
        </Routes>
      </Layout>
    </AuthProvider>
  );
}
