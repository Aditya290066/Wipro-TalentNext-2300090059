import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardHeader } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { InputField, SelectField, TextAreaField } from '../../components/forms/FormField';
import { TagInput } from '../../components/forms/TagInput';
import { FileUpload } from '../../components/forms/FileUpload';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { DEPARTMENTS, SPECIALIZATIONS } from '../../utils/constants';
import { calculateProfileCompletion } from '../../utils/analytics';

export function StudentProfilePage() {
  const { user } = useAuth();
  const { students, updateStudent } = useAppData();

  const student = useMemo(
    () => students.find((s) => s.id === (user?.studentId || user?.id)),
    [students, user]
  );

  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [newProject, setNewProject] = useState({ title: '', description: '', techStack: '' });
  const [newCert, setNewCert] = useState({ name: '', issuer: '', year: '2026' });
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);

  useEffect(() => {
    if (student) setForm(structuredClone(student));
  }, [student]);

  if (!form) {
    return <p className="text-[14px] text-[#64748B]">Loading student profile...</p>;
  }

  const completion = calculateProfileCompletion(form);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateStudent(form.id, {
        fullName: form.fullName,
        phone: form.phone,
        department: form.department,
        specialization: form.specialization,
        graduationYear: Number(form.graduationYear),
        careerObjective: form.careerObjective,
        technicalSkills: form.technicalSkills,
        softSkills: form.softSkills,
        projects: form.projects,
        certifications: form.certifications,
        githubUrl: form.githubUrl,
        linkedinUrl: form.linkedinUrl,
        portfolioUrl: form.portfolioUrl,
        resumeName: form.resumeName,
        resumeSize: form.resumeSize,
        resumePreviewUrl: form.resumePreviewUrl,
      });
      toast.success('Profile updated successfully.');
    } catch (err) {
      toast.error(err.message || 'Unable to save profile.');
    } finally {
      setSaving(false);
    }
  };

  const addProject = () => {
    if (!newProject.title.trim()) return;
    setForm((f) => ({
      ...f,
      projects: [...(f.projects || []), { id: `proj-${Date.now()}`, ...newProject }],
    }));
    setNewProject({ title: '', description: '', techStack: '' });
  };

  const removeProject = (id) => {
    setForm((f) => ({ ...f, projects: f.projects.filter((p) => p.id !== id) }));
  };

  const addCert = () => {
    if (!newCert.name.trim()) return;
    setForm((f) => ({
      ...f,
      certifications: [...(f.certifications || []), { id: `cert-${Date.now()}`, ...newCert }],
    }));
    setNewCert({ name: '', issuer: '', year: '2026' });
  };

  const removeCert = (id) => {
    setForm((f) => ({ ...f, certifications: f.certifications.filter((c) => c.id !== id) }));
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <PageHeader
        title="My Profile"
        description="Keep your personal, technical, and resume details updated for recruiters."
        actions={
          <div className="flex items-center gap-3">
            <span className="text-[13px] text-[#64748B]">
              Completion: <span className="font-semibold text-[#0F172A] tabular-nums">{completion}%</span>
            </span>
            <Button type="submit" variant="primary" size="sm" loading={saving}>
              Save Profile
            </Button>
          </div>
        }
      />

      <div className="h-2 w-full rounded-full bg-[#E2E8F0] overflow-hidden" aria-label={`Profile completion ${completion}%`}>
        <div
          className="h-full bg-[#2563EB] transition-[width] duration-200"
          style={{ width: `${completion}%` }}
        />
      </div>

      <Card>
        <CardHeader title="Personal Information" subtitle="Core identity and department details" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InputField
            label="Full name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            required
          />
          <InputField label="Student ID" value={form.studentId} disabled />
          <InputField label="Email" type="email" value={form.email} disabled />
          <InputField
            label="Phone number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <SelectField
            label="Department"
            options={DEPARTMENTS}
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
          />
          <SelectField
            label="Specialization"
            options={SPECIALIZATIONS}
            value={form.specialization}
            onChange={(e) => setForm({ ...form, specialization: e.target.value })}
          />
        </div>
      </Card>

      <Card>
        <CardHeader title="Career Objective & Links" />
        <div className="space-y-4">
          <TextAreaField
            label="Career objective"
            rows={3}
            value={form.careerObjective || ''}
            onChange={(e) => setForm({ ...form, careerObjective: e.target.value })}
            placeholder="Summarize your technical focus and career goals..."
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <InputField
              label="GitHub profile"
              type="url"
              value={form.githubUrl || ''}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              placeholder="https://github.com/username"
            />
            <InputField
              label="LinkedIn profile"
              type="url"
              value={form.linkedinUrl || ''}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
              placeholder="https://linkedin.com/in/username"
            />
            <InputField
              label="Portfolio URL"
              type="url"
              value={form.portfolioUrl || ''}
              onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
              placeholder="https://your-portfolio.example"
            />
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader title="Skills" subtitle="Press Enter or click Add to include skills" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <TagInput
            label="Technical skills"
            values={form.technicalSkills || []}
            onChange={(vals) => setForm({ ...form, technicalSkills: vals })}
            placeholder="e.g., React, Java, SQL"
          />
          <TagInput
            label="Soft skills"
            values={form.softSkills || []}
            onChange={(vals) => setForm({ ...form, softSkills: vals })}
            placeholder="e.g., Communication, Teamwork"
          />
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Projects" subtitle="Highlight academic and capstone work" />
          <div className="space-y-3 mb-4">
            {(form.projects || []).map((p) => (
              <div key={p.id} className="rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[13px] font-semibold text-[#0F172A]">{p.title}</p>
                    <p className="text-[12px] text-[#64748B] mt-0.5">{p.description}</p>
                    {p.techStack && (
                      <p className="text-[11px] font-medium text-[#475569] mt-1">Stack: {p.techStack}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeProject(p.id)}
                    aria-label={`Remove project ${p.title}`}
                    className="text-[#64748B] hover:text-[#DC2626] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-2 border-t border-[#E2E8F0] pt-3">
            <InputField
              placeholder="Project title"
              aria-label="New project title"
              value={newProject.title}
              onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
            />
            <InputField
              placeholder="Short description"
              aria-label="New project description"
              value={newProject.description}
              onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
            />
            <div className="flex gap-2">
              <InputField
                className="flex-1"
                placeholder="Tech stack (e.g. React, Spring Boot)"
                aria-label="New project tech stack"
                value={newProject.techStack}
                onChange={(e) => setNewProject({ ...newProject, techStack: e.target.value })}
              />
              <Button variant="secondary" size="md" onClick={addProject}>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add
              </Button>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Certifications" subtitle="Verified industry or course credentials" />
          <div className="space-y-3 mb-4">
            {(form.certifications || []).length === 0 ? (
              <p className="text-[13px] text-[#64748B]">No certifications added yet.</p>
            ) : (
              form.certifications.map((c) => (
                <div key={c.id} className="flex items-center justify-between gap-2 rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                  <div>
                    <p className="text-[13px] font-semibold text-[#0F172A]">{c.name}</p>
                    <p className="text-[12px] text-[#64748B]">{c.issuer} · {c.year}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeCert(c.id)}
                    aria-label={`Remove certification ${c.name}`}
                    className="text-[#64748B] hover:text-[#DC2626] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))
            )}
          </div>
          <div className="space-y-2 border-t border-[#E2E8F0] pt-3">
            <InputField
              placeholder="Certification name"
              aria-label="New certification name"
              value={newCert.name}
              onChange={(e) => setNewCert({ ...newCert, name: e.target.value })}
            />
            <div className="flex gap-2">
              <InputField
                className="flex-1"
                placeholder="Issuer (e.g. AWS)"
                aria-label="New certification issuer"
                value={newCert.issuer}
                onChange={(e) => setNewCert({ ...newCert, issuer: e.target.value })}
              />
              <InputField
                className="w-24"
                placeholder="Year"
                aria-label="New certification year"
                value={newCert.year}
                onChange={(e) => setNewCert({ ...newCert, year: e.target.value })}
              />
              <Button variant="secondary" size="md" onClick={addCert}>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title="Resume" subtitle="Upload a PDF resume for local preview" />
        <FileUpload
          fileName={form.resumeName}
          fileSize={form.resumeSize}
          onSelect={(file) =>
            setForm((f) => ({
              ...f,
              resumeName: file.name,
              resumeSize: file.size,
              resumePreviewUrl: file.previewUrl,
            }))
          }
          onClear={() =>
            setForm((f) => ({ ...f, resumeName: '', resumeSize: '', resumePreviewUrl: null }))
          }
          onPreview={() => setResumePreviewOpen(true)}
        />
      </Card>

      <Modal
        open={resumePreviewOpen}
        onClose={() => setResumePreviewOpen(false)}
        title={`Resume Preview — ${form.resumeName || 'Document'}`}
        size="lg"
      >
        {form.resumePreviewUrl ? (
          <iframe
            src={form.resumePreviewUrl}
            title="Uploaded resume preview"
            className="h-[60vh] w-full rounded-[6px] border border-[#E2E8F0]"
          />
        ) : (
          <div className="rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] p-6 text-center space-y-2">
            <p className="text-[14px] font-medium text-[#0F172A]">{form.resumeName}</p>
            <p className="text-[13px] text-[#64748B]">
              This is a fictional sample filename from the seeded dataset. Upload a local PDF file to preview its contents in the browser.
            </p>
          </div>
        )}
      </Modal>
    </form>
  );
}
