export const TENANTS = [
  { id: 'sch-yde-01', name: 'Collège Vogt — Yaoundé', code: 'VOGT' },
  { id: 'sch-dla-02', name: 'Lycée Bilingue de Bonabéri — Douala', code: 'LBB' },
];
export const ROLES = [
  { id: 'parent', label: 'Parent', user: 'Mme. Claudine Ngo' },
  { id: 'vendor', label: 'Vendor / Cashier', user: 'Jean-Paul Kamga (Cantine)' },
  { id: 'bursar', label: 'Bursar (Intendant)', user: 'M. Hervé Mbarga' },
  { id: 'school_admin', label: 'School Admin', user: 'Dr. Aline Fomba' },
  { id: 'teacher', label: 'Teacher', user: 'M. Samuel Etoundi' },
  { id: 'student', label: 'Student', user: 'Junior Ngo (Form 4A)' },
  { id: 'platform_admin', label: 'Platform Admin', user: 'EduTrack Ops' },
];
export const INITIAL_STUDENT = {
  id: 'STU-2026-041',
  name: 'Junior Ngo',
  className: 'Form 4 Science A',
  walletBalance: 4500,
  dailyLimit: 2000,
  spentToday: 800,
};
export const INITIAL_TRANSACTIONS = [
  { id: 'TX-902', type: 'DEBIT', title: 'Canteen — Beignets & Jus', actor: 'Cantine Centrale', amount: 800, time: 'Today, 10:15 AM' },
  { id: 'TX-901', type: 'CREDIT', title: 'Wallet Top-Up (MTN MoMo)', actor: 'CamPay Sandbox', amount: 5000, time: 'Yesterday, 06:40 PM' },
];
export const INITIAL_FEES = [
  { id: 'FEE-01', title: 'First Term Tuition (Tranche 1)', dueDate: '15 Sep 2026', amount: 150000, status: 'PAID', method: 'Orange Money' },
  { id: 'FEE-02', title: 'Second Term Tuition (Tranche 2)', dueDate: '10 Jan 2027', amount: 120000, status: 'UNPAID', method: null },
];
export const INITIAL_REQUESTS = [
  { id: 'REQ-101', title: 'Excursion Scientifique — Musée National de Yaoundé', date: '20 Dec 2026', fee: 3500, teacher: 'M. Samuel Etoundi', status: 'PENDING_PARENT' },
];
