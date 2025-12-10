import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { Customer } from '../data/customers';
import { ChatMessage, MessageType } from './ChatMessage';
import { ProgressIndicator } from './ProgressIndicator';
import { SanctionLetter } from './SanctionLetter';

interface ChatInterfaceProps {
  customer: Customer;
  onBack: () => void;
}

type Stage = 'greeting' | 'purpose' | 'sales' | 'verification' | 'underwriting' | 'sanction' | 'rejected';

export function ChatInterface({ customer, onBack }: ChatInterfaceProps) {
  const [stage, setStage] = useState<Stage>('greeting');
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [loanAmount, setLoanAmount] = useState(customer.requestedAmount);
  const [tenure, setTenure] = useState(customer.preferredTenure);
  const [showSanctionLetter, setShowSanctionLetter] = useState(false);
  const [salarySlipUploaded, setSalarySlipUploaded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Initial greeting
    addMessage({
      text: `Hello ${customer.name}! 👋 I'm your Loan Assist AI Assistant, here to help you get a personal loan approved in minutes.`,
      sender: 'bot',
      agentType: 'master'
    });

    setTimeout(() => {
      addMessage({
        text: `I can see you're pre-approved for ₹${(customer.preApprovedLimit / 100000).toFixed(2)} Lakhs. Let's get started!`,
        sender: 'bot',
        agentType: 'master'
      });
      
      setTimeout(() => {
        addMessage({
          text: 'What would you like to use this loan for?',
          sender: 'bot',
          agentType: 'master',
          quickReplies: [
            'Home Renovation',
            'Wedding Expenses',
            'Medical Emergency',
            'Education',
            'Business Investment',
            'Vehicle Purchase',
            'Travel & Leisure',
            'Debt Consolidation'
          ]
        });
        setStage('purpose');
      }, 1500);
    }, 1000);
  }, []);

  const addMessage = (message: Omit<MessageType, 'id' | 'timestamp'>) => {
    setMessages(prev => [...prev, {
      ...message,
      id: Date.now().toString() + Math.random(),
      timestamp: new Date()
    }]);
  };

  const typeMessage = async (message: Omit<MessageType, 'id' | 'timestamp'>, delay = 1000) => {
    setIsTyping(true);
    await new Promise(resolve => setTimeout(resolve, delay));
    setIsTyping(false);
    addMessage(message);
  };

  const handlePurposeSelect = async (purpose: string) => {
    addMessage({ text: purpose, sender: 'user' });
    
    await typeMessage({
      text: `Great choice! Now, how much loan amount do you need?`,
      sender: 'bot',
      agentType: 'master',
      quickReplies: ['₹50,000', '₹1,00,000', '₹2,50,000', '₹5,00,000', 'Other Amount']
    });
  };

  const handleAmountSelect = async (amount: string) => {
    addMessage({ text: amount, sender: 'user' });
    
    await typeMessage({
      text: `Perfect! Let me connect you with our Sales Agent to finalize your loan details...`,
      sender: 'bot',
      agentType: 'master'
    }, 800);

    setStage('sales');
    
    await typeMessage({
      text: `Hello! I'm your Sales Agent 🤝`,
      sender: 'bot',
      agentType: 'sales'
    }, 1200);

    await typeMessage({
      text: `Based on your profile, here are your personalized loan options:`,
      sender: 'bot',
      agentType: 'sales',
      showLoanDetails: true
    }, 800);
  };

  const handleLoanConfirm = async () => {
    addMessage({ text: 'Confirm loan details', sender: 'user' });
    
    await typeMessage({
      text: `Excellent! Let me transfer you to our Verification Agent to confirm your details...`,
      sender: 'bot',
      agentType: 'sales'
    }, 800);

    setStage('verification');
    
    await typeMessage({
      text: `Hi ${customer.name}! I'm your Verification Agent 🪪`,
      sender: 'bot',
      agentType: 'verification'
    }, 1200);

    await typeMessage({
      text: `I've fetched your details from our system. Please verify the information below:`,
      sender: 'bot',
      agentType: 'verification',
      showKYCDetails: true
    }, 800);
  };

  const handleKYCConfirm = async () => {
    addMessage({ text: 'All details are correct', sender: 'user' });
    
    await typeMessage({
      text: `Perfect! Your details are verified. Now connecting you to our Underwriting Agent...`,
      sender: 'bot',
      agentType: 'verification'
    }, 800);

    setStage('underwriting');
    
    await typeMessage({
      text: `Hello! I'm your Underwriting Agent 📊`,
      sender: 'bot',
      agentType: 'underwriting'
    }, 1200);

    await typeMessage({
      text: `Let me evaluate your credit profile and loan eligibility...`,
      sender: 'bot',
      agentType: 'underwriting'
    }, 1000);

    await typeMessage({
      text: `Credit Score Analysis Complete!`,
      sender: 'bot',
      agentType: 'underwriting',
      showCreditScore: true
    }, 1500);

    // Apply conditional logic
    const emiToSalaryRatio = (loanAmount * 0.03) / customer.monthlySalary;
    
    if (customer.creditScore < 700) {
      // Rejection pathway
      await typeMessage({
        text: `Unfortunately, your credit score is below our minimum requirement of 700. We cannot proceed with this loan application at this time.`,
        sender: 'bot',
        agentType: 'underwriting',
        showRejection: true
      }, 1000);
      setStage('rejected');
    } else if (loanAmount <= customer.preApprovedLimit) {
      // Auto-approve
      await typeMessage({
        text: `Excellent news! Your requested amount is within your pre-approved limit. You're automatically approved!`,
        sender: 'bot',
        agentType: 'underwriting'
      }, 1000);
      
      await typeMessage({
        text: `Transferring to Sanction Agent to generate your approval letter...`,
        sender: 'bot',
        agentType: 'underwriting'
      }, 800);
      
      handleGenerateSanction();
    } else if (loanAmount <= customer.preApprovedLimit * 2) {
      // Request salary slip
      await typeMessage({
        text: `Your requested amount exceeds your pre-approved limit. To process this, I'll need to verify your salary details.`,
        sender: 'bot',
        agentType: 'underwriting',
        showSalaryUpload: true
      }, 1000);
    } else {
      // Rejection - amount too high
      await typeMessage({
        text: `Your requested amount of ₹${(loanAmount / 100000).toFixed(2)}L exceeds twice your pre-approved limit of ₹${(customer.preApprovedLimit / 100000).toFixed(2)}L. Please request a lower amount.`,
        sender: 'bot',
        agentType: 'underwriting',
        showRejection: true
      }, 1000);
      setStage('rejected');
    }
  };

  const handleSalaryUpload = async () => {
    setSalarySlipUploaded(true);
    addMessage({ text: 'Salary slip uploaded', sender: 'user' });
    
    await typeMessage({
      text: `Thank you! Analyzing your salary slip...`,
      sender: 'bot',
      agentType: 'underwriting'
    }, 1000);

    const emi = loanAmount * 0.03; // Approximate EMI
    const emiToSalaryRatio = emi / customer.monthlySalary;
    
    if (emiToSalaryRatio <= 0.5) {
      await typeMessage({
        text: `Great! Your EMI (₹${Math.round(emi).toLocaleString('en-IN')}) is ${Math.round(emiToSalaryRatio * 100)}% of your salary, which is within our 50% limit. You're approved!`,
        sender: 'bot',
        agentType: 'underwriting'
      }, 1200);
      
      await typeMessage({
        text: `Transferring to Sanction Agent to generate your approval letter...`,
        sender: 'bot',
        agentType: 'underwriting'
      }, 800);
      
      handleGenerateSanction();
    } else {
      await typeMessage({
        text: `Unfortunately, your EMI would be ${Math.round(emiToSalaryRatio * 100)}% of your salary, which exceeds our 50% limit. Please request a lower amount or longer tenure.`,
        sender: 'bot',
        agentType: 'underwriting',
        showRejection: true
      }, 1200);
      setStage('rejected');
    }
  };

  const handleGenerateSanction = async () => {
    setStage('sanction');
    
    await typeMessage({
      text: `Congratulations! I'm your Sanction Agent 📄`,
      sender: 'bot',
      agentType: 'sanction'
    }, 1200);

    await typeMessage({
      text: `Generating your loan sanction letter...`,
      sender: 'bot',
      agentType: 'sanction'
    }, 1000);

    setTimeout(() => {
      setShowSanctionLetter(true);
    }, 1500);
  };

  const calculateEMI = () => {
    const principal = loanAmount;
    const rate = 0.12 / 12; // 12% annual rate
    const n = tenure;
    const emi = principal * rate * Math.pow(1 + rate, n) / (Math.pow(1 + rate, n) - 1);
    return Math.round(emi);
  };

  const handleTryDifferentTerms = async () => {
    // Reset to sales stage with adjusted loan details
    setStage('sales');
    
    addMessage({ text: 'I want to try different loan terms', sender: 'user' });
    
    await typeMessage({
      text: `No problem! Let me help you find a loan option that works for you. Please adjust the loan amount and tenure below:`,
      sender: 'bot',
      agentType: 'sales',
      showLoanDetails: true
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      {/* Header */}
      <div className="fixed top-16 left-0 right-0 bg-white border-b border-gray-200 shadow-sm z-40">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-[#0047AB] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-gray-600">AI Assistant Active</span>
            </div>
          </div>
          
          <ProgressIndicator currentStage={stage} />
        </div>
      </div>

      {/* Chat Container */}
      <div 
        ref={chatContainerRef}
        className="max-w-4xl mx-auto px-4 pt-36 pb-24 space-y-4"
      >
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            message={message}
            customer={customer}
            loanAmount={loanAmount}
            tenure={tenure}
            onLoanAmountChange={setLoanAmount}
            onTenureChange={setTenure}
            onPurposeSelect={handlePurposeSelect}
            onAmountSelect={handleAmountSelect}
            onLoanConfirm={handleLoanConfirm}
            onKYCConfirm={handleKYCConfirm}
            onSalaryUpload={handleSalaryUpload}
            calculateEMI={calculateEMI}
            onTryDifferentTerms={handleTryDifferentTerms}
          />
        ))}
        
        {isTyping && (
          <div className="flex gap-2 items-end">
            <div className="bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-100">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Sanction Letter Modal */}
      {showSanctionLetter && (
        <SanctionLetter
          customer={customer}
          loanAmount={loanAmount}
          tenure={tenure}
          emi={calculateEMI()}
          onClose={() => setShowSanctionLetter(false)}
        />
      )}
    </div>
  );
}