import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import TimeTracker from './pages/TimeTracker';
import Invoices from './pages/Invoices';
import { useAuth } from './context/AuthContext';

function AppShell({ children }) {
  const { user } = useAuth();
  if (!user) {
    return <main className="min-h-screen">{children}</main>;
  }
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 min-w-0 px-8 py-8 max-w-5xl">{children}</main>
    </div>
  );
}

function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<PrivateRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/time" element={<TimeTracker />} />
          <Route path="/invoices" element={<Invoices />} />
        </Route>
      </Routes>
    </AppShell>
  );
}

export default App;