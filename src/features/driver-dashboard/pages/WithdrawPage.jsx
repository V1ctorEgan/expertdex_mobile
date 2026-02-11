import React, { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import BottomNavigation from "../components/BottomNavigation";

const WithdrawPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    accountNumber: "",
    bankName: "",
    amount: "",
  });

  const [errors, setErrors] = useState({});
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const bankOptions = [
    "First Bank",
    "GT Bank",
    "Access Bank",
    "UBA",
    "Zenith Bank",
    "FCMB",
    "Fidelity Bank",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.accountNumber.trim()) {
      newErrors.accountNumber = "Account number is required";
    } else if (formData.accountNumber.length < 10) {
      newErrors.accountNumber = "Please enter a valid account number";
    }
    if (!formData.bankName) {
      newErrors.bankName = "Please select a bank";
    }
    if (!formData.amount) {
      newErrors.amount = "Amount is required";
    } else if (parseFloat(formData.amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    } else if (parseFloat(formData.amount) > 240) {
      newErrors.amount = "Insufficient balance";
    }
    return newErrors;
  };

  const handleVerify = async () => {
    if (!formData.accountNumber.trim() || !formData.bankName) {
      setErrors({
        accountNumber: !formData.accountNumber.trim()
          ? "Account number is required"
          : "",
        bankName: !formData.bankName ? "Please select a bank" : "",
      });
      return;
    }

    setVerifying(true);
    // Simulate API call
    setTimeout(() => {
      setVerifying(false);
      setVerified(true);
    }, 1500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setTimeout(() => {
        navigate("/driver/earnings");
      }, 2000);
    }, 2000);
  };

  return (
    <div className="min-h-screen w-screen bg-white pb-32 px-6 py-6">
      {/* Header */}
      <div className="flex items-center mb-8">
        <Link
          to={"/driver/earnings"}
        
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors mr-4"
        >
          <ArrowLeft size={24} className="text-gray-700" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 flex-1 text-center">
          Withdraw
        </h1>
        <div className="w-10"></div>
      </div>

      {/* Success Message */}
      {submitted && (
        <div className="mb-6 p-6 bg-green-50 border border-green-200 rounded-xl text-center">
          <div className="flex justify-center mb-3">
            <Check size={48} className="text-green-600" />
          </div>
          <h2 className="text-lg font-bold text-green-900 mb-2">
            Withdrawal Successful!
          </h2>
          <p className="text-sm text-green-700">
            Your funds will be transferred within 1-2 business days.
          </p>
        </div>
      )}

      {!submitted && (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Account Number */}
          <div>
            <label className="block text-sm font-bold text-gray-900 mb-2">
              Account Number <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="accountNumber"
              value={formData.accountNumber}
              onChange={handleChange}
              placeholder="Enter your account number"
              className={`w-full px-4 py-3 rounded-lg border ${
                errors.accountNumber
                  ? "border-red-500 bg-red-50"
                  : "border-gray-300 bg-white"
              } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            />
            {errors.accountNumber && (
              <p className="text-red-600 text-sm mt-2">{errors.accountNumber}</p>
            )}
          </div>

          {/* Bank Name with Verify Button */}
          <div>
            <label className="block text-sm font-bold text-gray-900 mb-2">
              Bank Name <span className="text-red-600">*</span>
            </label>
            <div className="flex gap-2">
              <select
                name="bankName"
                value={formData.bankName}
                onChange={handleChange}
                className={`flex-1 px-4 py-3 rounded-lg border ${
                  errors.bankName
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300 bg-white"
                } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
              >
                <option value="">Select your bank</option>
                {bankOptions.map((bank) => (
                  <option key={bank} value={bank}>
                    {bank}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleVerify}
                disabled={!formData.accountNumber || !formData.bankName || verifying || verified}
                className={`px-6 py-3 rounded-lg font-bold transition-colors ${
                  verified
                    ? "bg-green-600 text-white"
                    : "bg-blue-600 hover:bg-blue-700 text-white disabled:bg-gray-400"
                }`}
              >
                {verifying ? "..." : verified ? "✓" : "Verify"}
              </button>
            </div>
            {errors.bankName && (
              <p className="text-red-600 text-sm mt-2">{errors.bankName}</p>
            )}
            {verified && (
              <p className="text-green-600 text-sm mt-2">✓ Account verified</p>
            )}
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-bold text-gray-900 mb-2">
              Amount <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-gray-600 font-bold">
                $
              </span>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="0.00"
                min="0"
                step="0.01"
                className={`w-full pl-8 pr-4 py-3 rounded-lg border ${
                  errors.amount
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300 bg-white"
                } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
              />
            </div>
            {errors.amount && (
              <p className="text-red-600 text-sm mt-2">{errors.amount}</p>
            )}
            <p className="text-xs text-gray-500 mt-2">
              Available balance: <span className="font-bold">$240.00</span>
            </p>
          </div>

                {/* Confirm Button */}
          <button
            type="submit"
            disabled={submitting || !verified}
            className={`w-full py-4 rounded-xl font-bold text-white transition-colors ${
              submitting || !verified
                ? "bg-gray-400"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {submitting ? "Processing..." : "Confirm"}
          </button>

          {/* Summary Card */}
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
            <h3 className="text-sm font-bold text-gray-900 mb-3">
              Withdrawal Summary
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Amount</span>
                <span className="font-bold text-gray-900">
                  ${parseFloat(formData.amount || 0).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Processing Fee</span>
                <span className="font-bold text-gray-900">$0.00</span>
              </div>
              <div className="border-t border-gray-200 pt-2 flex justify-between">
                <span className="font-bold text-gray-900">You'll receive</span>
                <span className="font-bold text-blue-600">
                  ${parseFloat(formData.amount || 0).toFixed(2)}
                </span>
              </div>
            </div>
          </div>

    
        </form>
      )}

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
};

export default WithdrawPage;
