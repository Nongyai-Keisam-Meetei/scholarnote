'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { BookOpen, Eye, EyeOff, GraduationCap, LogIn } from 'lucide-react';
import { useScholar } from './ScholarProvider';

export function SignInView() {
  const router = useRouter();
  const { userEmail, setUserEmail, setSignedIn, showToast } = useScholar();

  const [email, setEmail] = useState(userEmail || 'maya.lin@university.edu');
  const [password, setPassword] = useState('scholarnotes26');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);

  const handleSignIn = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (email.trim()) {
      setUserEmail(email.trim());
    }
    setSignedIn(true);
    router.push('/');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-light-surface text-light-on-surface">
      <motion.main
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
        className="w-full max-w-md flex flex-col gap-8"
      >
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded bg-light-primary text-light-on-primary flex items-center justify-center">
            <BookOpen className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Scholar Notes
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-balance">
              Sign in with your university account to access class notes,
              slides, and attendance.
            </p>
          </div>
        </div>

        {/* Sign-In Card */}
        <section
          aria-label="Sign in"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-8 flex flex-col gap-6"
        >
          <form onSubmit={handleSignIn} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                University email
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface">
                  Password
                </span>
                <button
                  type="button"
                  onClick={() =>
                    showToast(
                      `Password reset link sent to ${email || 'maya.lin@university.edu'}`
                    )
                  }
                  className="font-label text-label-sm text-light-secondary hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded border border-light-outline-variant bg-light-surface px-3 py-2 pr-10 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface"
                >
                  {showPassword ? (
                    <EyeOff className="w-[18px] h-[18px]" aria-hidden="true" />
                  ) : (
                    <Eye className="w-[18px] h-[18px]" aria-hidden="true" />
                  )}
                </button>
              </div>
            </label>

            <label className="flex items-center gap-2.5 pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={keepSignedIn}
                onChange={(e) => setKeepSignedIn(e.target.checked)}
                className="rounded-sm border-light-outline text-light-primary focus:ring-0"
              />
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Keep me signed in on this desktop
              </span>
            </label>

            <div className="flex flex-col gap-3 pt-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-100"
              >
                <LogIn className="w-[18px] h-[18px]" aria-hidden="true" />
                <span className="font-label text-label-lg">
                  Sign in to Scholar Notes
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleSignIn()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-100"
              >
                <GraduationCap
                  className="w-[18px] h-[18px]"
                  aria-hidden="true"
                />
                <span className="font-label text-label-lg">
                  Continue with Campus SSO
                </span>
              </button>
            </div>
          </form>
        </section>

        <p className="text-center font-mono text-label-sm text-light-on-surface-variant">
          Fall &apos;26 · Collaborative Study Workspace
        </p>
      </motion.main>
    </div>
  );
}
