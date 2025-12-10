import { ChevronDown, Users } from 'lucide-react';
import { Customer } from '../data/customers';

interface CustomerSelectorProps {
  customers: Customer[];
  selectedCustomerId: number;
  onCustomerChange: (customerId: number) => void;
}

export function CustomerSelector({ customers, selectedCustomerId, onCustomerChange }: CustomerSelectorProps) {
  const selectedCustomer = customers.find(c => c.id === selectedCustomerId);

  return (
    <div className="fixed top-0 left-0 right-0 bg-gradient-to-r from-[#0047AB] to-[#0056D2] text-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5" />
          <span className="opacity-90">Demo Mode - Select Customer Profile:</span>
        </div>
        
        <div className="relative">
          <select
            value={selectedCustomerId}
            onChange={(e) => onCustomerChange(Number(e.target.value))}
            className="appearance-none bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-2 pr-10 cursor-pointer hover:bg-white/20 transition-colors"
          >
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id} className="bg-[#0047AB] text-white">
                {customer.name} - Score: {customer.creditScore} - ₹{(customer.requestedAmount / 100000).toFixed(1)}L
                {customer.note && ' ⚠️'}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
        </div>
        
        {selectedCustomer?.note && (
          <div className="text-sm bg-[#FFC727] text-[#0047AB] px-3 py-1 rounded-full">
            {selectedCustomer.note.split('—')[1]}
          </div>
        )}
      </div>
    </div>
  );
}
