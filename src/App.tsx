import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { ChatInterface } from './components/ChatInterface';
import { CustomerSelector } from './components/CustomerSelector';
import { AdvertisementPopup } from './components/AdvertisementPopup';
import { CreditEvaluationForm } from './components/CreditEvaluationForm';
import { customers } from './data/customers';
import { Customer } from './data/customers';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'ad' | 'form' | 'chat'>('ad');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [showCustomerSelector, setShowCustomerSelector] = useState(false);

  const handleProceedFromAd = () => {
    setCurrentScreen('form');
  };

  const handleFormComplete = (customer: Customer) => {
    setSelectedCustomer(customer);
    setCurrentScreen('chat');
  };

  const handleBackToForm = () => {
    setCurrentScreen('form');
  };

  const handleBackToAd = () => {
    setCurrentScreen('ad');
    setSelectedCustomer(null);
  };

  const handleCustomerChange = (customerId: number) => {
    const customer = customers.find(c => c.id === customerId);
    if (customer) {
      setSelectedCustomer(customer);
      setCurrentScreen('chat');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Customer Selector Toggle - Demo Feature */}
      <button
        onClick={() => setShowCustomerSelector(!showCustomerSelector)}
        className="fixed top-4 right-4 z-50 bg-white px-4 py-2 rounded-lg shadow-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors border border-gray-200"
      >
        {showCustomerSelector ? 'Hide' : 'Show'} Demo Selector
      </button>

      {/* Customer Selector - Demo Feature */}
      {showCustomerSelector && (
        <CustomerSelector
          customers={customers}
          selectedCustomerId={selectedCustomer?.id || customers[0].id}
          onCustomerChange={handleCustomerChange}
        />
      )}

      {currentScreen === 'ad' && (
        <AdvertisementPopup onProceed={handleProceedFromAd} />
      )}

      {currentScreen === 'form' && (
        <CreditEvaluationForm
          onComplete={handleFormComplete}
          onBack={handleBackToAd}
          existingCustomers={customers}
        />
      )}

      {currentScreen === 'chat' && selectedCustomer && (
        <ChatInterface customer={selectedCustomer} onBack={handleBackToForm} />
      )}
    </div>
  );
}