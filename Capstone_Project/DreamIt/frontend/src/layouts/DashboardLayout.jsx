import React, { useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  ChevronRight,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  User,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { Logo } from '../components/common/Logo';
import { DropdownMenu } from '../components/common/DropdownMenu';
import { useAuth } from '../context/AuthContext';
import { useAppData } from '../context/AppDataContext';
import { ROLE_LABELS } from '../utils/constants';
import { getInitials } from '../utils/formatters';

function formatBreadcrumb(segment) {
  if (!segment) return 'Dashboard';
  if (segment.startsWith('drv-')) return 'Drive Details';
  return segment
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function DashboardLayout({ navItems, rolePrefix, roleTitle }) {
  const { user, logout } = useAuth();
  const { notifications } = useAppData();
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const unreadCount = useMemo(() => {
    if (!user) return 0;
    return notifications.filter(
      (n) =>
        !n.read &&
        n.recipientRole === user.role &&
        (user.role === 'admin' || n.recipientId === user.id || n.recipientId === user.studentId || n.recipientId === user.recruiterId)
    ).length;
  }, [notifications, user]);

  const segments = location.pathname.split('/').filter(Boolean);
  const breadcrumbs = segments.map((seg, i) => ({
    label: i === 0 ? roleTitle : formatBreadcrumb(seg),
    path: '/' + segments.slice(0, i + 1).join('/'),
    isLast: i === segments.length - 1,
  }));

  const handleLogout = async () => {
    await logout();
    toast.success('Signed out of DreamIT.');
    navigate('/login');
  };

  const handleGlobalSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    if (user?.role === 'student') {
      navigate(`${rolePrefix}/drives?q=${encodeURIComponent(q)}`);
    } else if (user?.role === 'admin') {
      navigate(`${rolePrefix}/students?q=${encodeURIComponent(q)}`);
    } else {
      navigate(`${rolePrefix}/applicants?q=${encodeURIComponent(q)}`);
    }
  };

  const renderNavLinks = (isMobile = false) => (
    <ul className="space-y-0.5 px-2.5 py-3">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.end}
              onClick={() => isMobile && setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-[6px] px-2.5 py-2 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EFF6FF] text-[#2563EB]'
                    : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                } ${collapsed && !isMobile ? 'justify-center px-0' : ''}`
              }
              title={collapsed && !isMobile ? item.label : undefined}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              {(!collapsed || isMobile) && (
                <span className="truncate flex-1">{item.label}</span>
              )}
              {(!collapsed || isMobile) && item.badgeKey === 'notifications' && unreadCount > 0 && (
                <span className="rounded-[4px] bg-[#EFF6FF] px-1.5 py-0.5 text-[11px] font-semibold text-[#2563EB] tabular-nums">
                  {unreadCount}
                </span>
              )}
            </NavLink>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] text-[#0F172A]">
      <a
        href="#main-content"
        className="visually-hidden fixed left-4 top-4 z-50 rounded-[6px] bg-[#2563EB] px-3 py-2 text-[13px] font-medium text-white"
      >
        Skip to main content
      </a>

      {/* Desktop Fixed Sidebar */}
      <aside
        className={`hidden lg:flex lg:flex-col lg:shrink-0 border-r border-[#E2E8F0] bg-white sticky top-0 h-screen transition-[width] duration-150 ${
          collapsed ? 'w-[64px]' : 'w-[240px]'
        }`}
      >
        <div className="flex h-14 items-center justify-between border-b border-[#E2E8F0] px-3.5">
          <Link to={rolePrefix} className="min-w-0">
            <Logo compact={collapsed} />
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A] cursor-pointer"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
            ) : (
              <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <nav aria-label={`${roleTitle} navigation`} className="flex-1 overflow-y-auto">
          {renderNavLinks(false)}
        </nav>

        <div className="border-t border-[#E2E8F0] p-2.5">
          <button
            type="button"
            onClick={handleLogout}
            className={`flex w-full items-center gap-2.5 rounded-[6px] px-2.5 py-2 text-[13px] font-medium text-[#64748B] hover:bg-[#FEF2F2] hover:text-[#DC2626] transition-colors cursor-pointer ${
              collapsed ? 'justify-center px-0' : ''
            }`}
            title={collapsed ? 'Logout' : undefined}
          >
            <LogOut className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0F172A]/35"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex w-[264px] max-w-[85vw] flex-col bg-white border-r border-[#E2E8F0] h-full">
            <div className="flex h-14 items-center justify-between border-b border-[#E2E8F0] px-4">
              <Logo />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-[#64748B] hover:bg-[#F1F5F9] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto">
              {renderNavLinks(true)}
            </nav>
            <div className="border-t border-[#E2E8F0] p-3">
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-2.5 rounded-[6px] px-2.5 py-2 text-[13px] font-medium text-[#DC2626] hover:bg-[#FEF2F2] cursor-pointer"
              >
                <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Logout</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[#E2E8F0] bg-white px-4 lg:px-6">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-8 w-8 lg:hidden shrink-0 items-center justify-center rounded-[6px] border border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC] cursor-pointer"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] min-w-0 overflow-hidden">
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb.path}>
                  {idx > 0 && (
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                  )}
                  {crumb.isLast ? (
                    <span className="truncate font-medium text-[#0F172A]">{crumb.label}</span>
                  ) : (
                    <Link
                      to={crumb.path}
                      className="hidden sm:inline truncate text-[#64748B] hover:text-[#0F172A]"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </React.Fragment>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <form onSubmit={handleGlobalSearch} className="hidden md:block relative">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  user?.role === 'student'
                    ? 'Search drives...'
                    : user?.role === 'admin'
                      ? 'Search students...'
                      : 'Search applicants...'
                }
                aria-label="Global search"
                className="h-8 w-52 lg:w-64 rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] pl-8 pr-3 text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </form>

            <Link
              to={`${rolePrefix}/notifications`}
              aria-label={`Notifications (${unreadCount} unread)`}
              className="relative inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
            >
              <Bell className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#2563EB] px-1 text-[10px] font-semibold text-white tabular-nums">
                  {unreadCount}
                </span>
              )}
            </Link>

            <DropdownMenu
              header={
                <div>
                  <p className="text-[13px] font-semibold text-[#0F172A] truncate">{user?.name}</p>
                  <p className="text-[12px] text-[#64748B] truncate">{user?.email}</p>
                  <span className="mt-1 inline-block rounded-[4px] bg-[#F1F5F9] px-1.5 py-0.5 text-[11px] font-medium text-[#475569]">
                    {ROLE_LABELS[user?.role] || user?.role}
                  </span>
                </div>
              }
              trigger={() => (
                <button
                  type="button"
                  aria-label="Open user profile menu"
                  className="inline-flex h-8 items-center gap-2 rounded-[6px] border border-[#E2E8F0] bg-white pl-1.5 pr-2.5 text-[13px] font-medium text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-[4px] bg-[#F1F5F9] text-[11px] font-semibold text-[#0F172A]">
                    {getInitials(user?.name)}
                  </span>
                  <span className="hidden sm:inline max-w-[120px] truncate">{user?.name}</span>
                </button>
              )}
              items={[
                {
                  label: user?.role === 'recruiter' ? 'Company Profile' : 'Profile',
                  icon: User,
                  onClick: () =>
                    navigate(
                      user?.role === 'student'
                        ? `${rolePrefix}/profile`
                        : user?.role === 'recruiter'
                          ? `${rolePrefix}/company`
                          : `${rolePrefix}/settings`
                    ),
                },
                {
                  label: 'Settings',
                  icon: Settings,
                  onClick: () => navigate(`${rolePrefix}/settings`),
                },
                { divider: true },
                {
                  label: 'Sign out',
                  icon: LogOut,
                  danger: true,
                  onClick: handleLogout,
                },
              ]}
            />
          </div>
        </header>

        <main id="main-content" className="flex-1 px-4 py-6 lg:px-6 max-w-[1400px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
