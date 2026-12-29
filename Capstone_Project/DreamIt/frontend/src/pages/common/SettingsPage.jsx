import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardHeader } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { InputField } from '../../components/forms/FormField';
import { useAuth } from '../../context/AuthContext';
import { ROLE_LABELS } from '../../utils/constants';

export function SettingsPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [prefs, setPrefs] = useState({
    driveAlerts: true,
    interviewAlerts: true,
    resultAlerts: true,
    weeklyDigest: false,
  });
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [pwError, setPwError] = useState('');

  const handleSavePrefs = () => {
    toast.success('Notification preferences saved.');
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (!passwords.current) {
      setPwError('Enter your current password.');
      return;
    }
    if (passwords.next.length < 8) {
      setPwError('New password must be at least 8 characters.');
      return;
    }
    if (passwords.next !== passwords.confirm) {
      setPwError('New passwords do not match.');
      return;
    }
    setPwError('');
    setPasswords({ current: '', next: '', confirm: '' });
    toast.success('Password updated successfully.');
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader
        title="Settings"
        description="Manage your account preferences, password, and active session."
      />

      <Card>
        <CardHeader title="Account Summary" subtitle="Your current profile details" />
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3 text-[13px]">
          <div>
            <dt className="text-[#64748B]">Name</dt>
            <dd className="mt-0.5 font-medium text-[#0F172A]">{user?.name}</dd>
          </div>
          <div>
            <dt className="text-[#64748B]">Email</dt>
            <dd className="mt-0.5 font-medium text-[#0F172A] break-all">{user?.email}</dd>
          </div>
          <div>
            <dt className="text-[#64748B]">Role</dt>
            <dd className="mt-0.5 font-medium text-[#0F172A]">{ROLE_LABELS[user?.role]}</dd>
          </div>
        </dl>
      </Card>

      <Card>
        <CardHeader
          title="Notification Preferences"
          subtitle="Choose which placement events appear prominently in your feed"
        />
        <div className="space-y-3">
          {[
            { key: 'driveAlerts', label: 'New eligible placement drives' },
            { key: 'interviewAlerts', label: 'Interview scheduling and rescheduling alerts' },
            { key: 'resultAlerts', label: 'Aptitude, technical, and final selection results' },
            { key: 'weeklyDigest', label: 'Weekly placement summary digest' },
          ].map((item) => (
            <label
              key={item.key}
              className="flex items-center justify-between gap-3 rounded-[6px] border border-[#E2E8F0] px-3.5 py-2.5 text-[13px] cursor-pointer"
            >
              <span className="text-[#0F172A]">{item.label}</span>
              <input
                type="checkbox"
                checked={prefs[item.key]}
                onChange={(e) => setPrefs((p) => ({ ...p, [item.key]: e.target.checked }))}
                className="h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB]"
              />
            </label>
          ))}
          <div className="pt-1">
            <Button variant="primary" size="sm" onClick={handleSavePrefs}>
              Save Preferences
            </Button>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader
          title="Change Password"
          subtitle="Update the password associated with your DreamIT account."
        />
        <form onSubmit={handleChangePassword} className="space-y-4 max-w-md" noValidate>
          <InputField
            label="Current password"
            type="password"
            value={passwords.current}
            onChange={(e) => setPasswords((p) => ({ ...p, current: e.target.value }))}
          />
          <InputField
            label="New password"
            type="password"
            value={passwords.next}
            onChange={(e) => setPasswords((p) => ({ ...p, next: e.target.value }))}
          />
          <InputField
            label="Confirm new password"
            type="password"
            value={passwords.confirm}
            onChange={(e) => setPasswords((p) => ({ ...p, confirm: e.target.value }))}
            error={pwError}
          />
          <Button type="submit" variant="secondary" size="sm">
            Update Password
          </Button>
        </form>
      </Card>

      <Card>
        <CardHeader title="Session" subtitle="Sign out of your current DreamIT session." />
        <Button variant="dangerOutline" size="sm" onClick={handleLogout}>
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          Sign Out
        </Button>
      </Card>
    </div>
  );
}
