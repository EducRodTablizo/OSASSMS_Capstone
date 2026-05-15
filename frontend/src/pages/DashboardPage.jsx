import { useState } from 'react';
import { FileText, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

export default function DashboardPage() {
  const [selectedQuarter, setSelectedQuarter] = useState('full-year');
  const kpiData = [
    { title: 'Total Transactions Today', value: '0', icon: FileText, color: '#580000' },
    { title: 'Pending Transactions', value: '0', icon: Clock, color: '#BA7517' },
    { title: 'Completed Transactions', value: '0', icon: CheckCircle, color: '#1D9E75' },
    { title: 'Overdue Transactions', value: '0', icon: AlertTriangle, color: '#E24B4A' },
  ];

  const serviceData = [];
  const dailyData = [];
  const processingData = [];
  const recentTransactions = [];
  const hasServiceData = serviceData.length > 0;
  const hasDailyData = dailyData.length > 0;
  const hasProcessingData = processingData.length > 0;
  const hasRecentActivity = recentTransactions.length > 0;

  const quarters = [
    { id: 'q1', label: 'Q1', fullLabel: 'Quarter 1 (Jan-Mar)' },
    { id: 'q2', label: 'Q2', fullLabel: 'Quarter 2 (Apr-Jun)' },
    { id: 'q3', label: 'Q3', fullLabel: 'Quarter 3 (Jul-Sep)' },
    { id: 'q4', label: 'Q4', fullLabel: 'Quarter 4 (Oct-Dec)' },
    { id: 'full-year', label: 'Full Year', fullLabel: 'Full Year' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1
          style={{ fontFamily: "'DM Serif Display', serif", fontSize: '24px', color: '#580000' }}
        >
          OSASMS Dashboard
        </h1>

        <div className="flex gap-2 bg-white rounded-lg shadow p-1">
          {quarters.map((quarter) => (
            <button
              key={quarter.id}
              onClick={() => setSelectedQuarter(quarter.id)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                selectedQuarter === quarter.id
                  ? 'text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
              style={{
                backgroundColor: selectedQuarter === quarter.id ? '#580000' : 'transparent',
              }}
              title={quarter.fullLabel}
            >
              {quarter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {kpiData.map((kpi, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${kpi.color}15` }}
              >
                <kpi.icon className="w-6 h-6" style={{ color: kpi.color }} />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1" style={{ color: kpi.color }}>
              {kpi.value}
            </div>
            <div className="text-sm text-gray-600">{kpi.title}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4" style={{ color: '#580000' }}>
            Transactions Per Service Type
          </h2>
          {hasServiceData ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={serviceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#580000" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty-chart">No data available yet</div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4" style={{ color: '#580000' }}>
            Daily Transactions Graph
          </h2>
          {hasDailyData ? (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="transactions" stroke="#580000" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty-chart">No data available yet</div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4" style={{ color: '#580000' }}>
            Processing Time Overview
          </h2>
          {hasProcessingData ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={processingData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {processingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty-chart">No data available yet</div>
          )}
          {hasProcessingData ? (
            <div className="mt-4 space-y-2">
              {processingData.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-gray-700">{item.name}</span>
                  </div>
                  <span className="font-semibold" style={{ color: item.color }}>
                    {item.value}%
                  </span>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="bg-white rounded-lg shadow p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold mb-4" style={{ color: '#580000' }}>
            Recent Activity
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b" style={{ borderColor: '#E5E7EB' }}>
                  <th className="text-left py-3 px-2 text-xs font-semibold text-gray-600">Transaction ID</th>
                  <th className="text-left py-3 px-2 text-xs font-semibold text-gray-600">Student Name</th>
                  <th className="text-left py-3 px-2 text-xs font-semibold text-gray-600">Service Type</th>
                  <th className="text-left py-3 px-2 text-xs font-semibold text-gray-600">Status</th>
                  <th className="text-left py-3 px-2 text-xs font-semibold text-gray-600">Time In</th>
                </tr>
              </thead>
              <tbody>
                {hasRecentActivity ? (
                  recentTransactions.map((txn) => (
                    <tr key={txn.id} className="border-b hover:bg-gray-50" style={{ borderColor: '#E5E7EB' }}>
                      <td className="py-3 px-2 text-sm font-medium">{txn.id}</td>
                      <td className="py-3 px-2 text-sm">{txn.student}</td>
                      <td className="py-3 px-2 text-sm">{txn.service}</td>
                      <td className="py-3 px-2">
                        <span
                          className="inline-block px-3 py-1 rounded-full text-xs font-medium text-white"
                          style={{ backgroundColor: txn.statusColor }}
                        >
                          {txn.status}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-sm">{txn.timeIn}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="py-8 text-center text-sm text-gray-500">
                      No transaction records available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
