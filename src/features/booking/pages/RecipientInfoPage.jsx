import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {updateRecipientInfo as updateFormData } from '../store/bookingSlice';
import Button from '../../../shared/components/ui/Button';
import Input from '../../../shared/components/ui/Input';

const RecipientInfoPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentBooking } = useSelector((state) => state.booking);

  const [formData, setFormData] = useState({
    recipientName: currentBooking?.recipientName || '',
    recipientPhone: currentBooking?.recipientPhone || '',
    recipientEmail: '',
    recipientAddress: '',
    specialInstructions: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.recipientName.trim()) {
      newErrors.recipientName = 'Recipient name is required';
    }

    if (!formData.recipientPhone.trim()) {
      newErrors.recipientPhone = 'Phone number is required';
    } else if (!/^\+?[\d\s-()]+$/.test(formData.recipientPhone)) {
      newErrors.recipientPhone = 'Please enter a valid phone number';
    }

    if (formData.recipientEmail && !/\S+@\S+\.\S+/.test(formData.recipientEmail)) {
      newErrors.recipientEmail = 'Please enter a valid email';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      // Update booking with recipient info
      dispatch(updateFormData(formData));
      
      // Navigate back to package details or continue flow
      navigate(-1);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center">
          <button onClick={handleBack} className="mr-4">
            <span className="text-2xl">←</span>
          </button>
          <h1 className="text-lg font-semibold text-gray-900">Recipient Information</h1>
        </div>
      </div>

      {/* Form */}
      <div className="px-6 py-6">
        <p className="text-sm text-gray-600 mb-6">
          Please provide the recipient's details for this delivery
        </p>

        <div className="space-y-4">
          <Input
            label="Recipient Name"
            name="recipientName"
            value={formData.recipientName}
            onChange={handleChange}
            placeholder="Enter full name"
            error={errors.recipientName}
            required
          />

          <Input
            label="Phone Number"
            name="recipientPhone"
            type="tel"
            value={formData.recipientPhone}
            onChange={handleChange}
            placeholder="+234 803 456 7890"
            error={errors.recipientPhone}
            required
          />

          <Input
            label="Email Address (Optional)"
            name="recipientEmail"
            type="email"
            value={formData.recipientEmail}
            onChange={handleChange}
            placeholder="email@example.com"
            error={errors.recipientEmail}
          />

          <Input
            label="Delivery Address"
            name="recipientAddress"
            value={formData.recipientAddress}
            onChange={handleChange}
            placeholder="Enter delivery address"
            error={errors.recipientAddress}
          />

          <Input
            label="Special Instructions (Optional)"
            name="specialInstructions"
            isTextArea
            value={formData.specialInstructions}
            onChange={handleChange}
            placeholder="Any special delivery instructions..."
          />
        </div>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
          <div className="flex items-start gap-3">
            <span className="text-blue-600 text-lg">ℹ️</span>
            <div>
              <p className="text-sm font-semibold text-blue-900 mb-1">
                Important Notice
              </p>
              <p className="text-xs text-blue-700 leading-relaxed">
                The recipient will receive SMS notifications about the delivery status. 
                Make sure the phone number is correct.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Button - Fixed at bottom */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6 max-w-md mx-auto">
        <Button onClick={handleSubmit}>
          Save Recipient Info
        </Button>
      </div>
    </div>
  );
};

export default RecipientInfoPage;