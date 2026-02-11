import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search, Phone, ArrowRight } from "lucide-react";

const CompanyPayDriverPage = () => {
  const navigate = useNavigate();
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [paymentDetails, setPaymentDetails] = useState({
    amount: "",
    paymentMethod: "bank_transfer", // bank_transfer, mobile_money, cheque
    reference: "",
    notes: "",
  });
  const [searchQuery, setSearchQuery] = useState("");

  const drivers = [
    {
      id: 1,
      name: "John Doe",
      phone: "08012345678",
      accountNumber: "1234567890",
      bankName: "First Bank Nigeria",
      totalEarnings: 450000.50,
      pendingPayout: 35000.00,
      profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    },
    {
      id: 2,
      name: "Jane Smith",
      phone: "08087654321",
      accountNumber: "0987654321",
      bankName: "GTBank",
      totalEarnings: 320000.75,
      pendingPayout: 25000.00,
      profileImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    },
    {
      id: 4,
      name: "Sarah Williams",
      phone: "08056789012",
      accountNumber: "5555666677",
      bankName: "Zenith Bank",
      totalEarnings: 580000.25,
      pendingPayout: 45000.00,
      profileImage: "https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400",
    },
    {
      id: 6,
      name: "Emma Wilson",
      phone: "08023456789",
      accountNumber: "8888999900",
      bankName: "Access Bank",
      totalEarnings: 720000.00,
      pendingPayout: 60000.00,
      profileImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
    },
  ];

  const paymentMethods = [
    { id: "bank_transfer", label: "Bank Transfer", icon: "🏦" },
    { id: "mobile_money", label: "Mobile Money", icon: "📱" },
    { id: "cheque", label: "Cheque", icon: "📄" },
  ];

  const filteredDrivers = drivers.filter(
    (driver) =>
      driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.phone.includes(searchQuery) ||
      driver.accountNumber.includes(searchQuery)
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPaymentDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePayment = () => {
    if (!selectedDriver || !paymentDetails.amount) {
      alert("Please select a driver and enter an amount");
      return;
    }

    // TODO: Backend Integration
    // POST /api/company/payments/driver
    // {
    //   driverId: selectedDriver.id,
    //   amount: paymentDetails.amount,
    //   paymentMethod: paymentDetails.paymentMethod,
    //   reference: paymentDetails.reference,
    //   notes: paymentDetails.notes
    // }
    console.log("Payment Details:", {
      driver: selectedDriver,
      payment: paymentDetails,
    });

    alert(
      `Payment of ₦${paymentDetails.amount} sent to ${selectedDriver.name} via ${paymentDetails.paymentMethod}`
    );
    setSelectedDriver(null);
    setPaymentDetails({
      amount: "",
      paymentMethod: "bank_transfer",
      reference: "",
      notes: "",
    });
  };

  return (
    <div className="min-h-screen w-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-6 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate("/company/wallet")}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-700" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Pay Driver</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {!selectedDriver ? (
          <>
            {/* Search */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
              <div className="relative">
                <Search size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search driver by name, phone, or account..."
                  className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Drivers List */}
            <div className="space-y-3">
              {filteredDrivers.map((driver) => (
                <button
                  key={driver.id}
                  onClick={() => setSelectedDriver(driver)}
                  className="w-full text-left bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md hover:border-blue-400 transition-all"
                >
                  <div className="flex gap-4">
                    {/* Profile Image */}
                    <img
                      src={driver.profileImage}
                      alt={driver.name}
                      className="w-14 h-14 rounded-full object-cover border border-gray-200"
                    />

                    {/* Driver Info */}
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 mb-1">{driver.name}</h3>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mb-2">
                        <Phone size={12} />
                        {driver.phone}
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="text-xs">
                          <p className="text-gray-500">Total Earnings</p>
                          <p className="font-bold text-gray-900">
                            ₦{driver.totalEarnings.toLocaleString()}
                          </p>
                        </div>
                        <div className="text-xs">
                          <p className="text-gray-500">Pending</p>
                          <p className="font-bold text-blue-600">
                            ₦{driver.pendingPayout.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>

                    <ArrowRight size={20} className="text-gray-400" />
                  </div>
                </button>
              ))}
            </div>

            {filteredDrivers.length === 0 && (
              <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                <p className="text-gray-600">No drivers found</p>
              </div>
            )}
          </>
        ) : (
          <>
            {/* Selected Driver Info */}
            <div className="bg-blue-50 rounded-lg border border-blue-200 p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <img
                    src={selectedDriver.profileImage}
                    alt={selectedDriver.name}
                    className="w-12 h-12 rounded-full object-cover border border-blue-300"
                  />
                  <div>
                    <h3 className="font-bold text-gray-900">{selectedDriver.name}</h3>
                    <p className="text-xs text-gray-600">{selectedDriver.phone}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedDriver(null)}
                  className="text-sm font-bold text-blue-600 hover:text-blue-700"
                >
                  Change
                </button>
              </div>

              {/* Driver Account Details */}
              <div className="bg-white rounded-lg p-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Account Number</span>
                  <span className="font-bold text-gray-900">
                    {selectedDriver.accountNumber}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Bank</span>
                  <span className="font-bold text-gray-900">
                    {selectedDriver.bankName}
                  </span>
                </div>
                <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
                  <span className="text-gray-600">Pending Payout</span>
                  <span className="font-bold text-blue-600">
                    ₦{selectedDriver.pendingPayout.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Form */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
              <h3 className="font-bold text-gray-900 mb-4">Payment Details</h3>

              {/* Amount */}
              <div className="mb-4">
                <label className="text-xs font-bold text-gray-700 mb-2 block">
                  Amount (₦) *
                </label>
                <input
                  type="number"
                  name="amount"
                  value={paymentDetails.amount}
                  onChange={handleInputChange}
                  placeholder="Enter payment amount"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Recommended: ₦{selectedDriver.pendingPayout.toLocaleString()}
                </p>
              </div>

              {/* Payment Method */}
              <div className="mb-4">
                <label className="text-xs font-bold text-gray-700 mb-2 block">
                  Payment Method
                </label>
                <div className="space-y-2">
                  {paymentMethods.map((method) => (
                    <label
                      key={method.id}
                      className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={paymentDetails.paymentMethod === method.id}
                        onChange={handleInputChange}
                        className="w-4 h-4"
                      />
                      <span className="text-lg">{method.icon}</span>
                      <span className="font-bold text-gray-900">{method.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Reference */}
              <div className="mb-4">
                <label className="text-xs font-bold text-gray-700 mb-2 block">
                  Reference/Cheque Number (Optional)
                </label>
                <input
                  type="text"
                  name="reference"
                  value={paymentDetails.reference}
                  onChange={handleInputChange}
                  placeholder="E.g., CHK-123456, REF-789"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Notes */}
              <div className="mb-4">
                <label className="text-xs font-bold text-gray-700 mb-2 block">
                  Notes (Optional)
                </label>
                <textarea
                  name="notes"
                  value={paymentDetails.notes}
                  onChange={handleInputChange}
                  placeholder="Add any notes about this payment..."
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 resize-none"
                  rows="3"
                />
              </div>
            </div>

            {/* Summary */}
            {paymentDetails.amount && (
              <div className="bg-green-50 rounded-lg border border-green-200 p-6 mb-6">
                <h3 className="font-bold text-gray-900 mb-3">Payment Summary</h3>
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Driver</span>
                    <span className="font-bold text-gray-900">{selectedDriver.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Amount</span>
                    <span className="font-bold text-gray-900">
                      ₦{parseFloat(paymentDetails.amount || 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Method</span>
                    <span className="font-bold text-gray-900">
                      {paymentMethods.find((m) => m.id === paymentDetails.paymentMethod)?.label}
                    </span>
                  </div>
                </div>

                <div className="border-t border-green-200 pt-3">
                  <div className="flex justify-between">
                    <span className="font-bold text-gray-900">Total to Pay</span>
                    <span className="text-lg font-bold text-green-700">
                      ₦{parseFloat(paymentDetails.amount || 0).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={() => setSelectedDriver(null)}
                className="flex-1 border border-gray-300 text-gray-900 font-bold py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handlePayment}
                disabled={!paymentDetails.amount}
                className={`flex-1 font-bold py-3 px-4 rounded-lg transition-colors ${
                  paymentDetails.amount
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                Send Payment
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CompanyPayDriverPage;
