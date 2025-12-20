
import React from 'react';
import { Plus, Edit2, XCircle } from 'lucide-react';
import type { CustomerFormData } from '../types/CustomerFormData';

interface CustomerFormProps {
  formData: CustomerFormData;
  setFormData: React.Dispatch<React.SetStateAction<CustomerFormData>>;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  editingId: string | null;
  error: string | null;
}

const CustomerForm: React.FC<CustomerFormProps> = ({ 
  formData, 
  setFormData, 
  onSubmit, 
  onCancel, 
  editingId, 
  error 
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div id="customers" className="bg-white rounded-lg shadow-md p-6 mb-8 border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center">
          {editingId ? (
            <>
              <Edit2 className="w-6 h-6 mr-3 text-orange-500" />
              Modify Profile
            </>
          ) : (
            <>
              <Plus className="w-6 h-6 mr-3 text-blue-500" />
              Add New Customer
            </>
          )}
        </h2>
        {editingId && (
          <button 
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <XCircle className="w-6 h-6" />
          </button>
        )}
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded shadow-sm">
          <p className="font-semibold">Validation Error</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="block text-sm font-semibold text-gray-700">Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
              placeholder="e.g. Jane Smith"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-semibold text-gray-700">Email Address *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
              placeholder="jane@example.com"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-semibold text-gray-700">Phone Number *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
              placeholder="+1 (555) 000-0000"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-semibold text-gray-700">Company Name *</label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
              placeholder="Acme Corp"
              required
            />
          </div>

          <div className="md:col-span-2 space-y-1">
            <label className="block text-sm font-semibold text-gray-700">Lifetime Purchase Value ($) *</label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-400">$</span>
              <input
                type="number"
                name="totalPurchases"
                value={formData.totalPurchases}
                onChange={handleChange}
                className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                placeholder="0.00"
                step="0.01"
                required
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 pt-4">
          <button
            type="submit"
            className={`flex-1 py-3 px-6 rounded-lg text-white font-bold transition-all transform hover:scale-[1.01] active:scale-95 shadow-lg ${
              editingId ? 'bg-orange-600 hover:bg-orange-700' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {editingId ? 'Update Customer Profile' : 'Add to Registry'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={onCancel}
              className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition duration-200 font-semibold shadow-sm"
            >
              Discard Changes
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default CustomerForm;
