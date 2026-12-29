import React, { useId, useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Button } from '../common/Button';

export function TagInput({ label, values = [], onChange, placeholder = 'Add item...', hint }) {
  const [draft, setDraft] = useState('');
  const id = useId();

  const addTag = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    if (!values.some((v) => v.toLowerCase() === trimmed.toLowerCase())) {
      onChange([...values, trimmed]);
    }
    setDraft('');
  };

  const removeTag = (item) => {
    onChange(values.filter((v) => v !== item));
  };

  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={id} className="block text-[13px] font-medium text-[#0F172A]">
          {label}
        </label>
      )}
      {hint && <p className="text-[12px] text-[#64748B]">{hint}</p>}
      <div className="flex gap-2">
        <input
          id={id}
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addTag();
            }
          }}
          placeholder={placeholder}
          className="h-9 flex-1 rounded-[6px] border border-[#E2E8F0] bg-white px-3 text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
        />
        <Button variant="secondary" size="md" onClick={addTag} type="button">
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          Add
        </Button>
      </div>
      {values.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {values.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[12px] font-medium text-[#0F172A]"
            >
              {tag}
              <button
                type="button"
                onClick={() => removeTag(tag)}
                aria-label={`Remove ${tag}`}
                className="ml-0.5 text-[#64748B] hover:text-[#DC2626] cursor-pointer"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
