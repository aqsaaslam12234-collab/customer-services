
import React from 'react';
import { TrendingUp, RefreshCw } from 'lucide-react';
import type{ Customer } from '../types/Customer';

interface TopCustomersTableProps {
  customers: Customer[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

const TopCustomersTable: React.FC<TopCustomersTableProps> = ({ customers, loading, error, onRetry }) => {
  return (
    <div className="bg-white rounded-lg shadow-md mb-8 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4 flex justify-between items-center">
        <h2 className="text-xl font-bold text-white flex items-center">
          <TrendingUp className="w-6 h-6 mr-2" />
          Top 5 Customers by Purchases
        </h2>
      </div>
      
      {loading ? (
        <div className="p-12 text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Syncing database...</p>
        </div>
      ): error? (
        <div className="p-8 text-center">
          <div className="text-red-500 text-lg font-bold mb-2">⚠️ Sync Error</div>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={onRetry}
            className="inline-flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry Sync
          </button>
        </div>
      ) : customers.length === 0 ? (
        <div className="p-12 text-center text-gray-500 italic">
          No records found. Data will appear here once customers are added.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Rank</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Company</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Purchases</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {customers.map((customer, index) => (
                <tr key={customer.id} className="hover:bg-blue-50/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold ${
                      index === 0 ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' :
                      index === 1 ? 'bg-gray-100 text-gray-700 border border-gray-200' :
                      index === 2 ? 'bg-orange-100 text-orange-700 border border-orange-200' :
                      'bg-blue-50 text-blue-600'
                    }`}>
                      {index + 1}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    {customer.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {customer.company}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 italic">
                    {customer.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-green-600">
                    ${customer.totalPurchases.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TopCustomersTable;
