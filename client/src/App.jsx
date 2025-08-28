import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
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

function Protected({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <AdminNav />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <Protected>
              <Dashboard />
            </Protected>
          }
        />
        <Route
          path="/admin/users"
          element={
            <Protected>
              <AdminUsers />
            </Protected>
          }
        />
        <Route
          path="/admin/user-edit/:id"
          element={
            <Protected>
              <UserEdit />
            </Protected>
          }
        />
        <Route
          path="/admin/subjects"
          element={
            <Protected>
              <Subjects />
            </Protected>
          }
        />
        <Route
          path="/admin/standards"
          element={
            <Protected>
              <Standards />
            </Protected>
          }
        />
        <Route
          path="/mcq-create"
          element={
            <Protected>
              <MCQCreate />
            </Protected>
          }
        />
        <Route
          path="/mcq-list"
          element={
            <Protected>
              <MCQList />
            </Protected>
          }
        />
        <Route
          path="/paper-create"
          element={
            <Protected>
              <PaperCreate />
            </Protected>
          }
        />
        <Route
          path="/paper-list"
          element={
            <Protected>
              <PaperList />
            </Protected>
          }
        />
        <Route path="/admin/register" element={<RegisterUser />} />
      </Routes>
    </AuthProvider>
  );
}
