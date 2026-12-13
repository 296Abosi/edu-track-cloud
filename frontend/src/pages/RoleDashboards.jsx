import React, { useState } from 'react';
import { PlusCircle, Building2, ShieldCheck, BookOpen } from 'lucide-react';

export function BursarDashboard({ fees, formatXAF }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Collected Tuition" value={formatXAF(14250000)} sub="77% collection rate" color="text-emerald-600" />
        <StatCard title="Outstanding Balances" value={formatXAF(4250000)} sub="42 students pending" color="text-amber-600" />
        <StatCard title="Today's MoMo / OM" value={formatXAF(420000)} sub="CamPay & NotchPay synced" color="text-sky-600" />
      </div>
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 mb-4">Recent Tuition Reconciliations</h2>
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
            <tr><th className="py-2.5 px-3">Student</th><th className="py-2.5 px-3">Installment</th><th className="py-2.5 px-3">Amount</th><th className="py-2.5 px-3">Channel</th><th className="py-2.5 px-3">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {fees.map((f) => (
              <tr key={f.id}>
                <td className="py-3 px-3 font-medium">Junior Ngo (Form 4A)</td>
                <td className="py-3 px-3">{f.title}</td>
                <td className="py-3 px-3 font-semibold">{formatXAF(f.amount)}</td>
                <td className="py-3 px-3 text-slate-500">{f.method || '—'}</td>
                <td className="py-3 px-3"><span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${f.status === 'PAID' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{f.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function TeacherDashboard({ requests, onAddRequest, formatXAF }) {
  const [title, setTitle] = useState('');
  const [fee, setFee] = useState('2500');
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddRequest({ id: `REQ-${Math.floor(100 + Math.random() * 900)}`, title, date: '25 Jan 2027', fee: Number(fee) || 0, teacher: 'M. Samuel Etoundi', status: 'PENDING_PARENT' });
    setTitle('');
  };
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-base font-bold mb-4 flex items-center gap-2"><PlusCircle className="w-4 h-4 text-sky-600" />Publish New Parent Authorization Request</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input type="text" placeholder="e.g., Sortie Botanique Mvog-Betsi" value={title} onChange={(e) => setTitle(e.target.value)} className="md:col-span-2 border border-slate-300 rounded-lg px-3 py-2 text-sm" required />
          <input type="number" placeholder="Fee (FCFA)" value={fee} onChange={(e) => setFee(e.target.value)} className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
          <button type="submit" className="bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-lg px-4 py-2 text-sm cursor-pointer">Send to Parents</button>
        </form>
      </div>
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-3">
        <h3 className="text-base font-bold">Active Class Requests</h3>
        {requests.map((r) => (
          <div key={r.id} className="p-4 rounded-lg border border-slate-200 flex items-center justify-between">
            <div><p className="font-semibold text-sm">{r.title}</p><p className="text-xs text-slate-500">Date: {r.date} • Fee: {formatXAF(r.fee)}</p></div>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${r.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{r.status === 'APPROVED' ? 'APPROVED' : 'AWAITING PARENT'}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SchoolAdminDashboard({ tenant, formatXAF }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Enrolled Students" value="1,240" sub={tenant.name} color="text-slate-900" />
        <StatCard title="Active Campus Vendors" value="4 POS Terminals" sub="Canteen, Bookstore, Infirmary" color="text-sky-600" />
        <StatCard title="Default Daily Wallet Cap" value={formatXAF(2000)} sub="Configurable per student" color="text-emerald-600" />
      </div>
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-base font-bold mb-2 flex items-center gap-2"><BookOpen className="w-4 h-4 text-sky-600" />Tenant Isolation Active</h2>
        <p className="text-sm text-slate-600">All data for <strong>{tenant.name}</strong> is isolated under tenant ID <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">{tenant.id}</code>.</p>
      </div>
    </div>
  );
}

export function PlatformAdminDashboard({ tenants, onAddTenant }) {
  const [schoolName, setSchoolName] = useState('');
  const handleCreate = (e) => {
    e.preventDefault();
    if (!schoolName.trim()) return;
    onAddTenant({ id: `sch-${Math.floor(100 + Math.random() * 900)}`, name: schoolName, code: schoolName.slice(0, 4).toUpperCase() });
    setSchoolName('');
  };
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-base font-bold mb-4 flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-sky-600" />Onboard New School Tenant</h2>
        <form onSubmit={handleCreate} className="flex gap-3">
          <input type="text" placeholder="e.g., Collège Libermann — Douala" value={schoolName} onChange={(e) => setSchoolName(e.target.value)} className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm" required />
          <button type="submit" className="bg-slate-900 text-white font-semibold rounded-lg px-5 py-2 text-sm cursor-pointer">Provision Tenant</button>
        </form>
      </div>
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-3">
        <h3 className="text-base font-bold">Active Multi-Tenant Schools ({tenants.length})</h3>
        {tenants.map((t) => (
          <div key={t.id} className="p-4 rounded-lg border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3"><Building2 className="w-5 h-5 text-sky-600" /><div><p className="font-semibold text-sm">{t.name}</p><p className="text-xs text-slate-500">ID: {t.id} • Code: {t.code}</p></div></div>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">ISOLATED & ACTIVE</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatCard({ title, value, sub, color }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
      <p className="text-xs font-medium text-slate-500">{title}</p>
      <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
      <p className="text-xs text-slate-400 mt-1">{sub}</p>
    </div>
  );
}
