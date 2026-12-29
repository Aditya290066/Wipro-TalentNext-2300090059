import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

const MUTED_PALETTE = ['#2563EB', '#64748B', '#16A34A', '#D97706', '#475569', '#94A3B8', '#DC2626'];

const tooltipStyle = {
  backgroundColor: '#FFFFFF',
  border: '1px solid #E2E8F0',
  borderRadius: '6px',
  fontSize: '12px',
  color: '#0F172A',
  boxShadow: '0 1px 2px rgba(15,23,42,0.06)',
};

export function DepartmentPlacementChart({ data = [] }) {
  if (!data.length) {
    return <ChartEmpty label="No department placement data available." />;
  }
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
          <XAxis dataKey="department" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={{ stroke: '#E2E8F0' }} tickLine={false} />
          <YAxis allowDecimals={false} tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: 12, color: '#64748B' }} />
          <Bar dataKey="placed" name="Placed" fill="#2563EB" radius={[4, 4, 0, 0]} maxBarSize={32} />
          <Bar dataKey="unplaced" name="Unplaced" fill="#CBD5E1" radius={[4, 4, 0, 0]} maxBarSize={32} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function MonthlyTrendsChart({ data = [] }) {
  if (!data.length) {
    return <ChartEmpty label="No monthly trend data available." />;
  }
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={{ stroke: '#E2E8F0' }} tickLine={false} />
          <YAxis allowDecimals={false} tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: 12, color: '#64748B' }} />
          <Line
            type="monotone"
            dataKey="applications"
            name="Applications"
            stroke="#64748B"
            strokeWidth={2}
            dot={{ r: 3, fill: '#64748B' }}
            activeDot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="selections"
            name="Selections"
            stroke="#2563EB"
            strokeWidth={2}
            dot={{ r: 3, fill: '#2563EB' }}
            activeDot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function StatusDistributionChart({ data = [] }) {
  if (!data.length) {
    return <ChartEmpty label="No application status records available." />;
  }
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            nameKey="status"
            cx="50%"
            cy="50%"
            innerRadius={56}
            outerRadius={88}
            paddingAngle={2}
          >
            {data.map((entry, idx) => (
              <Cell key={entry.status} fill={MUTED_PALETTE[idx % MUTED_PALETTE.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: 11, color: '#64748B' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SimpleBarChart({ data = [], xKey, yKey, barName, color = '#2563EB' }) {
  if (!data.length) {
    return <ChartEmpty label="No records available for the selected filters." />;
  }
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
          <XAxis dataKey={xKey} tick={{ fill: '#64748B', fontSize: 11 }} axisLine={{ stroke: '#E2E8F0' }} tickLine={false} />
          <YAxis allowDecimals={false} tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Bar dataKey={yKey} name={barName} fill={color} radius={[4, 4, 0, 0]} maxBarSize={36} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function EligibilityComparisonChart({ data = [] }) {
  if (!data.length || data.every((d) => d.value === 0)) {
    return <ChartEmpty label="No eligibility records available." />;
  }
  const colors = ['#16A34A', '#DC2626'];
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={56}
            outerRadius={88}
            paddingAngle={2}
          >
            {data.map((entry, idx) => (
              <Cell key={entry.name} fill={colors[idx % colors.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: 12, color: '#64748B' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

function ChartEmpty({ label }) {
  return (
    <div className="flex h-[260px] items-center justify-center rounded-[6px] border border-dashed border-[#E2E8F0] bg-[#F8FAFC] text-[13px] text-[#64748B]">
      {label}
    </div>
  );
}
