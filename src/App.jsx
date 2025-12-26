import React, { useState } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PostDetail from './pages/PostDetail';

// Section 5: Declarative Routing Setup [cite: 511-512, 527]
const router = createBrowserRouter([
  { path: "/", element: <Login /> },
  {
    path: "/dashboard",
    element: <ProtectedRoute />, // Section 5.3 [cite: 186, 600]
    children: [
      { path: "", element: <Dashboard /> },
      { path: "post/:postId", element: <PostDetail /> } // Section 5.2 [cite: 110, 569]
    ]
  }
]);

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}