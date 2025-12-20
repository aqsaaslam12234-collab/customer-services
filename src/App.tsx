
import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Banner from './components/Banner';
import StatisticsCards from './components/StatisticsCards';
import TopCustomersTable from './components/TopCustomersTable';
import CustomerForm from './components/CustomerForm';
import AllCustomersTable from './components/AllCustomersTable';
import Footer from './components/Footer';
import type{ Customer } from './types/Customer';
import type { CustomerFormData } from './types/CustomerFormData';

const INITIAL_CUSTOMERS: Customer[] = [
  { id: '1', name: 'Alexander Wright', email: 'alex@quantum.io', phone: '+1 415-555-0123', company: 'Quantum Tech', totalPurchases: 15450 },
  { id: '2', name: 'Elena Rodriguez', email: 'elena@vanguard.com', phone: '+1 212-555-9876', company: 'Vanguard Group', totalPurchases: 28900 },
  { id: '3', name: 'Marcus Chen', email: 'm.chen@nebula.net', phone: '+1 650-555-1212', company: 'Nebula Solutions', totalPurchases: 12200 },
  { id: '4', name: 'Sarah Jenkins', email: 'sarah.j@stellar.com', phone: '+1 312-555-3456', company: 'Stellar Agency', totalPurchases: 8750 },
  { id: '5', name: 'David Kim', email: 'david@helix.org', phone: '+1 206-555-7890', company: 'Helix Bio', totalPurchases: 21300 },
  { id: '6', name: 'Sophia Loren', email: 'sophia@artisan.co', phone: '+1 305-555-5678', company: 'Artisan Collective', totalPurchases: 4500 },
];

const EMPTY_FORM: CustomerFormData = {
  name: '',
  email: '',
  phone: '',
  company: '',
  totalPurchases: '',
};

const App: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<CustomerFormData>(EMPTY_FORM);

  // Simulate initial data fetch
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Derived statistics
  const totalCustomers = customers.length;
  
  const sortedByPurchases = useMemo(() => {
    return [...customers].sort((a, b) => b.totalPurchases - a.totalPurchases);
  }, [customers]);

  const topCustomer = sortedByPurchases.length > 0 ? sortedByPurchases[0] : null;
  const top5Customers = sortedByPurchases.slice(0, 5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Basic validation
    if (!formData.name || !formData.email || !formData.phone || !formData.company || !formData.totalPurchases) {
      setFormError('Please fill in all required fields.');
      return;
    }

    const numericPurchases = parseFloat(formData.totalPurchases);
    if (isNaN(numericPurchases)) {
      setFormError('Total Purchases must be a valid number.');
      return;
    }

    if (editingId) {
      // Update existing
      setCustomers(prev => prev.map(c => 
        c.id === editingId ? { ...c, ...formData, totalPurchases: numericPurchases } : c
      ));
      setEditingId(null);
    } else {
      // Create new
      const newCustomer: Customer = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
        totalPurchases: numericPurchases,
      };
      setCustomers(prev => [...prev, newCustomer]);
    }

    setFormData(EMPTY_FORM);
  };

  const handleEdit = (customer: Customer) => {
    setEditingId(customer.id);
    setFormData({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      company: customer.company,
      totalPurchases: customer.totalPurchases.toString(),
    });
    // Scroll to form
    window.scrollTo({ top: document.getElementById('customers')?.offsetTop || 0, behavior: 'smooth' });
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to remove this client from the registry?')) {
      setCustomers(prev => prev.filter(c => c.id !== id));
      if (editingId === id) {
        setEditingId(null);
        setFormData(EMPTY_FORM);
      }
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setFormError(null);
  };

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setTimeout(() => setLoading(false), 800);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="grow">
        <Banner />
        
        <div className="container mx-auto px-4 py-8 -mt-10">
          <StatisticsCards 
            totalCustomers={totalCustomers} 
            topCustomer={topCustomer} 
            loading={loading} 
          />

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2 space-y-8">
              <TopCustomersTable 
                customers={top5Customers} 
                loading={loading} 
                error={error} 
                onRetry={handleRetry} 
              />
              
              <AllCustomersTable 
                customers={customers} 
                onEdit={handleEdit} 
                onDelete={handleDelete} 
                loading={loading} 
              />
            </div>
            
            <div className="xl:col-span-1">
              <div className="sticky top-24">
                <CustomerForm 
                  formData={formData}
                  setFormData={setFormData}
                  onSubmit={handleSubmit}
                  onCancel={handleCancel}
                  editingId={editingId}
                  error={formError}
                />
                
                <div className="bg-blue-50 border border-blue-100 rounded-lg p-6">
                  <h4 className="text-blue-800 font-bold mb-2">Management Tip</h4>
                  <p className="text-blue-700 text-sm leading-relaxed">
                    Regularly updating purchase volumes helps accurately identify your high-value accounts. Consider reaching out to your top 5 customers for exclusive loyalty rewards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
