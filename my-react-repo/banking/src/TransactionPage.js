import React from "react";

function TransactionPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-teal-100 to-teal-300">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-5xl">
        <h3 className="text-2xl font-bold text-center mb-6 text-teal-800">
          Your Bank Transactions
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-teal-500 text-white">
                <th className="py-2 px-4 border border-gray-300">Sr.no</th>
                <th className="py-2 px-4 border border-gray-300">Date</th>
                <th className="py-2 px-4 border border-gray-300">Amount</th>
                <th className="py-2 px-4 border border-gray-300">Transfer Type</th>
                <th className="py-2 px-4 border border-gray-300">Account No</th>
                <th className="py-2 px-4 border border-gray-300">Transaction ID</th>
              </tr>
            </thead>
            <tbody>
              {/* Example static row */}
              <tr className="bg-gray-50">
                <td className="py-2 px-4 border border-gray-300">1</td>
                <td className="py-2 px-4 border border-gray-300">2025-08-10</td>
                <td className="py-2 px-4 border border-gray-300">₹500</td>
                <td className="py-2 px-4 border border-gray-300">Credit</td>
                <td className="py-2 px-4 border border-gray-300">1234567890</td>
                <td className="py-2 px-4 border border-gray-300">TXN12345</td>
              </tr>
              {/* More rows can be mapped here */}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default TransactionPage;