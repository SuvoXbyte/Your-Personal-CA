import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './components/common/Toast';
import Layout from './components/layout/Layout';

// Pages
import DashboardPage from './pages/DashboardPage';
import ObligationsPage from './pages/ObligationsPage';
import ExpensesPage from './pages/ExpensesPage';
import BudgetsPage from './pages/BudgetsPage';
import AccountPage from './pages/AccountPage';
import ExportPage from './pages/ExportPage';
import AuthPage from './pages/AuthPage';
import { AuthProvider, useAuth } from './auth';

function Private({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <p>Loading…</p>;
  return user ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <AuthProvider><ToastProvider>
      <Router><Routes>
        <Route path="/login" element={<AuthPage />} />
        <Route path="*" element={<Private><Layout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/obligations" element={<ObligationsPage />} />
            <Route path="/expenses" element={<ExpensesPage />} />
            <Route path="/budgets" element={<BudgetsPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/export" element={<ExportPage />} />
          </Routes>
        </Layout></Private>} />
      </Routes></Router>
    </ToastProvider></AuthProvider>
  );
}

export default App;
