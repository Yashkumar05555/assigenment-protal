// components/Sidebar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Sidebar() {
  const { user } = useSelector((state) => state.auth);

  return (
    <aside className="w-64 bg-white shadow-lg h-screen fixed left-0 top-16 hidden md:block">
      <nav className="p-4">
        <ul className="space-y-2">
          <li>
            <Link to="/dashboard" className="block p-2 rounded hover:bg-indigo-100">
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/classes" className="block p-2 rounded hover:bg-indigo-100">
              Classes
            </Link>
          </li>
          <li>
            <Link to="/assignments" className="block p-2 rounded hover:bg-indigo-100">
              Assignments
            </Link>
          </li>
          {user?.role === 'teacher' || user?.role === 'admin' ? (
            <li>
              <Link to="/submissions" className="block p-2 rounded hover:bg-indigo-100">
                Submissions
              </Link>
            </li>
          ) : null}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;