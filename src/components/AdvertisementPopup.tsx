import { TrendingUp, Shield, Zap, BadgePercent, X } from 'lucide-react';

interface AdvertisementPopupProps {
  onProceed: () => void;
  onClose?: () => void;
}

export function AdvertisementPopup({ onProceed, onClose }: AdvertisementPopupProps) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0047AB] to-[#0056D2] px-8 py-6 relative">
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
          )}
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
              <span className="text-[#0047AB]">💰</span>
            </div>
            <div>
              <h2 className="text-white">Loan Assist AI</h2>
              <p className="text-white/80">Personal Loans</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 bg-[#FFC727]/10 border border-[#FFC727]/30 rounded-full px-4 py-2 mb-4">
              <Zap className="w-4 h-4 text-[#FFC727]" />
              <span className="text-[#0047AB]">Limited Time Offer</span>
            </div>
            
            <h1 className="text-[#0047AB] mb-3">
              Get Instant Personal Loan
            </h1>
            
            <p className="text-gray-600 text-lg mb-4">
              Pre-approved loans up to ₹10 Lakhs at attractive interest rates
            </p>

            <div className="bg-gradient-to-r from-[#FFC727] to-[#FFD34E] rounded-2xl p-6 mb-6">
              <div className="flex items-center justify-center gap-2 mb-2">
                <BadgePercent className="w-6 h-6 text-[#0047AB]" />
                <span className="text-[#0047AB]">Special Rate</span>
              </div>
              <div className="text-[#0047AB]">
                10.49% p.a. onwards
              </div>
              <p className="text-[#0047AB]/80 mt-2">Processing fee waived off*</p>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-[#0047AB]/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Zap className="w-6 h-6 text-[#0047AB]" />
              </div>
              <p className="text-sm text-gray-600">5 Min Approval</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#0047AB]/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Shield className="w-6 h-6 text-[#0047AB]" />
              </div>
              <p className="text-sm text-gray-600">100% Secure</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#0047AB]/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                <TrendingUp className="w-6 h-6 text-[#0047AB]" />
              </div>
              <p className="text-sm text-gray-600">Flexible Tenure</p>
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={onProceed}
            className="w-full bg-[#0047AB] hover:bg-[#0056D2] text-white py-4 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
          >
            Check Your Eligibility Now
          </button>
          
          <p className="text-xs text-gray-500 text-center mt-4">
            *Terms and conditions apply. Processing fee may vary based on loan amount and tenure.
          </p>
        </div>
      </div>
    </div>
  );
}