
import React from 'react';
import { Users, TrendingUp } from 'lucide-react';
import type{ Customer } from '../types/Customer';

interface StatisticsCardsProps {
  totalCustomers: number;
  topCustomer: Customer | null;
  loading: boolean;
}

const StatisticsCards: React.FC<StatisticsCardsProps> = ({ totalCustomers, topCustomer, loading }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      {/* Total Customers Card */}
      <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500 transition-transform hover:scale-[1.02]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-medium uppercase tracking-wider">Total Customers</p>
            <p className="text-3xl font-bold text-gray-800 mt-2">
              {loading ? <span className="animate-pulse">...</span> : totalCustomers}
            </p>
          </div>
          <div className="bg-blue-50 p-3 rounded-full">
            <Users className="w-8 h-8 text-blue-500" />
          </div>
        </div>
      </div>

      {/* Top Customer Card */}
      <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500 transition-transform hover:scale-[1.02]">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-gray-600 text-sm font-medium uppercase tracking-wider">Top Customer</p>
            <p className="text-xl font-bold text-gray-800 mt-1">
              {loading ? <span className="animate-pulse">...</span> : topCustomer?.name || 'N/A'}
            </p>
          </div>
          <div className="bg-green-50 p-3 rounded-full">
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </div>
        <p className="text-gray-600 text-sm flex items-center">
          <span className="mr-1">Total Purchases:</span>
          <span className="font-semibold text-green-600">
            ${loading ? '...' : (topCustomer?.totalPurchases.toLocaleString() || '0')}
          </span>
        </p>
      </div>
    </div>
  );
};

export default StatisticsCards;
