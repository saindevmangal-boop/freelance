import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    businessName: '',
    defaultHourlyRate: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register({ ...form, defaultHourlyRate: Number(form.defaultHourlyRate) || 0 });
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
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
            Every hour logged. Every invoice accounted for.
          </p>
          <p className="text-sm text-ink-400">
            Set up your business once — clients, projects, and rates all live in one place from
            here on.
          </p>
        </div>
        <p className="text-[11px] font-mono uppercase tracking-widest text-ink-400">
          Est. for independent work
        </p>
      </div>

      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <p className="lg:hidden font-display italic text-2xl text-ink-900 mb-6">FreelanceFlow</p>
          <p className="text-[11px] font-mono uppercase tracking-widest text-forest-600 mb-2">Get started</p>
          <h1 className="font-display text-3xl text-ink-900 mb-6">Create your account</h1>

          {error && (
            <div className="mb-4 text-sm text-clay-600 bg-clay-50 border border-clay-500/20 px-3 py-2 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="text-xs font-medium text-ink-600 mb-1 block">Full name</label>
              <input
                required
                className="field"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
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
                minLength={6}
                className="field"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-ink-600 mb-1 block">Business name</label>
                <input
                  className="field"
                  placeholder="Optional"
                  value={form.businessName}
                  onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-ink-600 mb-1 block">Default rate ($/hr)</label>
                <input
                  type="number"
                  className="field"
                  placeholder="Optional"
                  value={form.defaultHourlyRate}
                  onChange={(e) => setForm({ ...form, defaultHourlyRate: e.target.value })}
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-forest-500 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-forest-600 transition disabled:opacity-50 mt-2"
            >
              {loading ? 'Creating account…' : 'Sign up'}
            </button>
          </form>

          <p className="text-sm text-ink-600 mt-7">
            Already have an account?{' '}
            <Link to="/login" className="text-forest-600 font-medium hover:text-forest-700">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;