import React, { useId, useRef } from 'react';
import { FileText, Upload, X, Eye } from 'lucide-react';
import { Button } from '../common/Button';

export function FileUpload({
  label = 'Upload Resume (PDF)',
  fileName,
  fileSize,
  accept = '.pdf,.doc,.docx',
  onSelect,
  onClear,
  onPreview,
  hint = 'Local demonstration preview only. Actual file storage requires backend integration.',
}) {
  const inputRef = useRef(null);
  const id = useId();

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert('Please select a file smaller than 5 MB.');
      return;
    }
    const previewUrl = URL.createObjectURL(file);
    onSelect?.({
      name: file.name,
      size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      type: file.type,
      previewUrl,
      uploadedAt: new Date().toISOString().split('T')[0],
    });
    e.target.value = '';
  };

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-[13px] font-medium text-[#0F172A]">
        {label}
      </label>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-4">
        {fileName ? (
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-[#E2E8F0] bg-white text-[#2563EB]">
              <FileText className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium text-[#0F172A]">{fileName}</p>
              <p className="text-[12px] text-[#64748B]">{fileSize || 'PDF Document'}</p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-[#E2E8F0] bg-white text-[#64748B]">
              <Upload className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[13px] font-medium text-[#0F172A]">No resume uploaded</p>
              <p className="text-[12px] text-[#64748B]">Accepted formats: PDF, DOC, DOCX (max 5 MB)</p>
            </div>
          </div>
        )}
        <div className="flex items-center gap-2 shrink-0">
          <input
            ref={inputRef}
            id={id}
            type="file"
            accept={accept}
            onChange={handleChange}
            className="visually-hidden"
          />
          {fileName && onPreview && (
            <Button variant="secondary" size="sm" onClick={onPreview}>
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              Preview
            </Button>
          )}
          <Button variant="secondary" size="sm" onClick={() => inputRef.current?.click()}>
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            {fileName ? 'Replace' : 'Choose file'}
          </Button>
          {fileName && onClear && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onClear}
              aria-label="Remove uploaded file"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>
      {hint && <p className="text-[12px] text-[#64748B]">{hint}</p>}
    </div>
  );
}
