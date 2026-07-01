import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Dumbbell, ArrowRight, Loader2, Sparkles, Flame, ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { GoogleIcon } from '../components/ui/GoogleIcon';
import { TypewriterText } from '../components/ui/TypewriterText';
import { API_URL } from '../lib/api';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${API_URL}/pages/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok && data.token) {
        localStorage.setItem('token', data.token);
        setSuccess('Account created! Entering dashboard...');
        setTimeout(() => {
          navigate('/dashboard');
        }, 1000);
      } else {
        setError(data.msg || data || 'Registration failed');
      }
    } catch (err) {
      setError('Could not connect to the server');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-canvas">
      <header className="sticky top-0 z-10 flex h-[72px] shrink-0 items-center justify-between border-b border-border/70 bg-canvas/75 px-4 backdrop-blur-xl transition-colors md:px-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-canvas shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_18px_40px_rgba(34,197,94,0.20)]">
            <Dumbbell size={18} />
          </div>
          <div>
            <span className="block font-display text-lg font-bold tracking-[0.18em] text-ink-900 uppercase">GYM fitness</span>
            <span className="block text-xs uppercase tracking-[0.28em] text-ink-600">Lift. Recover. Repeat.</span>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-72px)] w-full">
        <div className="flex h-full w-full flex-col px-5 md:px-14 lg:w-[46%] xl:px-20">
          <motion.div 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mx-auto my-auto w-full max-w-[420px]"
          >
            <motion.div layout="position" className="mb-6">
              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface/70 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-ink-600">
                <Sparkles size={12} className="text-brand-500" />
                Join the gym
              </p>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-ink-900 md:text-5xl">
                Start your fitness streak
              </h1>
              <p className="mt-3 max-w-md text-sm leading-6 text-ink-600">
                Create your account and unlock the tools you need to stay on track with every workout.
              </p>
            </motion.div>

            {error && (
              <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-200">
                {error}
              </div>
            )}

            {success && (
              <div className="mb-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-200">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <Input
                label="Email"
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                disabled={isLoading}
                required
              />
              
              <Input
                label="Password"
                id="password"
                type="password"
                placeholder="Min 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                disabled={isLoading}
                required
                minLength="6"
              />

              <Button type="submit" className="mt-1 w-full justify-center" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 size={16} className="mr-2 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create account <ArrowRight size={16} className="ml-1" />
                  </>
                )}
              </Button>
            </form>

            <div className="relative my-5">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-canvas px-4 text-[11px] font-medium uppercase tracking-[0.22em] text-ink-600">Or continue with</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" className="w-full justify-center gap-2 border-border/60 bg-surface/70 transition-all duration-300 ease-out hover:bg-white/5 shadow-sm" type="button" disabled={isLoading}>
                <GoogleIcon className="h-4 w-4" />
                Google
              </Button>
              <Button variant="secondary" className="w-full justify-center gap-2 border-border/60 bg-surface/70 transition-all duration-300 ease-out hover:bg-white/5 shadow-sm" type="button" disabled={isLoading}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </Button>
            </div>

            <p className="mt-5 text-center text-sm text-ink-600">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-brand-600 hover:text-brand-700 hover:underline outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 rounded disabled:opacity-50 disabled:pointer-events-none">
                Sign in
              </Link>
            </p>
          </motion.div>
        </div>

        <div className="relative hidden w-[54%] overflow-hidden border-l border-border/70 lg:block">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,197,94,0.18),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(45,212,191,0.12),transparent_24%),radial-gradient(circle_at_50%_90%,rgba(255,255,255,0.05),transparent_28%),linear-gradient(135deg,rgba(7,10,16,0.96),rgba(12,16,24,1))]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:42px_42px] opacity-20" />

          <div className="absolute left-8 top-8 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-md">
            <p className="text-[11px] uppercase tracking-[0.24em] text-ink-600">Workout mode</p>
            <p className="mt-1 text-lg font-semibold text-white">Built for discipline</p>
          </div>

          <div className="absolute inset-0 flex items-center justify-center px-10">
            <div className="max-w-xl text-center">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.26em] text-emerald-300">
                <Flame size={12} />
                Strength and conditioning
              </p>
              <h2 className="font-display text-5xl font-semibold tracking-tight text-white drop-shadow-sm">
                <TypewriterText text="Train harder. Build stronger." />
              </h2>
              <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/70">
                Track workouts, stay consistent, and keep your focus locked on progress. The entire interface is now built as a proper dark gym experience.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-4 text-left">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                  <ShieldCheck className="mb-3 text-emerald-300" size={18} />
                  <p className="text-sm font-semibold text-white">Secure login</p>
                  <p className="mt-1 text-xs leading-5 text-white/60">JWT protected access</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                  <Dumbbell className="mb-3 text-cyan-300" size={18} />
                  <p className="text-sm font-semibold text-white">Training focused</p>
                  <p className="mt-1 text-xs leading-5 text-white/60">Built for fitness users</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                  <Sparkles className="mb-3 text-lime-300" size={18} />
                  <p className="text-sm font-semibold text-white">Fast flow</p>
                  <p className="mt-1 text-xs leading-5 text-white/60">Quick signup and access</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
