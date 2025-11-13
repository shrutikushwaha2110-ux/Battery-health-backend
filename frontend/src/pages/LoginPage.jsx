import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../utils/api';
import useAuthStore from '../store/authStore';
import { Input, Button, Alert } from '../components/UI';

export const LoginPage = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setToken, setUser } = useAuthStore();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.username || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const response = await authAPI.login(formData.username, formData.password);
      const { token } = response.data;

      // Decode token to get user info
      const decodedToken = JSON.parse(atob(token.split('.')[1]));
      const user = {
        id: decodedToken.id,
        username: decodedToken.username,
        role: decodedToken.role,
      };

      setToken(token);
      setUser(user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-secondary flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-secondary rounded-lg border border-slate-700 shadow-elevated p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🔋</span>
            </div>
            <h1 className="text-3xl font-bold text-white">Battery Monitor</h1>
            <p className="text-slate-400 mt-2">Sign in to your account</p>
          </div>

          {error && (
            <Alert type="error" message={error} onClose={() => setError('')} />
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Username"
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your username"
              disabled={loading}
            />
            <Input
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              disabled={loading}
            />

            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={loading}
              className="w-full mt-6"
            >
              Sign In
            </Button>
          </form>

          <p className="text-center text-slate-400 mt-4">
            Don't have an account?{' '}
            <a href="/register" className="text-accent hover:text-blue-400 font-semibold">
              Register here
            </a>
          </p>

          <div className="mt-6 pt-6 border-t border-slate-700">
            <p className="text-xs text-slate-500 text-center">
              <strong>Demo Credentials:</strong>
            </p>
            <p className="text-xs text-slate-500 text-center">
              Username: <code className="bg-slate-900 px-2 py-1 rounded">admin</code>
            </p>
            <p className="text-xs text-slate-500 text-center">
              Password: <code className="bg-slate-900 px-2 py-1 rounded">admin@2025</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
