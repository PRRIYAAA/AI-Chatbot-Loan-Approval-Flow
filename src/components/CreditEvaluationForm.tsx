import { useState, useRef } from 'react';
import { ArrowLeft, Upload, CheckCircle, Loader2, Database, Building2, Shield, FileText, X } from 'lucide-react';
import { Customer } from '../data/customers';

interface CreditEvaluationFormProps {
  onComplete: (customer: Customer) => void;
  onBack: () => void;
  existingCustomers: Customer[];
}

interface FormData {
  name: string;
  phone: string;
  pan: string;
  aadhaar: string;
  monthlySalary: string;
}

export function CreditEvaluationForm({ onComplete, onBack, existingCustomers }: CreditEvaluationFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    pan: '',
    aadhaar: '',
    monthlySalary: ''
  });
  
  const [step, setStep] = useState<'form' | 'evaluation' | 'complete'>('form');
  const [evaluationSteps, setEvaluationSteps] = useState({
    creditBureau: 'pending',
    crmVerification: 'pending',
    offerMart: 'pending',
    salaryUpload: 'pending'
  });
  const [evaluatedCustomer, setEvaluatedCustomer] = useState<Customer | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessingPayslip, setIsProcessingPayslip] = useState(false);
  const [extractedSalary, setExtractedSalary] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadedFile(file);
    setIsProcessingPayslip(true);

    // Simulate OCR/document processing
    await simulateAPICall(2000);

    // Simulate extracting salary from payslip
    // In this demo, we'll use a realistic salary value
    const mockExtractedSalary = 72834; // Based on the provided payslip image
    setExtractedSalary(mockExtractedSalary);

    // Auto-fill the monthly salary field
    setFormData(prev => ({ ...prev, monthlySalary: mockExtractedSalary.toString() }));

    setIsProcessingPayslip(false);
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
    setExtractedSalary(null);
    // Clear the monthly salary field when file is removed
    setFormData(prev => ({ ...prev, monthlySalary: '' }));
  };

  const isFormValid = () => {
    return formData.name && 
           formData.phone && 
           formData.pan && 
           formData.aadhaar && 
           formData.monthlySalary &&
           uploadedFile !== null; // Salary slip is now mandatory
  };

  const simulateAPICall = (duration: number) => {
    return new Promise(resolve => setTimeout(resolve, duration));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid()) return;

    setStep('evaluation');

    // Step 1: Credit Bureau API
    await simulateAPICall(1500);
    setEvaluationSteps(prev => ({ ...prev, creditBureau: 'loading' }));
    await simulateAPICall(2000);
    setEvaluationSteps(prev => ({ ...prev, creditBureau: 'complete' }));

    // Step 2: CRM Verification
    await simulateAPICall(500);
    setEvaluationSteps(prev => ({ ...prev, crmVerification: 'loading' }));
    await simulateAPICall(1500);
    setEvaluationSteps(prev => ({ ...prev, crmVerification: 'complete' }));

    // Step 3: Offer Mart Server
    await simulateAPICall(500);
    setEvaluationSteps(prev => ({ ...prev, offerMart: 'loading' }));
    await simulateAPICall(1800);
    setEvaluationSteps(prev => ({ ...prev, offerMart: 'complete' }));

    // Step 4: Salary Slip Upload (Simulated)
    await simulateAPICall(500);
    setEvaluationSteps(prev => ({ ...prev, salaryUpload: 'loading' }));
    await simulateAPICall(1200);
    setEvaluationSteps(prev => ({ ...prev, salaryUpload: 'complete' }));

    // Check if customer exists in our database
    const existingCustomer = existingCustomers.find(
      c => c.pan.toLowerCase() === formData.pan.toUpperCase() ||
           c.phone === formData.phone
    );

    let customerData: Customer;

    if (existingCustomer) {
      // Use existing customer data
      customerData = existingCustomer;
    } else {
      // Create new customer with synthetic data
      const salary = parseInt(formData.monthlySalary);
      const syntheticCreditScore = Math.floor(Math.random() * 250) + 650; // 650-900
      const preApprovedLimit = Math.floor((salary * 0.4) * 12); // ~40% of annual salary
      
      customerData = {
        id: Date.now(),
        name: formData.name,
        age: 30,
        city: 'Mumbai',
        phone: formData.phone,
        pan: formData.pan.toUpperCase(),
        aadhaar: formData.aadhaar,
        currentLoan: 'None',
        creditScore: syntheticCreditScore,
        preApprovedLimit: preApprovedLimit,
        monthlySalary: salary,
        employmentStatus: 'Salaried',
        loanPurpose: 'Personal',
        requestedAmount: Math.floor(preApprovedLimit * 0.8),
        preferredTenure: 36,
        expectedEMI: 0
      };
    }

    setEvaluatedCustomer(customerData);
    
    await simulateAPICall(1000);
    setStep('complete');
  };

  const handleProceedToChat = () => {
    if (evaluatedCustomer) {
      onComplete(evaluatedCustomer);
    }
  };

  if (step === 'evaluation') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#0047AB] rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-[#0047AB] mb-2">Credit Evaluation Agent</h2>
            <p className="text-gray-600">Verifying your details and checking eligibility...</p>
          </div>

          <div className="space-y-4">
            {/* Credit Bureau API */}
            <div className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
              evaluationSteps.creditBureau === 'complete' 
                ? 'bg-green-50 border-green-200' 
                : evaluationSteps.creditBureau === 'loading'
                ? 'bg-blue-50 border-blue-200'
                : 'bg-gray-50 border-gray-200'
            }`}>
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                <Database className="w-6 h-6 text-[#0047AB]" />
              </div>
              <div className="flex-1">
                <p>Credit Bureau API</p>
                <p className="text-sm text-gray-600">Fetching credit score from CIBIL</p>
              </div>
              {evaluationSteps.creditBureau === 'loading' && (
                <Loader2 className="w-5 h-5 text-[#0047AB] animate-spin" />
              )}
              {evaluationSteps.creditBureau === 'complete' && (
                <CheckCircle className="w-5 h-5 text-green-600" />
              )}
            </div>

            {/* CRM Verification */}
            <div className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
              evaluationSteps.crmVerification === 'complete' 
                ? 'bg-green-50 border-green-200' 
                : evaluationSteps.crmVerification === 'loading'
                ? 'bg-blue-50 border-blue-200'
                : 'bg-gray-50 border-gray-200'
            }`}>
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                <Building2 className="w-6 h-6 text-[#0047AB]" />
              </div>
              <div className="flex-1">
                <p>CRM Server</p>
                <p className="text-sm text-gray-600">Verifying KYC and customer data</p>
              </div>
              {evaluationSteps.crmVerification === 'loading' && (
                <Loader2 className="w-5 h-5 text-[#0047AB] animate-spin" />
              )}
              {evaluationSteps.crmVerification === 'complete' && (
                <CheckCircle className="w-5 h-5 text-green-600" />
              )}
            </div>

            {/* Offer Mart Server */}
            <div className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
              evaluationSteps.offerMart === 'complete' 
                ? 'bg-green-50 border-green-200' 
                : evaluationSteps.offerMart === 'loading'
                ? 'bg-blue-50 border-blue-200'
                : 'bg-gray-50 border-gray-200'
            }`}>
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                <Shield className="w-6 h-6 text-[#0047AB]" />
              </div>
              <div className="flex-1">
                <p>Offer Mart Server</p>
                <p className="text-sm text-gray-600">Checking pre-approved loan offers</p>
              </div>
              {evaluationSteps.offerMart === 'loading' && (
                <Loader2 className="w-5 h-5 text-[#0047AB] animate-spin" />
              )}
              {evaluationSteps.offerMart === 'complete' && (
                <CheckCircle className="w-5 h-5 text-green-600" />
              )}
            </div>

            {/* Salary Slip Upload */}
            <div className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
              evaluationSteps.salaryUpload === 'complete' 
                ? 'bg-green-50 border-green-200' 
                : evaluationSteps.salaryUpload === 'loading'
                ? 'bg-blue-50 border-blue-200'
                : 'bg-gray-50 border-gray-200'
            }`}>
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                <FileText className="w-6 h-6 text-[#0047AB]" />
              </div>
              <div className="flex-1">
                <p>Document Verification</p>
                <p className="text-sm text-gray-600">Processing salary slip (simulated)</p>
              </div>
              {evaluationSteps.salaryUpload === 'loading' && (
                <Loader2 className="w-5 h-5 text-[#0047AB] animate-spin" />
              )}
              {evaluationSteps.salaryUpload === 'complete' && (
                <CheckCircle className="w-5 h-5 text-green-600" />
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'complete' && evaluatedCustomer) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-[#0047AB] mb-2">Evaluation Complete!</h2>
            <p className="text-gray-600">Your credit profile has been successfully evaluated</p>
          </div>

          <div className="bg-gradient-to-r from-[#0047AB] to-[#0056D2] rounded-2xl p-6 mb-6">
            <div className="text-center">
              <p className="text-white/90 mb-2">Credit Score</p>
              <div className="text-white mb-3">
                {evaluatedCustomer.creditScore}/900
              </div>
              <div className={`inline-block px-4 py-1 rounded-full ${
                evaluatedCustomer.creditScore >= 750 
                  ? 'bg-green-500' 
                  : evaluatedCustomer.creditScore >= 700 
                  ? 'bg-yellow-500' 
                  : 'bg-red-500'
              }`}>
                <span className="text-white text-sm">
                  {evaluatedCustomer.creditScore >= 750 ? 'Excellent' : 
                   evaluatedCustomer.creditScore >= 700 ? 'Good' : 'Fair'}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#FFC727] to-[#FFD34E] rounded-2xl p-6 mb-6">
            <div className="text-center">
              <p className="text-[#0047AB] mb-2">Pre-Approved Loan Amount</p>
              <div className="text-[#0047AB]">
                ₹{(evaluatedCustomer.preApprovedLimit / 100000).toFixed(2)} Lakhs
              </div>
              <p className="text-[#0047AB]/80 mt-2 text-sm">
                Based on your salary of ₹{(evaluatedCustomer.monthlySalary / 1000).toFixed(0)}K/month
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-sm text-gray-600 mb-1">Interest Rate</p>
              <p className="text-[#0047AB]">10.49% p.a.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-sm text-gray-600 mb-1">Max Tenure</p>
              <p className="text-[#0047AB]">60 months</p>
            </div>
          </div>

          <button
            onClick={handleProceedToChat}
            className="w-full bg-[#0047AB] hover:bg-[#0056D2] text-white py-4 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg"
          >
            Proceed to Chat with AI Agent
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-[#0047AB]">Credit Evaluation</h1>
            <p className="text-sm text-gray-600">Fill in your details to check eligibility</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm mb-2 text-gray-700">
                Full Name *
              </label>
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0047AB] focus:border-transparent"
                required
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm mb-2 text-gray-700">
                Phone Number *
              </label>
              <input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="+91-XXXXX-XXXXX"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0047AB] focus:border-transparent"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Try: +91-98765-43210 (Rajesh Kumar) to use existing customer data
              </p>
            </div>

            {/* PAN */}
            <div>
              <label htmlFor="pan" className="block text-sm mb-2 text-gray-700">
                PAN Card Number *
              </label>
              <input
                id="pan"
                type="text"
                value={formData.pan}
                onChange={(e) => handleInputChange('pan', e.target.value.toUpperCase())}
                placeholder="ABCDE1234F"
                maxLength={10}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0047AB] focus:border-transparent uppercase"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Try: ABCDE1234F to use existing customer data
              </p>
            </div>

            {/* Aadhaar */}
            <div>
              <label htmlFor="aadhaar" className="block text-sm mb-2 text-gray-700">
                Aadhaar Number *
              </label>
              <input
                id="aadhaar"
                type="text"
                value={formData.aadhaar}
                onChange={(e) => handleInputChange('aadhaar', e.target.value)}
                placeholder="XXXX-XXXX-XXXX"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0047AB] focus:border-transparent"
                required
              />
            </div>

            {/* Monthly Salary */}
            <div>
              <label htmlFor="salary" className="block text-sm mb-2 text-gray-700">
                Monthly Salary (₹) *
              </label>
              <input
                id="salary"
                type="number"
                value={formData.monthlySalary}
                onChange={(e) => handleInputChange('monthlySalary', e.target.value)}
                placeholder="50000"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0047AB] focus:border-transparent"
                required
              />
            </div>

            {/* Simulated Salary Slip Upload */}
            <div>
              <label className="block text-sm mb-2 text-gray-700">
                Salary Slip Upload *
              </label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-6 text-center hover:border-[#0047AB] transition-colors cursor-pointer ${
                  uploadedFile ? 'border-green-300 bg-green-50/30' : 'border-gray-300'
                }`}
              >
                <Upload className={`w-8 h-8 mx-auto mb-2 ${uploadedFile ? 'text-green-500' : 'text-gray-400'}`} />
                <p className="text-sm text-gray-600">
                  {uploadedFile ? 'Click to change salary slip' : 'Upload your latest salary slip'}
                </p>
                <p className="text-xs text-gray-500 mt-1">(PDF or Image - Required for loan processing)</p>
              </div>
              <input
                type="file"
                accept="application/pdf, image/*"
                onChange={handleFileUpload}
                className="hidden"
                ref={fileInputRef}
              />
              {uploadedFile && (
                <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-green-600" />
                    <div className="flex-1">
                      <p className="text-sm text-gray-700">{uploadedFile.name}</p>
                      {isProcessingPayslip && (
                        <p className="text-xs text-gray-600 mt-1 flex items-center gap-2">
                          <Loader2 className="w-3 h-3 animate-spin" />
                          Processing document and extracting salary...
                        </p>
                      )}
                      {extractedSalary && !isProcessingPayslip && (
                        <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" />
                          Salary extracted: ₹{extractedSalary.toLocaleString('en-IN')}/month
                        </p>
                      )}
                    </div>
                    {!isProcessingPayslip && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveFile();
                        }}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              )}
              {!uploadedFile && (
                <p className="text-xs text-red-500 mt-2">
                  * Salary slip upload is mandatory for credit evaluation
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!isFormValid()}
              className="w-full bg-[#0047AB] hover:bg-[#0056D2] text-white py-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              Submit for Credit Evaluation
            </button>
          </form>
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-900">
            <strong>Demo Note:</strong> This form simulates real-time integration with:
          </p>
          <ul className="text-sm text-blue-800 mt-2 space-y-1 list-disc list-inside">
            <li>Credit Bureau API (CIBIL score fetch)</li>
            <li>CRM Server (KYC verification)</li>
            <li>Offer Mart Server (Pre-approved offers)</li>
            <li>Document Upload System (Salary slip processing)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}