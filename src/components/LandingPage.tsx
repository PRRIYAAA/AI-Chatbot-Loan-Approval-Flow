import { MessageCircle, TrendingUp, Shield, Zap, CheckCircle } from 'lucide-react';
import { Customer } from '../data/customers';

interface LandingPageProps {
  onStartChat: () => void;
  customer: Customer;
}

export function LandingPage({ onStartChat, customer }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0047AB] via-[#0056D2] to-[#0047AB]">
      {/* Hero Section */}
      <div className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-2 mb-8">
            <Zap className="w-4 h-4 text-[#FFC727]" />
            <span className="text-white">AI-Powered Instant Loan Approval</span>
          </div>
          
          <h1 className="text-white mb-6">
            Personal Loans Made Simple
          </h1>
          
          <p className="text-white/90 text-xl mb-8 max-w-2xl mx-auto">
            Get instant personal loan approval up to ₹10 lakhs in minutes. Our AI-powered chatbot guides you through every step.
          </p>

          {/* Pre-approved Banner */}
          <div className="bg-gradient-to-r from-[#FFC727] to-[#FFD34E] rounded-2xl p-6 mb-8 max-w-2xl mx-auto shadow-2xl">
            <div className="flex items-center justify-center gap-2 mb-3">
              <CheckCircle className="w-6 h-6 text-[#0047AB]" />
              <span className="text-[#0047AB]">
                Hello, {customer.name}!
              </span>
            </div>
            <p className="text-[#0047AB] text-lg mb-2">You are pre-approved for</p>
            <div className="text-[#0047AB]">
              ₹{(customer.preApprovedLimit / 100000).toFixed(2)} Lakhs
            </div>
            <p className="text-[#0047AB]/80 mt-2">Based on your credit score of {customer.creditScore}/900</p>
          </div>

          <button
            onClick={onStartChat}
            className="bg-[#FFC727] hover:bg-[#FFD34E] text-[#0047AB] px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 inline-flex items-center gap-3"
          >
            <MessageCircle className="w-6 h-6" />
            <span>Chat Now - Get Instant Approval</span>
          </button>

          <p className="text-white/70 mt-4">No paperwork required • Instant disbursement</p>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-[#FFC727] rounded-xl flex items-center justify-center mx-auto mb-4">
              <Zap className="w-6 h-6 text-[#0047AB]" />
            </div>
            <h3 className="text-white mb-2">Instant Decision</h3>
            <p className="text-white/80">Get loan approval in under 5 minutes with our AI-powered system</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-[#FFC727] rounded-xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-[#0047AB]" />
            </div>
            <h3 className="text-white mb-2">Secure & Safe</h3>
            <p className="text-white/80">Bank-grade encryption protects your personal information</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-[#FFC727] rounded-xl flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-[#0047AB]" />
            </div>
            <h3 className="text-white mb-2">Flexible Terms</h3>
            <p className="text-white/80">Choose your loan amount and tenure that suits your needs</p>
          </div>
        </div>
      </div>
    </div>
  );
}
