import React, { useState } from 'react';
import { Smartphone, X, Loader2, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function MobileMoneyModal({ isOpen, onClose, purpose, defaultAmount = 5000, fixedAmount = false, onSuccess, formatXAF }) {
  const [provider, setProvider] = useState('MTN MoMo');
  const [phone, setPhone] = useState('677 42 18 90');
  const [amount, setAmount] = useState(defaultAmount);
  const [step, setStep] = useState('FORM'); // FORM | PROCESSING | DONE

  if (!isOpen) return null;

  const isMTN = provider === 'MTN MoMo';

  const handlePay = (e) => {
    e.preventDefault();
    setStep('PROCESSING');
    setTimeout(() => {
      setStep('DONE');
      setTimeout(() => {
        onSuccess(Number(amount), provider, phone);
        setStep('FORM');
        onClose();
      }, 1100);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-sky-600" />
            <h3 className="font-bold text-slate-900">{purpose}</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X className="w-5 h-5" /></button>
        </div>

        {step === 'FORM' && (
          <form onSubmit={handlePay} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Select Mobile Money Operator</label>
              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => setProvider('MTN MoMo')} className={`p-3 rounded-xl border-2 text-left transition cursor-pointer ${isMTN ? 'border-amber-400 bg-amber-50' : 'border-slate-200'}`}>
                  <p className="font-bold text-sm text-slate-900">MTN MoMo</p>
                  <p className="text-xs text-slate-500">67x / 650-654 / 68x</p>
                </button>
                <button type="button" onClick={() => setProvider('Orange Money')} className={`p-3 rounded-xl border-2 text-left transition cursor-pointer ${!isMTN ? 'border-orange-500 bg-orange-50' : 'border-slate-200'}`}>
                  <p className="font-bold text-sm text-slate-900">Orange Money</p>
                  <p className="text-xs text-slate-500">69x / 655-659</p>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Cameroon Phone Number (+237)</label>
              <div className="flex rounded-lg border border-slate-300 overflow-hidden">
                <span className="px-3 py-2 bg-slate-100 text-slate-600 text-sm font-semibold border-r border-slate-300">+237</span>
                <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="flex-1 px-3 py-2 text-sm focus:outline-none" required />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Amount (FCFA)</label>
              {fixedAmount ? (
                <div className="px-3 py-2.5 rounded-lg bg-slate-50 border border-slate-200 font-bold text-slate-900">{formatXAF(defaultAmount)}</div>
              ) : (
                <div className="space-y-2">
                  <input type="number" min="500" step="100" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-semibold" required />
                  <div className="flex gap-2">
                    {[2000, 5000, 10000].map((preset) => (
                      <button key={preset} type="button" onClick={() => setAmount(preset)} className="px-2.5 py-1 text-xs rounded-md bg-slate-100 hover:bg-slate-200 font-medium cursor-pointer">
                        {preset.toLocaleString('fr-CM')} FCFA
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 p-2.5 rounded-lg">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Secured via CamPay / NotchPay Sandbox Gateway</span>
            </div>

            <button type="submit" className={`w-full py-2.5 rounded-xl font-bold text-sm cursor-pointer transition ${isMTN ? 'bg-amber-400 hover:bg-amber-500 text-slate-950' : 'bg-orange-600 hover:bg-orange-700 text-white'}`}>
              Confirm & Send USSD Prompt ({formatXAF(fixedAmount ? defaultAmount : Number(amount || 0))})
            </button>
          </form>
        )}

        {step === 'PROCESSING' && (
          <div className="p-8 text-center space-y-3">
            <Loader2 className="w-10 h-10 text-sky-600 animate-spin mx-auto" />
            <h4 className="font-bold text-slate-900">Waiting for PIN Confirmation...</h4>
            <p className="text-xs text-slate-500">
              USSD push sent to <strong>+237 {phone}</strong> via <strong>{provider}</strong> ({isMTN ? '*126#' : '#150#'}).
            </p>
          </div>
        )}

        {step === 'DONE' && (
          <div className="p-8 text-center space-y-2">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h4 className="font-bold text-slate-900">Payment Confirmed!</h4>
            <p className="text-xs text-slate-500">Updating EduTrack Cloud ledger...</p>
          </div>
        )}
      </div>
    </div>
  );
}
