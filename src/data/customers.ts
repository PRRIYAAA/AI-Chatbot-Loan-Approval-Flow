export interface Customer {
  id: number;
  name: string;
  age: number;
  city: string;
  phone: string;
  pan: string;
  aadhaar: string;
  currentLoan: string;
  creditScore: number;
  preApprovedLimit: number;
  monthlySalary: number;
  employmentStatus: string;
  loanPurpose: string;
  requestedAmount: number;
  preferredTenure: number;
  expectedEMI: number;
  note?: string;
}

export const customers: Customer[] = [
  {
    id: 1,
    name: "Rajesh Kumar",
    age: 32,
    city: "Bangalore",
    phone: "+91-98765-43210",
    pan: "ABCDE1234F",
    aadhaar: "1234-5678-9012",
    currentLoan: "Home Loan (₹25,00,000 outstanding)",
    creditScore: 745,
    preApprovedLimit: 500000,
    monthlySalary: 85000,
    employmentStatus: "Salaried (IT Professional)",
    loanPurpose: "Home Renovation",
    requestedAmount: 450000,
    preferredTenure: 36,
    expectedEMI: 13500
  },
  {
    id: 2,
    name: "Priya Sharma",
    age: 28,
    city: "Mumbai",
    phone: "+91-97654-32109",
    pan: "FGHIJ5678K",
    aadhaar: "2345-6789-0123",
    currentLoan: "Auto Loan (₹8,50,000 outstanding)",
    creditScore: 820,
    preApprovedLimit: 750000,
    monthlySalary: 120000,
    employmentStatus: "Salaried (Finance Manager)",
    loanPurpose: "Wedding Expenses",
    requestedAmount: 600000,
    preferredTenure: 24,
    expectedEMI: 27500
  },
  {
    id: 3,
    name: "Amit Patel",
    age: 35,
    city: "Ahmedabad",
    phone: "+91-96543-21098",
    pan: "KLMNO9012P",
    aadhaar: "3456-7890-1234",
    currentLoan: "None",
    creditScore: 680,
    preApprovedLimit: 300000,
    monthlySalary: 65000,
    employmentStatus: "Salaried (Manufacturing)",
    loanPurpose: "Medical Emergency",
    requestedAmount: 250000,
    preferredTenure: 18,
    expectedEMI: 14800,
    note: "Below 700 credit score—demonstrates rejection pathway"
  },
  {
    id: 4,
    name: "Neha Gupta",
    age: 29,
    city: "Delhi",
    phone: "+91-95432-10987",
    pan: "QRSTU3456V",
    aadhaar: "4567-8901-2345",
    currentLoan: "Personal Loan (₹2,50,000 outstanding)",
    creditScore: 755,
    preApprovedLimit: 400000,
    monthlySalary: 78000,
    employmentStatus: "Salaried (HR Professional)",
    loanPurpose: "Education",
    requestedAmount: 750000,
    preferredTenure: 48,
    expectedEMI: 18200,
    note: "Loan amount > 2× pre-approved limit—demonstrates salary slip upload pathway"
  },
  {
    id: 5,
    name: "Vikram Singh",
    age: 40,
    city: "Pune",
    phone: "+91-94321-09876",
    pan: "WXYZZ7890A",
    aadhaar: "5678-9012-3456",
    currentLoan: "Home Loan (₹35,00,000 outstanding)",
    creditScore: 790,
    preApprovedLimit: 600000,
    monthlySalary: 150000,
    employmentStatus: "Salaried (Senior Manager)",
    loanPurpose: "Business Investment",
    requestedAmount: 550000,
    preferredTenure: 42,
    expectedEMI: 14200
  },
  {
    id: 6,
    name: "Anjali Desai",
    age: 26,
    city: "Hyderabad",
    phone: "+91-93210-98765",
    pan: "BCDEF1234G",
    aadhaar: "6789-0123-4567",
    currentLoan: "None",
    creditScore: 710,
    preApprovedLimit: 250000,
    monthlySalary: 55000,
    employmentStatus: "Salaried (Software Developer)",
    loanPurpose: "Vehicle Purchase",
    requestedAmount: 350000,
    preferredTenure: 36,
    expectedEMI: 10500,
    note: "Loan amount between limit and 2× limit—demonstrates conditional approval with salary verification"
  },
  {
    id: 7,
    name: "Rohan Verma",
    age: 38,
    city: "Kolkata",
    phone: "+91-92109-87654",
    pan: "GHIJK5678H",
    aadhaar: "7890-1234-5678",
    currentLoan: "Personal Loan (₹5,00,000 outstanding)",
    creditScore: 735,
    preApprovedLimit: 450000,
    monthlySalary: 95000,
    employmentStatus: "Salaried (Operations Head)",
    loanPurpose: "Home Renovation",
    requestedAmount: 400000,
    preferredTenure: 30,
    expectedEMI: 14100
  },
  {
    id: 8,
    name: "Divya Nair",
    age: 31,
    city: "Kochi",
    phone: "+91-91098-76543",
    pan: "IJKLM9012I",
    aadhaar: "8901-2345-6789",
    currentLoan: "Auto Loan (₹12,00,000 outstanding)",
    creditScore: 765,
    preApprovedLimit: 550000,
    monthlySalary: 110000,
    employmentStatus: "Salaried (Consultant)",
    loanPurpose: "Travel & Leisure",
    requestedAmount: 300000,
    preferredTenure: 24,
    expectedEMI: 13800
  },
  {
    id: 9,
    name: "Arjun Reddy",
    age: 33,
    city: "Chennai",
    phone: "+91-90987-65432",
    pan: "NOPQR3456J",
    aadhaar: "9012-3456-7890",
    currentLoan: "None",
    creditScore: 695,
    preApprovedLimit: 200000,
    monthlySalary: 48000,
    employmentStatus: "Salaried (Retail Manager)",
    loanPurpose: "Debt Consolidation",
    requestedAmount: 180000,
    preferredTenure: 20,
    expectedEMI: 9500,
    note: "Below 700 credit score—demonstrates rejection pathway"
  },
  {
    id: 10,
    name: "Meera Iyer",
    age: 27,
    city: "Bangalore",
    phone: "+91-89876-54321",
    pan: "STUVW7890K",
    aadhaar: "0123-4567-8901",
    currentLoan: "Personal Loan (₹1,50,000 outstanding)",
    creditScore: 780,
    preApprovedLimit: 350000,
    monthlySalary: 72000,
    employmentStatus: "Salaried (Marketing Executive)",
    loanPurpose: "Home Renovation",
    requestedAmount: 300000,
    preferredTenure: 36,
    expectedEMI: 9200
  }
];
