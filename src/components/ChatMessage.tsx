import { Bot, User, Handshake, IdCard, BarChart3, FileCheck, Upload, AlertCircle, CheckCircle, TrendingUp, Calendar, IndianRupee } from 'lucide-react';
import { Customer } from '../data/customers';

export interface MessageType {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  agentType?: 'master' | 'sales' | 'verification' | 'underwriting' | 'sanction';
  timestamp: Date;
  quickReplies?: string[];
  showLoanDetails?: boolean;
  showKYCDetails?: boolean;
  showCreditScore?: boolean;
  showSalaryUpload?: boolean;
  showRejection?: boolean;
}

interface ChatMessageProps {
  message: MessageType;
  customer: Customer;
  loanAmount: number;
  tenure: number;
  onLoanAmountChange: (amount: number) => void;
  onTenureChange: (tenure: number) => void;
  onPurposeSelect?: (purpose: string) => void;
  onAmountSelect?: (amount: string) => void;
  onLoanConfirm?: () => void;
  onKYCConfirm?: () => void;
  onSalaryUpload?: () => void;
  onTryDifferentTerms?: () => void;
  calculateEMI: () => number;
}

export function ChatMessage({
  message,
  customer,
  loanAmount,
  tenure,
  onLoanAmountChange,
  onTenureChange,
  onPurposeSelect,
  onAmountSelect,
  onLoanConfirm,
  onKYCConfirm,
  onSalaryUpload,
  onTryDifferentTerms,
  calculateEMI
}: ChatMessageProps) {
  const getAgentIcon = () => {
    switch (message.agentType) {
      case 'sales':
        return <Handshake className="w-4 h-4" />;
      case 'verification':
        return <IdCard className="w-4 h-4" />;
      case 'underwriting':
        return <BarChart3 className="w-4 h-4" />;
      case 'sanction':
        return <FileCheck className="w-4 h-4" />;
      default:
        return <Bot className="w-4 h-4" />;
    }
  };

  const getAgentLabel = () => {
    switch (message.agentType) {
      case 'sales':
        return 'Sales Agent 🤝';
      case 'verification':
        return 'Verification Agent 🪪';
      case 'underwriting':
        return 'Underwriting Agent 📊';
      case 'sanction':
        return 'Sanction Agent 📄';
      default:
        return 'Master Agent';
    }
  };

  const getAgentColor = () => {
    switch (message.agentType) {
      case 'sales':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'verification':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'underwriting':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'sanction':
        return 'bg-green-100 text-green-700 border-green-200';
      default:
        return 'bg-[#0047AB] text-white border-[#0047AB]';
    }
  };

  if (message.sender === 'user') {
    return (
      <div className="flex gap-2 items-end justify-end">
        <div className="bg-[#0047AB] text-white rounded-2xl rounded-br-md px-4 py-3 max-w-md shadow-sm">
          <p>{message.text}</p>
        </div>
        <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
          <User className="w-4 h-4 text-gray-600" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-2 items-start">
      <div className={`w-8 h-8 rounded-full ${getAgentColor()} border flex items-center justify-center flex-shrink-0`}>
        {getAgentIcon()}
      </div>
      
      <div className="flex-1 max-w-2xl">
        {message.agentType && (
          <div className="text-xs text-gray-500 mb-1 ml-1">{getAgentLabel()}</div>
        )}
        
        <div className="bg-white rounded-2xl rounded-tl-md px-4 py-3 shadow-sm border border-gray-100">
          <p className="text-gray-800">{message.text}</p>
        </div>

        {/* Quick Replies */}
        {message.quickReplies && (
          <div className="flex flex-wrap gap-2 mt-3">
            {message.quickReplies.map((reply, index) => (
              <button
                key={index}
                onClick={() => {
                  if (message.text.includes('loan for')) {
                    onPurposeSelect?.(reply);
                  } else if (message.text.includes('amount')) {
                    onAmountSelect?.(reply);
                  }
                }}
                className="bg-white border-2 border-[#0047AB] text-[#0047AB] px-4 py-2 rounded-full hover:bg-[#0047AB] hover:text-white transition-all text-sm"
              >
                {reply}
              </button>
            ))}
          </div>
        )}

        {/* Loan Details Card */}
        {message.showLoanDetails && (
          <div className="mt-4 bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-200 shadow-lg">
            <div className="mb-4">
              <label className="block text-sm text-gray-600 mb-2">
                Loan Amount (₹)
              </label>
              <input
                type="range"
                min="50000"
                max={customer.preApprovedLimit * 2}
                step="10000"
                value={loanAmount}
                onChange={(e) => onLoanAmountChange(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0047AB]"
              />
              <div className="flex justify-between items-center mt-2">
                <span className="text-gray-500 text-sm">₹50K</span>
                <div className="bg-[#0047AB] text-white px-4 py-2 rounded-lg">
                  ₹{(loanAmount / 100000).toFixed(2)}L
                </div>
                <span className="text-gray-500 text-sm">₹{(customer.preApprovedLimit * 2 / 100000).toFixed(0)}L</span>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm text-gray-600 mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />
                Loan Tenure (months)
              </label>
              <select
                value={tenure}
                onChange={(e) => onTenureChange(Number(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
              >
                {[12, 18, 24, 30, 36, 42, 48, 54, 60].map((months) => (
                  <option key={months} value={months}>
                    {months} months ({Math.floor(months / 12)} {months >= 24 ? 'years' : 'year'})
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-gradient-to-r from-[#FFC727] to-[#FFD34E] rounded-xl p-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#0047AB]">Monthly EMI</span>
                <div className="text-[#0047AB]">
                  ₹{calculateEMI().toLocaleString('en-IN')}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs text-[#0047AB]/80">
                <div>
                  <div>Principal</div>
                  <div>₹{(loanAmount / 100000).toFixed(1)}L</div>
                </div>
                <div>
                  <div>Interest</div>
                  <div>12% p.a.</div>
                </div>
                <div>
                  <div>Total</div>
                  <div>₹{((calculateEMI() * tenure) / 100000).toFixed(2)}L</div>
                </div>
              </div>
            </div>

            <button
              onClick={onLoanConfirm}
              className="w-full bg-[#0047AB] hover:bg-[#0056D2] text-white py-3 rounded-xl transition-colors shadow-lg"
            >
              Confirm Loan Details
            </button>
          </div>
        )}

        {/* KYC Details Card */}
        {message.showKYCDetails && (
          <div className="mt-4 bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-200 shadow-lg space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Full Name</label>
                <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-gray-800">{customer.name}</span>
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Phone Number</label>
                <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-gray-800">{customer.phone}</span>
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">PAN Number</label>
                <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-gray-800">{customer.pan}</span>
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Aadhaar Number</label>
                <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-gray-800">{customer.aadhaar}</span>
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs text-gray-500 mb-1">City</label>
                <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-gray-800">{customer.city}</span>
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs text-gray-500 mb-1">Employment Status</label>
                <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-gray-800">{customer.employmentStatus}</span>
                </div>
              </div>
            </div>

            <button
              onClick={onKYCConfirm}
              className="w-full bg-[#0047AB] hover:bg-[#0056D2] text-white py-3 rounded-xl transition-colors shadow-lg"
            >
              Confirm Details
            </button>
          </div>
        )}

        {/* Credit Score Card */}
        {message.showCreditScore && (
          <div className="mt-4 bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-200 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-sm text-gray-500 mb-1">Your Credit Score</div>
                <div className="text-gray-800">
                  {customer.creditScore} / 900
                </div>
              </div>
              <div className="relative w-24 h-24">
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#e5e7eb"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke={customer.creditScore >= 700 ? '#10b981' : '#ef4444'}
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${(customer.creditScore / 900) * 251.2} 251.2`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <TrendingUp className={`w-6 h-6 ${customer.creditScore >= 700 ? 'text-green-500' : 'text-red-500'}`} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-white rounded-lg p-3 border border-gray-200">
                <div className="text-xs text-gray-500 mb-1">Requested Amount</div>
                <div className="text-sm text-gray-800">₹{(loanAmount / 100000).toFixed(2)}L</div>
              </div>
              <div className="bg-white rounded-lg p-3 border border-gray-200">
                <div className="text-xs text-gray-500 mb-1">Pre-approved Limit</div>
                <div className="text-sm text-gray-800">₹{(customer.preApprovedLimit / 100000).toFixed(2)}L</div>
              </div>
              <div className="bg-white rounded-lg p-3 border border-gray-200">
                <div className="text-xs text-gray-500 mb-1">Monthly Salary</div>
                <div className="text-sm text-gray-800">₹{(customer.monthlySalary / 1000).toFixed(0)}K</div>
              </div>
              <div className="bg-white rounded-lg p-3 border border-gray-200">
                <div className="text-xs text-gray-500 mb-1">Current Loans</div>
                <div className="text-sm text-gray-800">{customer.currentLoan === 'None' ? 'None' : 'Active'}</div>
              </div>
            </div>

            {customer.creditScore >= 700 && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-green-800">
                  Credit score meets minimum requirement of 700
                </div>
              </div>
            )}

            {customer.creditScore < 700 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-red-800">
                  Credit score below minimum requirement of 700
                </div>
              </div>
            )}
          </div>
        )}

        {/* Salary Upload Card */}
        {message.showSalaryUpload && (
          <div className="mt-4 bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-200 shadow-lg">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-800">
                  Your requested amount (₹{(loanAmount / 100000).toFixed(2)}L) exceeds your pre-approved limit (₹{(customer.preApprovedLimit / 100000).toFixed(2)}L). Please upload your latest salary slip for verification.
                </div>
              </div>
            </div>

            <button
              onClick={onSalaryUpload}
              className="w-full bg-[#0047AB] hover:bg-[#0056D2] text-white py-3 rounded-xl transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              <Upload className="w-5 h-5" />
              Upload Salary Slip
            </button>
          </div>
        )}

        {/* Rejection Card */}
        {message.showRejection && (
          <div className="mt-4 bg-gradient-to-br from-red-50 to-white rounded-2xl p-6 border border-red-200 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <div className="text-red-900">Application Not Approved</div>
                <div className="text-sm text-red-600">We're unable to process this loan at this time</div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 mb-4 space-y-2 text-sm text-gray-700">
              <div>Suggestions to improve your eligibility:</div>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                <li>Improve your credit score by paying bills on time</li>
                <li>Reduce existing debt obligations</li>
                <li>Request a lower loan amount</li>
                <li>Choose a longer tenure to reduce EMI</li>
              </ul>
            </div>

            <button
              onClick={onTryDifferentTerms}
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-xl transition-colors"
            >
              Try Different Loan Terms
            </button>
          </div>
        )}
      </div>
    </div>
  );
}