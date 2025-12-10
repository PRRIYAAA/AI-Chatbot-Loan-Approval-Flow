import { X, Download, CheckCircle, Building2, Calendar, IndianRupee, FileText } from 'lucide-react';
import { Customer } from '../data/customers';

interface SanctionLetterProps {
  customer: Customer;
  loanAmount: number;
  tenure: number;
  emi: number;
  onClose: () => void;
}

export function SanctionLetter({ customer, loanAmount, tenure, emi, onClose }: SanctionLetterProps) {
  const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  const interestRate = 12;
  const totalPayable = emi * tenure;
  const totalInterest = totalPayable - loanAmount;

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 print:p-0 print:bg-transparent print:block">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl print:max-w-none print:max-h-none print:overflow-visible print:shadow-none print:rounded-none">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-[#0047AB] to-[#0056D2] text-white p-6 rounded-t-2xl flex items-center justify-between print:hidden">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-white">Loan Sanction Letter</h2>
              <p className="text-white/80 text-sm">Reference: TCC/{new Date().getFullYear()}/{Math.random().toString(36).substring(2, 10).toUpperCase()}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 transition-colors flex items-center justify-center print:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success Banner */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-b-4 border-green-500 p-6 print:hidden">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
              <CheckCircle className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="text-green-900">Congratulations! Your Loan is Approved</div>
              <p className="text-green-700 text-sm">Funds will be disbursed to your account within 24 hours</p>
            </div>
          </div>
        </div>

        {/* Letter Content */}
        <div className="p-8 space-y-6">
          {/* Company Header */}
          <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
            <div className="w-16 h-16 bg-[#0047AB] rounded-xl flex items-center justify-center">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="text-gray-900">Loan Assist AI</div>
              <p className="text-sm text-gray-600">AI-Powered Personal Loan Platform</p>
              <p className="text-sm text-gray-600">Mumbai - 400013</p>
            </div>
          </div>

          {/* Date */}
          <div className="text-sm text-gray-600">
            Date: {today}
          </div>

          {/* Customer Details */}
          <div>
            <div className="text-sm text-gray-600 mb-2">To,</div>
            <div className="bg-gray-50 rounded-xl p-4 space-y-1">
              <div className="text-gray-900">{customer.name}</div>
              <div className="text-sm text-gray-600">{customer.city}</div>
              <div className="text-sm text-gray-600">{customer.phone}</div>
            </div>
          </div>

          {/* Subject */}
          <div>
            <div className="text-sm text-gray-600 mb-2">Subject:</div>
            <div className="bg-[#0047AB]/5 border-l-4 border-[#0047AB] p-4 rounded-r-xl">
              <p className="text-gray-900">
                Sanction of Personal Loan - ₹{(loanAmount / 100000).toFixed(2)} Lakhs
              </p>
            </div>
          </div>

          {/* Body */}
          <div className="text-sm text-gray-700 space-y-4">
            <p>Dear {customer.name},</p>
            <p>
              We are pleased to inform you that your application for a Personal Loan has been approved. 
              We appreciate your trust in Loan Assist AI and are delighted to be of service to you.
            </p>
            <p>
              This letter serves as formal confirmation of your loan sanction. Please find the details of 
              your approved loan below:
            </p>
          </div>

          {/* Loan Details Grid */}
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <IndianRupee className="w-4 h-4 text-[#0047AB]" />
                  <span className="text-sm text-gray-500">Loan Amount</span>
                </div>
                <div className="text-gray-900">₹{loanAmount.toLocaleString('en-IN')}</div>
              </div>

              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-[#0047AB]" />
                  <span className="text-sm text-gray-500">Loan Tenure</span>
                </div>
                <div className="text-gray-900">{tenure} months</div>
              </div>

              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <IndianRupee className="w-4 h-4 text-[#0047AB]" />
                  <span className="text-sm text-gray-500">Monthly EMI</span>
                </div>
                <div className="text-gray-900">₹{emi.toLocaleString('en-IN')}</div>
              </div>

              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm text-gray-500">Interest Rate</span>
                </div>
                <div className="text-gray-900">{interestRate}% per annum</div>
              </div>

              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm text-gray-500">Total Interest</span>
                </div>
                <div className="text-gray-900">₹{totalInterest.toLocaleString('en-IN')}</div>
              </div>

              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm text-gray-500">Total Payable</span>
                </div>
                <div className="text-gray-900">₹{totalPayable.toLocaleString('en-IN')}</div>
              </div>
            </div>
          </div>

          {/* EMI Schedule Summary */}
          <div className="bg-gradient-to-r from-[#FFC727] to-[#FFD34E] rounded-xl p-6">
            <div className="text-[#0047AB] mb-3">EMI Payment Schedule</div>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <div className="text-[#0047AB]/70 mb-1">First EMI Due</div>
                <div className="text-[#0047AB]">
                  {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </div>
              </div>
              <div>
                <div className="text-[#0047AB]/70 mb-1">EMI Date</div>
                <div className="text-[#0047AB]">{new Date().getDate()} of every month</div>
              </div>
              <div>
                <div className="text-[#0047AB]/70 mb-1">Last EMI Due</div>
                <div className="text-[#0047AB]">
                  {new Date(Date.now() + tenure * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                </div>
              </div>
            </div>
          </div>

          {/* Terms & Conditions */}
          <div className="bg-gray-50 rounded-xl p-6">
            <div className="text-gray-900 mb-3">Terms & Conditions</div>
            <ul className="text-sm text-gray-600 space-y-2 list-disc list-inside">
              <li>The loan is subject to the terms and conditions specified in the loan agreement</li>
              <li>EMI payments must be made on or before the due date to avoid late payment charges</li>
              <li>Prepayment of the loan is allowed with applicable prepayment charges</li>
              <li>The loan is secured against personal guarantees as per the agreement</li>
              <li>Any change in contact details must be intimated to Loan Assist AI immediately</li>
            </ul>
          </div>

          {/* Closing */}
          <div className="text-sm text-gray-700 space-y-4">
            <p>
              Contact our customer service at 1800-LOAN-AI for any queries related to your loan.
            </p>
            <p>We wish you all the best and look forward to a long and mutually beneficial relationship.</p>
          </div>

          {/* Signature */}
          <div className="pt-6 border-t border-gray-200">
            <div className="text-gray-900 mb-1">Yours sincerely,</div>
            <div className="text-gray-700">Authorized Signatory</div>
            <div className="text-sm text-gray-600">Loan Assist AI</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 rounded-b-2xl flex gap-4 print:hidden">
          <button
            onClick={handleDownload}
            className="flex-1 bg-[#0047AB] hover:bg-[#0056D2] text-white py-3 rounded-xl transition-colors shadow-lg flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            Download Letter
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}