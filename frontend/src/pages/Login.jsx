import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between bg-ink-900 text-paper px-14 py-12 ledger-lines">
        <p className="font-display italic text-3xl text-white">FreelanceFlow</p>
        <div className="max-w-sm">
          <p className="font-display text-3xl leading-snug text-white mb-4">
            "Trello for tasks, Excel for finances, Word for invoices" — replaced with one dashboard.
          </p>
          <p className="text-sm text-ink-400">
            Clients, projects, hours, and invoices — kept in one ledger, the way freelance work
            actually happens.
          </p>
        </div>
        <p className="text-[11px] font-mono uppercase tracking-widest text-ink-400">
          Est. for independent work
        </p>
      </div>

      <div className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <p className="lg:hidden font-display italic text-2xl text-ink-900 mb-8">FreelanceFlow</p>
          <p className="text-[11px] font-mono uppercase tracking-widest text-forest-600 mb-2">Sign in</p>
          <h1 className="font-display text-3xl text-ink-900 mb-8">Welcome back</h1>

          {error && (
            <div className="mb-4 text-sm text-clay-600 bg-clay-50 border border-clay-500/20 px-3 py-2 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="text-xs font-medium text-ink-600 mb-1 block">Email</label>
              <input
                type="email"
                required
                className="field"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-ink-600 mb-1 block">Password</label>
              <input
                type="password"
                required
                className="field"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-forest-500 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-forest-600 transition disabled:opacity-50 mt-2"
            >
              {loading ? 'Logging in…' : 'Log in'}
            </button>
          </form>

          <p className="text-sm text-ink-600 mt-7">
            Don't have an account?{' '}
            <Link to="/register" className="text-forest-600 font-medium hover:text-forest-700">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;