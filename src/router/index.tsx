import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Home from '../pages/Home';
import Login from '../pages/Login';
import AuthCallback from '../pages/AuthCallback';
import QuestionList from '../pages/questions/QuestionList';
import QuestionDetail from '../pages/questions/QuestionDetail';
import Profile from '../pages/Profile';
import AdminDashboard from '../pages/admin/Dashboard';
import QuestionForm from '../pages/admin/QuestionForm';
import TestCaseManager from '../pages/admin/TestCaseManager';
import SolutionManager from '../pages/admin/SolutionManager';
import ProtectedRoute from './ProtectedRoute';
import AdminRoute from './AdminRoute';

export function RouterProvider() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/auth/callback" element={<AuthCallback />} />

        <Route path="/questions" element={<QuestionList />} />
        <Route path="/questions/:slug" element={<QuestionDetail />} />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/questions/new"
          element={
            <AdminRoute>
              <QuestionForm />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/questions/:id/edit"
          element={
            <AdminRoute>
              <QuestionForm />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/questions/:id/test-cases"
          element={
            <AdminRoute>
              <TestCaseManager />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/questions/:id/solutions"
          element={
            <AdminRoute>
              <SolutionManager />
            </AdminRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

