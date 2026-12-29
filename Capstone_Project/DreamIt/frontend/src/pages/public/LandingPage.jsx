import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { useAppData } from '../../context/AppDataContext';
import { computePlacementAnalytics } from '../../utils/analytics';

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Profile & Verification',
    description: 'Students complete academic profiles and upload resumes; Placement Officers verify records.',
  },
  {
    step: '02',
    title: 'Drives & Eligibility',
    description: 'Approved recruiters publish placement drives with CGPA, backlog, and department criteria.',
  },
  {
    step: '03',
    title: 'Tests & Interviews',
    description: 'Manage aptitude and technical assessments, shortlists, and online or offline interview schedules.',
  },
  {
    step: '04',
    title: 'Selections & Analytics',
    description: 'Publish final offers, trigger student notifications, and update department-level placement metrics.',
  },
];

const FEATURES = [
  { icon: ShieldCheck, title: 'Automated Eligibility Checking', desc: 'Evaluates CGPA, 10th/12th scores, active backlogs, department, and verification status before application.' },
  { icon: Briefcase, title: 'Placement Drive Lifecycle', desc: 'Create, publish, monitor, close, and archive recruitment drives from a centralized workspace.' },
  { icon: ClipboardCheck, title: 'Assessment Tracking', desc: 'Record aptitude and technical test scores with automatic qualifying cutoff evaluation.' },
  { icon: Calendar, title: 'Interview Scheduling', desc: 'Schedule online and offline interview rounds with automated student notifications.' },
  { icon: BarChart3, title: 'Real-Time Analytics', desc: 'Monitor unique placed students, placement percentages, packages, and department trends.' },
  { icon: FileText, title: 'Microservices-Ready Architecture', desc: 'Clean Axios service layer structured for future Spring Boot and JWT integration.' },
];

export function LandingPage() {
  const { students, companies, drives, applications, selectionResults, interviews } = useAppData();

  const analytics = useMemo(
    () =>
      computePlacementAnalytics({
        students,
        companies,
        drives,
        applications,
        selectionResults,
        interviews,
      }),
    [students, companies, drives, applications, selectionResults, interviews]
  );

  return (
    <div id="home" className="bg-[#F8FAFC]">
      {/* Compact Hero Section */}
      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[12px] font-medium text-[#475569]">
              <GraduationCap className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              DreamIT · University Placement Management System
            </p>
            <h1 className="mt-4 text-[32px] font-semibold tracking-tight text-[#0F172A] sm:text-[36px] leading-[1.15]">
              Your Career Starts Here.
            </h1>
            <p className="mt-3 text-[15px] text-[#64748B] leading-relaxed">
              DreamIT connects students, universities, and recruiters through a centralized platform
              that simplifies campus recruitment and placement management.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/register/student">
                <Button variant="primary" size="lg">
                  Get Started
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="secondary" size="lg">Sign In</Button>
              </Link>
            </div>
          </div>

          {/* Placement Statistics Strip */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Registered Students', value: analytics.overview.totalStudents },
              { label: 'Participating Companies', value: analytics.overview.totalCompanies },
              { label: 'Active Drives', value: analytics.overview.activeDrives },
              { label: 'Placement Rate', value: `${analytics.overview.placementPercentage}%` },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3"
              >
                <p className="text-[22px] font-semibold text-[#0F172A] tabular-nums">{item.value}</p>
                <p className="text-[12px] text-[#64748B]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role Benefits */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6">
          <h2 className="text-[20px] font-semibold text-[#0F172A]">Built for every placement stakeholder</h2>
          <p className="mt-1 text-[14px] text-[#64748B]">
            Dedicated role-based portals sharing a single unified placement workflow.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              icon: GraduationCap,
              title: 'For Students',
              points: [
                'Maintain verified academic and skills profiles',
                'Check instant eligibility before applying',
                'Track applications, test scores, and interviews',
              ],
              cta: { label: 'Student Registration', to: '/register/student' },
            },
            {
              icon: Users,
              title: 'For Placement Officers',
              points: [
                'Verify student records and approve recruiters',
                'Configure campus eligibility criteria',
                'Monitor real-time placement analytics and CSV exports',
              ],
              cta: { label: 'Admin Sign In', to: '/login' },
            },
            {
              icon: Building2,
              title: 'For Recruiters',
              points: [
                'Publish drives and manage eligible applicants',
                'Record aptitude and technical test scores',
                'Schedule interviews and issue final selections',
              ],
              cta: { label: 'Recruiter Registration', to: '/register/recruiter' },
            },
          ].map((role) => (
            <div
              key={role.title}
              className="flex flex-col rounded-[8px] border border-[#E2E8F0] bg-white p-5"
            >
              <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#2563EB]">
                <role.icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="text-[16px] font-semibold text-[#0F172A]">{role.title}</h3>
              <ul className="mt-3 flex-1 space-y-2 text-[13px] text-[#475569]">
                {role.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16A34A]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={role.cta.to}
                className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium text-[#2563EB] hover:underline"
              >
                {role.cta.label}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-y border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="mb-6">
            <h2 className="text-[20px] font-semibold text-[#0F172A]">How the placement process works</h2>
            <p className="mt-1 text-[14px] text-[#64748B]">
              A transparent four-stage workflow from registration through final selection.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] p-4"
              >
                <span className="text-[12px] font-semibold text-[#2563EB] tabular-nums">
                  STEP {item.step}
                </span>
                <h3 className="mt-1.5 text-[14px] font-semibold text-[#0F172A]">{item.title}</h3>
                <p className="mt-1 text-[13px] text-[#64748B] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6">
          <h2 className="text-[20px] font-semibold text-[#0F172A]">Platform features</h2>
          <p className="mt-1 text-[14px] text-[#64748B]">
            Engineered for usability, auditability, and seamless future integration with Spring Boot microservices.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-[8px] border border-[#E2E8F0] bg-white p-5">
              <f.icon className="h-4.5 w-4.5 text-[#2563EB]" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-3 text-[15px] font-semibold text-[#0F172A]">{f.title}</h3>
              <p className="mt-1 text-[13px] text-[#64748B] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sample Participating Companies */}
      <section id="about" className="border-t border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="mb-5">
            <h2 className="text-[20px] font-semibold text-[#0F172A]">Recruiting Companies</h2>
            <p className="mt-1 text-[13px] text-[#64748B]">
              Organizations connected through the DreamIT campus placement portal.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {companies.slice(0, 10).map((c) => (
              <div
                key={c.id}
                className="flex items-center gap-2.5 rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border border-[#E2E8F0] bg-white text-[11px] font-semibold text-[#0F172A]">
                  {c.initials}
                </span>
                <span className="truncate text-[13px] font-medium text-[#0F172A]">{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
