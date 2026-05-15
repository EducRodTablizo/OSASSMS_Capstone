"use client";

import { useState } from 'react';
import {
  BarChart,
  Bar,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { AlertTriangle, CheckCircle, Clock, FileText } from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { TopNav } from '../components/TopNav';
import { Card } from '../components/ui/card';

const quarters = [
  { id: 'q1', label: 'Q1' },
  { id: 'q2', label: 'Q2' },
  { id: 'q3', label: 'Q3' },
  { id: 'q4', label: 'Q4' },
  { id: 'full-year', label: 'Full Year' },
];

const kpiData = [
  { label: 'Total Transactions Today', value: '47', icon: FileText, color: '#580000' },
  { label: 'Pending Transactions', value: '12', icon: Clock, color: '#BA7517' },
  { label: 'Completed Transactions', value: '32', icon: CheckCircle, color: '#1D9E75' },
  { label: 'Overdue Transactions', value: '3', icon: AlertTriangle, color: '#E24B4A' },
];

const serviceData = [
  { name: 'Good Moral', count: 8 },
  { name: 'ID Replacement', count: 12 },
  { name: 'Development', count: 6 },
  { name: 'Fundraising', count: 5 },
  { name: 'On-Campus', count: 7 },
  { name: 'Off-Campus', count: 4 },
  { name: 'Medals', count: 3 },
  { name: 'New ID', count: 2 },
];

const dailyData = [
  { day: 'Mon', transactions: 35 },
  { day: 'Tue', transactions: 42 },
  { day: 'Wed', transactions: 38 },
  { day: 'Thu', transactions: 50 },
  { day: 'Fri', transactions: 47 },
];

const processingData = [
  { name: 'Within SLA', value: 85, color: '#1D9E75' },
  { name: 'Near Deadline', value: 10, color: '#BA7517' },
  { name: 'Overdue', value: 5, color: '#E24B4A' },
];

const recentTransactions = [
  {
    id: 'TXN-2024-0512',
    student: 'Juan Dela Cruz',
    service: 'Good Moral Certificate',
    status: 'Completed',
    statusColor: '#1D9E75',
    timeIn: '09:15 AM',
  },
  {
    id: 'TXN-2024-0511',
    student: 'Anna Reyes',
    service: 'ID Replacement',
    status: 'Pending',
    statusColor: '#BA7517',
    timeIn: '10:30 AM',
  },
  {
    id: 'TXN-2024-0510',
    student: 'Miguel Torres',
    service: 'On-Campus Activity',
    status: 'Ongoing',
    statusColor: '#BA7517',
    timeIn: '11:00 AM',
  },
  {
    id: 'TXN-2024-0509',
    student: 'Aiza Cruz',
    service: 'Student Medal Request',
    status: 'Completed',
    statusColor: '#1D9E75',
    timeIn: '08:40 AM',
  },
];

const statusStyles: Record<string, string> = {
  Completed: 'bg-[#E7F8EE] text-[#1D9E75]',
  Pending: 'bg-[#FFF4E6] text-[#BA7517]',
  Ongoing: 'bg-[#FFF4E6] text-[#BA7517]',
  Overdue: 'bg-[#FDE8E8] text-[#E24B4A]',
};

export default function Page() {
  const [selectedQuarter, setSelectedQuarter] = useState('full-year');

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-900">
      <div className="lg:flex">
        <Sidebar />

        <main className="flex-1 lg:min-h-screen lg:pl-[280px]">
          <TopNav />

          <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
            <section className="mb-6 rounded-[32px] border border-slate-200/70 bg-white px-6 py-6 shadow-soft">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#BA7517]">
                    OSASMS Insights
                  </p>
                  <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
                    OSASMS Dashboard
                  </h1>
                </div>
                <div className="flex flex-wrap gap-2 rounded-full bg-slate-50 p-1 shadow-sm">
                  {quarters.map((quarter) => {
                    const active = quarter.id === selectedQuarter;
                    return (
                      <button
                        key={quarter.id}
                        onClick={() => setSelectedQuarter(quarter.id)}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                          active
                            ? 'bg-[#580000] text-white shadow-sm'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {quarter.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            <section className="grid gap-5 xl:grid-cols-4">
              {kpiData.map((kpi) => {
                const Icon = kpi.icon;
                return (
                  <Card key={kpi.label} className="p-6">
                    <div className="flex items-center justify-between">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-3xl"
                        style={{ backgroundColor: `${kpi.color}16` }}
                      >
                        <Icon className="h-6 w-6" style={{ color: kpi.color }} />
                      </div>
                    </div>
                    <div className="mt-5">
                      <p className="text-3xl font-semibold" style={{ color: kpi.color }}>
                        {kpi.value}
                      </p>
                      <p className="mt-3 text-sm text-slate-600">{kpi.label}</p>
                    </div>
                  </Card>
                );
              })}
            </section>

            <section className="mt-6 grid gap-5 xl:grid-cols-2">
              <Card className="p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-lg font-semibold text-slate-950">Transactions Per Service Type</p>
                    <p className="mt-1 text-sm text-slate-500">
                      Volume breakdown for requested OSAS services.
                    </p>
                  </div>
                </div>
                <div className="h-[320px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={serviceData} margin={{ top: 16, right: 0, left: -24, bottom: 0 }}>
                      <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" />
                      <XAxis
                        dataKey="name"
                        tick={{ fill: '#475569', fontSize: 12 }}
                        tickLine={false}
                        axisLine={false}
                        interval={0}
                        dy={8}
                      />
                      <YAxis tick={{ fill: '#475569', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{ borderRadius: 18, borderColor: '#E2E8F0' }}
                        cursor={{ fill: 'rgba(88, 0, 0, 0.05)' }}
                      />
                      <Bar dataKey="count" fill="#580000" radius={[16, 16, 0, 0]} barSize={24} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              <Card className="p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-lg font-semibold text-slate-950">Daily Transactions Graph</p>
                    <p className="mt-1 text-sm text-slate-500">
                      Transaction flow across the work week.
                    </p>
                  </div>
                </div>
                <div className="h-[320px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={dailyData} margin={{ top: 16, right: 0, left: -16, bottom: 0 }}>
                      <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" />
                      <XAxis dataKey="day" tick={{ fill: '#475569', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#475569', fontSize: 12 }} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{ borderRadius: 18, borderColor: '#E2E8F0' }}
                        cursor={{ stroke: '#580000', strokeDasharray: '3 3' }}
                      />
                      <Line type="monotone" dataKey="transactions" stroke="#580000" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#FFFFFF' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </section>

            <section className="mt-6 grid gap-5 xl:grid-cols-[420px_minmax(0,1fr)]">
              <Card className="p-6">
                <div className="mb-6">
                  <p className="text-lg font-semibold text-slate-950">Processing Time Overview</p>
                  <p className="mt-1 text-sm text-slate-500">
                    Completion time distribution for submitted requests.
                  </p>
                </div>
                <div className="flex flex-col items-center justify-center gap-6 xl:flex-row xl:items-start">
                  <div className="w-full max-w-[260px]">
                    <ResponsiveContainer width="100%" height={260}>
                      <PieChart>
                        <Pie
                          data={processingData}
                          cx="50%"
                          cy="50%"
                          innerRadius={70}
                          outerRadius={100}
                          paddingAngle={4}
                          dataKey="value"
                        >
                          {processingData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="w-full xl:w-auto">
                    <div className="space-y-4">
                      {processingData.map((item) => (
                        <div key={item.name} className="flex items-center justify-between gap-3 rounded-3xl border border-slate-200/80 bg-slate-50 px-4 py-3">
                          <div className="flex items-center gap-3">
                            <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: item.color }} />
                            <span className="text-sm font-medium text-slate-700">{item.name}</span>
                          </div>
                          <span className="text-sm font-semibold" style={{ color: item.color }}>
                            {item.value}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 overflow-hidden">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-lg font-semibold text-slate-950">Recent Activity</p>
                    <p className="mt-1 text-sm text-slate-500">Latest transaction records from current work queue.</p>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full border-separate border-spacing-y-3 text-left">
                    <thead>
                      <tr className="text-xs uppercase tracking-[0.18em] text-slate-500">
                        <th className="px-3 py-3">Transaction ID</th>
                        <th className="px-3 py-3">Student Name</th>
                        <th className="px-3 py-3">Service Type</th>
                        <th className="px-3 py-3">Status</th>
                        <th className="px-3 py-3">Time In</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentTransactions.map((item) => (
                        <tr key={item.id} className="rounded-3xl border border-slate-200 bg-white transition hover:bg-slate-50">
                          <td className="px-3 py-4 text-sm font-medium text-slate-900">{item.id}</td>
                          <td className="px-3 py-4 text-sm text-slate-600">{item.student}</td>
                          <td className="px-3 py-4 text-sm text-slate-600">{item.service}</td>
                          <td className="px-3 py-4">
                            <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[item.status]}`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="px-3 py-4 text-sm text-slate-600">{item.timeIn}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
