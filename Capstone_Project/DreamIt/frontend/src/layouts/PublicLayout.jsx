import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Logo } from '../components/common/Logo';
import { Button } from '../components/common/Button';
import { APP_FULL_TITLE, APP_TAGLINE } from '../utils/constants';

export function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" className="shrink-0">
            <Logo />
          </Link>
          <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-[13px] font-medium text-[#475569]">
            <a href="/#home" className="hover:text-[#0F172A]">Home</a>
            <a href="/#features" className="hover:text-[#0F172A]">Features</a>
            <a href="/#how-it-works" className="hover:text-[#0F172A]">How It Works</a>
            <a href="/#about" className="hover:text-[#0F172A]">About</a>
          </nav>
          <div className="flex items-center gap-2 shrink-0">
            <Link to="/login">
              <Button variant="secondary" size="sm">Login</Button>
            </Link>
            <Link to="/register/student">
              <Button variant="primary" size="sm">Register</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-[#E2E8F0] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-[12px] text-[#64748B] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="font-medium text-[#0F172A]">{APP_FULL_TITLE}</p>
            <p>{APP_TAGLINE}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/login" className="hover:text-[#0F172A]">Sign In</Link>
            <Link to="/register/student" className="hover:text-[#0F172A]">Student Registration</Link>
            <Link to="/register/recruiter" className="hover:text-[#0F172A]">Recruiter Registration</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
