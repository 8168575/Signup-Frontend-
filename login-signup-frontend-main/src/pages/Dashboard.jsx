import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Loader2, Sparkles, Dumbbell, Flame, Target } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { API_URL } from '../lib/api';

const Dashboard = () => {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchDashboard = async () => {
      try {
        const response = await fetch(`${API_URL}/pages/dashboard`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` 
          },
        });

        const data = await response.json();

        if (response.ok && data.msg) {
          setMessage(data.msg);
          setLoading(false);
        } else {
          localStorage.removeItem('token');
          navigate('/login');
        }
      } catch (err) {
        console.error('Failed to fetch dashboard', err);
        localStorage.removeItem('token');
        navigate('/login');
      }
    };

    fetchDashboard();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await fetch(`${API_URL}/pages/logout`, { method: 'POST' });
    } catch (e) {
      // Ignore errors
    }
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-canvas">
        <Loader2 size={32} className="animate-spin text-brand-600" />
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-canvas">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.16),transparent_24%),radial-gradient(circle_at_top_right,rgba(45,212,191,0.12),transparent_22%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_50%)]" />
      <div className="relative z-10 flex items-center justify-between border-b border-border/70 bg-canvas/70 px-5 py-4 backdrop-blur-xl md:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500 text-canvas shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_18px_40px_rgba(34,197,94,0.20)]">
            <Dumbbell size={18} />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold tracking-[0.18em] text-ink-900 uppercase">GYM fitness</h1>
            <p className="text-xs uppercase tracking-[0.26em] text-ink-600">Performance dashboard</p>
          </div>
        </div>
        <Button variant="secondary" onClick={handleLogout} className="px-6 py-2.5">
          <LogOut size={16} className="mr-2" />
          Sign Out
        </Button>
      </div>

      <div className="relative z-10 flex flex-1 items-center justify-center px-5 py-10">
        <div className="grid w-full max-w-6xl gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-[28px] border border-border/70 bg-surface/80 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl md:p-10">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-border/70 bg-canvas/70 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-ink-600">
              <Sparkles size={12} className="text-brand-500" />
              Member area
            </p>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-ink-900 md:text-5xl">
              Welcome to your training dashboard
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-600">
              {message || 'Keep your momentum high, stay consistent, and monitor each workout with purpose.'}
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-border/70 bg-canvas/70 p-4">
                <Target className="text-brand-500" size={18} />
                <p className="mt-3 text-sm font-semibold text-ink-900">Track goals</p>
                <p className="mt-1 text-xs leading-5 text-ink-600">Stay focused on each training milestone.</p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-canvas/70 p-4">
                <Flame className="text-amber-400" size={18} />
                <p className="mt-3 text-sm font-semibold text-ink-900">Push harder</p>
                <p className="mt-1 text-xs leading-5 text-ink-600">Build strength with every session.</p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-canvas/70 p-4">
                <Dumbbell className="text-cyan-300" size={18} />
                <p className="mt-3 text-sm font-semibold text-ink-900">Train smart</p>
                <p className="mt-1 text-xs leading-5 text-ink-600">Keep your routine simple and consistent.</p>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.22),transparent_28%),linear-gradient(180deg,rgba(12,16,24,0.98),rgba(7,10,16,1))] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.30)]">
            <p className="text-[11px] uppercase tracking-[0.24em] text-white/60">Today's focus</p>
            <div className="mt-4 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold text-white">Workout streak</p>
                <p className="mt-1 text-xs leading-5 text-white/60">Keep the streak alive with one more session.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold text-white">Recovery</p>
                <p className="mt-1 text-xs leading-5 text-white/60">Prioritize rest, hydration, and sleep.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold text-white">Nutrition</p>
                <p className="mt-1 text-xs leading-5 text-white/60">Fuel your body before and after training.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
