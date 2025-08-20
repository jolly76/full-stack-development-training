import React from "react";

function BankDetailPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-100 to-indigo-300">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-lg text-center">
        <h3 className="text-2xl font-bold text-indigo-800 mb-6">
          Your Account Detail
        </h3>

        <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
          <tbody>
            <tr className="bg-gray-100">
              <td className="py-2 px-4 font-semibold border border-gray-300">Name</td>
              <td className="py-2 px-4 border border-gray-300">Shyam Dev</td>
            </tr>
            <tr>
              <td className="py-2 px-4 font-semibold border border-gray-300">Number</td>
              <td className="py-2 px-4 border border-gray-300">982841XXX</td>
            </tr>
            <tr className="bg-gray-100">
              <td className="py-2 px-4 font-semibold border border-gray-300">Branch</td>
              <td className="py-2 px-4 border border-gray-300">HDFC Panipat</td>
            </tr>
            <tr>
              <td className="py-2 px-4 font-semibold border border-gray-300">Balance</td>
              <td className="py-2 px-4 border border-gray-300">₹100</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BankDetailPage;