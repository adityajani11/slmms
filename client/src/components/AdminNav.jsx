import React from "react";
import { Link } from "react-router-dom";

export default function AdminNav() {
  return (
    <nav className="bg-white shadow p-3 flex gap-4">
      <Link to="/" className="font-semibold">
        Dashboard
      </Link>
      <Link to="/admin/users" className="text-sm">
        Users
      </Link>
      <Link to="/admin/subjects" className="text-sm">
        Subjects
      </Link>
      <Link to="/admin/standards" className="text-sm">
        Standards
      </Link>
      <Link to="/mcq-create" className="text-sm">
        Create MCQ
      </Link>
      <Link to="/paper-create" className="text-sm">
        Create Paper
      </Link>
      <a href="/admin/register" className="hover:text-gray-300">
        Register User
      </a>
    </nav>
  );
}
