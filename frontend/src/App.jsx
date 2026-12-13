import React, { useState } from 'react';
import { Wallet, CreditCard, FileText, Store, Building2, UserCheck, ArrowUpRight, ArrowDownLeft, CheckCircle2, LayoutDashboard } from 'lucide-react';
import { TENANTS, ROLES, INITIAL_STUDENT, INITIAL_TRANSACTIONS, INITIAL_FEES, INITIAL_REQUESTS } from './data/mockData';
import { BursarDashboard, TeacherDashboard, SchoolAdminDashboard, PlatformAdminDashboard } from './pages/RoleDashboards';
import MobileMoneyModal from './components/MobileMoneyModal';

export default function App() {
  const [tenants, setTenants] = useState(TENANTS);
  const [tenant, setTenant] = useState(TENANTS[0]);
  const [role, setRole] = useState(ROLES[0]);
  const [activeTab, setActiveTab] = useState('wallet');
  const [student, setStudent] = useState(INITIAL_STUDENT);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [fees, setFees] = useState(INITIAL_FEES);
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [momoModal, setMomoModal] = useState({ open: false, type: 'WALLET', feeItem: null });

  const formatXAF = (n) => `${n.toLocaleString('fr-CM')} FCFA`;

  const handleRoleChange = (roleId) => {
    const selected = ROLES.find((r) => r.id === roleId);
    setRole(selected);
    if (roleId === 'vendor') setActiveTab('pos');
    else if (['bursar', 'teacher', 'school_admin', 'platform_admin'].includes(roleId)) setActiveTab('role_home');
    else setActiveTab('wallet');
  };

  const handleMomoSuccess = (amount, provider, phone) => {
    if (momoModal.type === 'WALLET') {
      setStudent((p) => ({ ...p, walletBalance: p.walletBalance + amount }));
      setTransactions((p) => [
        { id: `TX-${Math.floor(100 + Math.random() * 900)}`, type: 'CREDIT', title: `Wallet Top-Up (${provider})`, actor: `+237 ${phone}`, amount, time: 'Just now' },
        ...p,
      ]);
    } else if (momoModal.type === 'FEE' && momoModal.feeItem) {
      setFees((p) => p.map((f) => (f.id === momoModal.feeItem.id ? { ...f, status: 'PAID', method: provider } : f)));
    }
  };

  const handleVendorCharge = (amount, item) => {
    if (amount > student.walletBalance) return alert('Insufficient student wallet balance!');
    setStudent((p) => ({ ...p, walletBalance: p.walletBalance - amount, spentToday: p.spentToday + amount }));
    setTransactions((p) => [{ id: `TX-${Math.floor(100 + Math.random() * 900)}`, type: 'DEBIT', title: `Canteen — ${item}`, actor: 'Cantine Centrale', amount, time: 'Just now' }, ...p]);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <aside className="w-64 bg-slate-900 text-white flex flex-col p-5 shrink-0">
        <div className="mb-6">
          <span className="text-xl font-bold text-sky-400">EduTrack Cloud</span>
          <p className="text-xs text-slate-400 mt-1">Campus Finance & Parent Hub</p>
        </div>
        <div className="bg-slate-800 rounded-lg p-3 mb-6 border border-slate-700">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-1"><Building2 className="w-3.5 h-3.5 text-sky-400" /><span>Active School Tenant</span></div>
          <p className="text-sm font-medium text-slate-100">{tenant.name}</p>
        </div>
        <nav className="space-y-1.5 flex-1">
          {['bursar', 'teacher', 'school_admin', 'platform_admin'].includes(role.id) && (
            <NavBtn icon={<LayoutDashboard className="w-4 h-4" />} label={`${role.label} Console`} active={activeTab === 'role_home'} onClick={() => setActiveTab('role_home')} />
          )}
          {['parent', 'student'].includes(role.id) && (
            <>
              <NavBtn icon={<Wallet className="w-4 h-4" />} label="Student Wallet" active={activeTab === 'wallet'} onClick={() => setActiveTab('wallet')} />
              <NavBtn icon={<CreditCard className="w-4 h-4" />} label="Fees & Payments" active={activeTab === 'fees'} onClick={() => setActiveTab('fees')} />
              <NavBtn icon={<FileText className="w-4 h-4" />} label="Requests & Records" active={activeTab === 'requests'} onClick={() => setActiveTab('requests')} />
            </>
          )}
          {role.id === 'vendor' && (
            <NavBtn icon={<Store className="w-4 h-4" />} label="Vendor POS (Canteen)" active={activeTab === 'pos'} onClick={() => setActiveTab('pos')} />
          )}
        </nav>
        <div className="pt-4 border-t border-slate-800 text-xs text-slate-400">Currency: <span className="text-slate-200 font-semibold">XAF (FCFA)</span></div>
      </aside>
      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-slate-200 px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm">
            <UserCheck className="w-4 h-4 text-sky-600" />
            <span className="text-slate-500">Viewing as:</span>
            <span className="font-semibold">{role.user}</span>
            <span className="px-2 py-0.5 text-xs font-medium bg-sky-50 text-sky-700 rounded-full border border-sky-200">{role.label}</span>
          </div>
          <div className="flex items-center gap-3">
            <select value={tenant.id} onChange={(e) => setTenant(tenants.find((t) => t.id === e.target.value))} className="text-sm border border-slate-300 rounded-lg px-3 py-1.5 bg-white">
              {tenants.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
            <select value={role.id} onChange={(e) => handleRoleChange(e.target.value)} className="text-sm border border-sky-300 bg-sky-50 text-sky-900 font-medium rounded-lg px-3 py-1.5">
              {ROLES.map((r) => <option key={r.id} value={r.id}>Role: {r.label}</option>)}
            </select>
          </div>
        </header>
        <main className="p-6 max-w-5xl w-full mx-auto space-y-6">
          {activeTab === 'role_home' && role.id === 'bursar' && <BursarDashboard fees={fees} formatXAF={formatXAF} />}
          {activeTab === 'role_home' && role.id === 'teacher' && <TeacherDashboard requests={requests} onAddRequest={(req) => setRequests((p) => [req, ...p])} formatXAF={formatXAF} />}
          {activeTab === 'role_home' && role.id === 'school_admin' && <SchoolAdminDashboard tenant={tenant} formatXAF={formatXAF} />}
          {activeTab === 'role_home' && role.id === 'platform_admin' && <PlatformAdminDashboard tenants={tenants} onAddTenant={(t) => { setTenants((p) => [...p, t]); setTenant(t); }} />}
          {activeTab === 'wallet' && (
            <>
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-500">{student.name} • <span className="font-medium text-slate-700">{student.className}</span> ({student.id})</p>
                  <h1 className="text-3xl font-bold mt-1">{formatXAF(student.walletBalance)}</h1>
                  <p className="text-xs text-slate-500 mt-1.5">Spent today: <span className="font-semibold text-slate-700">{formatXAF(student.spentToday)}</span> / {formatXAF(student.dailyLimit)} limit</p>
                </div>
                {role.id === 'parent' && (
                  <button onClick={() => setMomoModal({ open: true, type: 'WALLET', feeItem: null })} className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm cursor-pointer shadow-xs">
                    + Top Up via MoMo / OM
                  </button>
                )}
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                <h2 className="text-base font-semibold mb-4">Recent Wallet Activity</h2>
                <div className="divide-y divide-slate-100">
                  {transactions.map((tx) => (
                    <div key={tx.id} className="py-3.5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${tx.type === 'CREDIT' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                          {tx.type === 'CREDIT' ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                        </div>
                        <div><p className="text-sm font-medium">{tx.title}</p><p className="text-xs text-slate-500">{tx.actor} • {tx.time}</p></div>
                      </div>
                      <span className={`text-sm font-bold ${tx.type === 'CREDIT' ? 'text-emerald-600' : 'text-rose-600'}`}>{tx.type === 'CREDIT' ? '+' : '-'}{formatXAF(tx.amount)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
          {activeTab === 'pos' && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-bold">Vendor / Canteen Point of Sale</h2>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div><p className="text-xs text-slate-500">Scanned Student Card</p><p className="font-semibold">{student.name} ({student.id})</p></div>
                <div className="text-right"><p className="text-xs text-slate-500">Available Wallet</p><p className="font-bold text-sky-700">{formatXAF(student.walletBalance)}</p></div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => handleVendorCharge(500, 'Sandwich Poulet')} className="px-4 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold cursor-pointer">Charge 500 FCFA (Sandwich)</button>
                <button onClick={() => handleVendorCharge(1000, 'Plat Chaud + Eau')} className="px-4 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold cursor-pointer">Charge 1,000 FCFA (Lunch Menu)</button>
              </div>
            </div>
          )}
          {activeTab === 'fees' && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-bold">Tuition Fees & Installments</h2>
              {fees.map((fee) => (
                <div key={fee.id} className="p-4 rounded-lg border border-slate-200 flex items-center justify-between">
                  <div><p className="font-semibold">{fee.title}</p><p className="text-xs text-slate-500">Due: {fee.dueDate} • Amount: {formatXAF(fee.amount)}</p></div>
                  {fee.status === 'PAID' ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200"><CheckCircle2 className="w-3.5 h-3.5" /> PAID ({fee.method})</span>
                  ) : (
                    <button onClick={() => setMomoModal({ open: true, type: 'FEE', feeItem: fee })} className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold cursor-pointer">Pay via Mobile Money</button>
                  )}
                </div>
              ))}
            </div>
          )}
          {activeTab === 'requests' && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-bold">School Requests & Authorizations</h2>
              {requests.map((req) => (
                <div key={req.id} className="p-4 rounded-lg border border-slate-200 flex items-center justify-between">
                  <div><p className="font-semibold">{req.title}</p><p className="text-xs text-slate-500">Organizer: {req.teacher} • Date: {req.date} • Fee: {formatXAF(req.fee)}</p></div>
                  {req.status === 'PENDING_PARENT' ? (
                    role.id === 'parent' ? <button onClick={() => setRequests((p) => p.map((r) => (r.id === req.id ? { ...r, status: 'APPROVED' } : r)))} className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer">Approve & Sign</button> : <span className="text-xs font-semibold text-amber-600">AWAITING PARENT</span>
                  ) : <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200"><CheckCircle2 className="w-3.5 h-3.5" /> APPROVED BY PARENT</span>}
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
      <MobileMoneyModal
        isOpen={momoModal.open}
        onClose={() => setMomoModal({ open: false, type: 'WALLET', feeItem: null })}
        purpose={momoModal.type === 'FEE' ? `Pay ${momoModal.feeItem?.title}` : 'Top Up Student Wallet'}
        defaultAmount={momoModal.type === 'FEE' ? momoModal.feeItem?.amount : 5000}
        fixedAmount={momoModal.type === 'FEE'}
        onSuccess={handleMomoSuccess}
        formatXAF={formatXAF}
      />
    </div>
  );
}

function NavBtn({ icon, label, active, onClick }) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer ${active ? 'bg-sky-500/15 text-sky-400' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}>
      {icon}{label}
    </button>
  );
}
    h("div", { className: "flex-1 flex flex-col" },
      h("header", { className: "bg-white border-b border-slate-200 px-6 py-3.5 flex flex-wrap items-center justify-between gap-4" },
        h("div", { className: "flex flex-wrap items-center gap-2 text-sm" },
          h(UserCheck, { className: "w-4 h-4 text-sky-600" }),
          h("span", { className: "text-slate-500" }, "Viewing as:"),
          h("span", { className: "font-semibold" }, role.user),
          h("span", { className: "px-2 py-0.5 text-xs font-medium bg-sky-50 text-sky-700 rounded-full border border-sky-200" }, role.label),
          h("button", { onClick: editUserName, className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer" }, h(Pencil, { className: "w-3 h-3" }), " Edit Name")
        ),
        h("div", { className: "flex items-center gap-3" },
          h("select", { value: tenant.id, onChange: (e) => setTenant(tenants.find((t) => t.id === e.target.value)), className: "text-sm border border-slate-300 rounded-lg px-3 py-1.5 bg-white" }, tenants.map((t) => h("option", { key: t.id, value: t.id }, t.name))),
          h("select", { value: role.id, onChange: (e) => handleRoleChange(e.target.value), className: "text-sm border border-sky-300 bg-sky-50 text-sky-900 font-medium rounded-lg px-3 py-1.5" }, roles.map((r) => h("option", { key: r.id, value: r.id }, "Role: " + r.label)))
        )
      ),
      h("main", { className: "p-6 max-w-5xl w-full mx-auto space-y-6" },
        activeTab === "role_home" && role.id === "bursar" && h(BursarDashboard, { fees, formatXAF }),
        activeTab === "role_home" && role.id === "teacher" && h(React.Fragment, null, h(TeacherDashboard, { requests, onAddRequest: (req) => setRequests((p) => [req, ...p]), formatXAF }), h(AcademicRecordsView, { student, tenant, role })),
        activeTab === "role_home" && role.id === "school_admin" && h(SchoolAdminDashboard, { tenant, formatXAF }),
        activeTab === "role_home" && role.id === "platform_admin" && h(PlatformAdminDashboard, { tenants, onAddTenant: (t) => { setTenants((p) => [...p, t]); setTenant(t); } }),
        activeTab === "wallet" && h(React.Fragment, null,
          h("div", { className: "bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4" },
            h("div", null,
              h("div", { className: "flex items-center gap-2" },
                h("p", { className: "text-sm text-slate-500" }, student.name + " • " + student.className + " (" + student.id + ")"),
                h("button", { onClick: editStudentName, className: "inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-medium cursor-pointer" }, h(Pencil, { className: "w-3 h-3" }), " Edit Student")
              ),
              h("h1", { className: "text-3xl font-bold mt-1" }, formatXAF(student.walletBalance)),
              h("p", { className: "text-xs text-slate-500 mt-1.5" }, "Spent today: " + formatXAF(student.spentToday) + " / " + formatXAF(student.dailyLimit) + " limit")
            ),
            role.id === "parent" && h("button", { onClick: () => setMomoModal({ open: true, type: "WALLET", feeItem: null }), className: "px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm cursor-pointer" }, "+ Top Up via MoMo / OM")
          ),
          h("div", { className: "bg-white rounded-xl border border-slate-200 p-6 shadow-sm" },
            h("h2", { className: "text-base font-semibold mb-4" }, "Recent Wallet Activity"),
            h("div", { className: "divide-y divide-slate-100" }, transactions.map((tx) => h("div", { key: tx.id, className: "py-3.5 flex items-center justify-between" },
              h("div", { className: "flex items-center gap-3" },
                h("div", { className: "p-2 rounded-lg " + (tx.type === "CREDIT" ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600") }, tx.type === "CREDIT" ? h(ArrowDownLeft, { className: "w-4 h-4" }) : h(ArrowUpRight, { className: "w-4 h-4" })),
                h("div", null, h("p", { className: "text-sm font-medium" }, tx.title), h("p", { className: "text-xs text-slate-500" }, tx.actor + " • " + tx.time))
              ),
              h("span", { className: "text-sm font-bold " + (tx.type === "CREDIT" ? "text-emerald-600" : "text-rose-600") }, (tx.type === "CREDIT" ? "+" : "-") + formatXAF(tx.amount))
            )))
          )
        ),
        activeTab === "pos" && h("div", { className: "bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4" },
          h("h2", { className: "text-lg font-bold" }, "Vendor / Canteen Point of Sale"),
          h("div", { className: "p-4 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between" },
            h("div", null, h("p", { className: "text-xs text-slate-500" }, "Scanned Student Card"), h("p", { className: "font-semibold" }, student.name + " (" + student.id + ")")),
            h("div", { className: "text-right" }, h("p", { className: "text-xs text-slate-500" }, "Available Wallet"), h("p", { className: "font-bold text-sky-700" }, formatXAF(student.walletBalance)))
          ),
          h("div", { className: "flex flex-wrap gap-3" },
            h("button", { onClick: () => handleVendorCharge(500, "Sandwich Poulet"), className: "px-4 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold cursor-pointer" }, "Charge 500 FCFA (Sandwich)"),
            h("button", { onClick: () => handleVendorCharge(1000, "Plat Chaud + Eau"), className: "px-4 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold cursor-pointer" }, "Charge 1,000 FCFA (Lunch Menu)")
          )
        ),
        activeTab === "fees" && h("div", { className: "bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4" },
          h("h2", { className: "text-lg font-bold" }, "Tuition Fees & Installments"),
          fees.map((fee) => h("div", { key: fee.id, className: "p-4 rounded-lg border border-slate-200 flex items-center justify-between" },
            h("div", null, h("p", { className: "font-semibold" }, fee.title), h("p", { className: "text-xs text-slate-500" }, "Due: " + fee.dueDate + " • Amount: " + formatXAF(fee.amount))),
            fee.status === "PAID" ? h("span", { className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200" }, h(CheckCircle2, { className: "w-3.5 h-3.5" }), " PAID (" + fee.method + ")") : h("button", { onClick: () => setMomoModal({ open: true, type: "FEE", feeItem: fee }), className: "px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold cursor-pointer" }, "Pay via Mobile Money")
          ))
        ),
        activeTab === "requests" && h(React.Fragment, null,
          h("div", { className: "bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4" },
            h("h2", { className: "text-lg font-bold" }, "School Requests & Authorizations"),
            requests.map((req) => h("div", { key: req.id, className: "p-4 rounded-lg border border-slate-200 flex items-center justify-between" },
              h("div", null, h("p", { className: "font-semibold" }, req.title), h("p", { className: "text-xs text-slate-500" }, "Organizer: " + req.teacher + " • Date: " + req.date + " • Fee: " + formatXAF(req.fee))),
              req.status === "PENDING_PARENT" ? (role.id === "parent" ? h("button", { onClick: () => setRequests((p) => p.map((r) => (r.id === req.id ? { ...r, status: "APPROVED" } : r))), className: "px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer" }, "Approve & Sign") : h("span", { className: "text-xs font-semibold text-amber-600" }, "AWAITING PARENT")) : h("span", { className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200" }, h(CheckCircle2, { className: "w-3.5 h-3.5" }), " APPROVED BY PARENT")
            ))
          ),
          h(AcademicRecordsView, { student, tenant, role })
        )
      )
    ),
    h(MobileMoneyModal, { isOpen: momoModal.open, onClose: () => setMomoModal({ open: false, type: "WALLET", feeItem: null }), purpose: momoModal.type === "FEE" ? "Pay " + (momoModal.feeItem?.title || "") : "Top Up Student Wallet", defaultAmount: momoModal.type === "FEE" ? momoModal.feeItem?.amount : 5000, fixedAmount: momoModal.type === "FEE", onSuccess: handleMomoSuccess, formatXAF })
  );
}
