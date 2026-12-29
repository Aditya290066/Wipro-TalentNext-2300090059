import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardHeader } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { InputField, TextAreaField } from '../../components/forms/FormField';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';

export function RecruiterCompanyPage() {
  const { user } = useAuth();
  const { companies, updateCompany } = useAppData();

  const company = useMemo(
    () => companies.find((c) => c.id === user?.companyId),
    [companies, user]
  );

  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (company) setForm(structuredClone(company));
  }, [company]);

  if (!form) {
    return <p className="text-[14px] text-[#64748B]">Loading company profile...</p>;
  }

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateCompany(form.id, form);
      toast.success('Company profile updated.');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-3xl">
      <PageHeader
        title="Company Profile"
        description="Keep your organization and campus recruitment contact details up to date."
        actions={
          <Button type="submit" variant="primary" size="sm" loading={saving}>
            Save Changes
          </Button>
        }
      />

      <Card>
        <CardHeader title="Organization Details" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField label="Company name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <InputField label="Industry" value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} />
          <InputField label="Website" type="url" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
          <InputField label="Headquarters" value={form.headquarters} onChange={(e) => setForm({ ...form, headquarters: e.target.value })} />
          <InputField label="HR Contact Name" value={form.hrContact} onChange={(e) => setForm({ ...form, hrContact: e.target.value })} />
          <InputField label="Official Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <InputField label="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <TextAreaField label="Company Description" className="sm:col-span-2" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>
      </Card>
    </form>
  );
}
