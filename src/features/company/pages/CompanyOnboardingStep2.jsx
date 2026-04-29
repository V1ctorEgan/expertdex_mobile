import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeft, CloudUploadIcon } from "lucide-react";
import {
  updateCompanyFormData,
  setFieldError,
  clearFieldError,
  clearAllErrors,
} from "../store/companySlice";
import { register } from "../../auth/store/authSlice";
import { completeOnboardingProcess } from "../../onboarding/store/onboardingSlice";
import Input from "../../../shared/components/ui/Input";
import Button from "../../../shared/components/ui/Button";

const CompanyOnboardingStep2 = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { formData, errors } = useSelector((state) => state.company);

  const [localData, setLocalData] = useState({
    taxId: formData.taxId || "",
    taxIdApplicable: formData.taxIdApplicable ?? true,
    nin: formData.nin || "",
    cacDocument: formData.cacDocument || null,
    cacDocumentDetails: formData.cacDocumentDetails || "",
  });

  const [cacPreview, setCacPreview] = useState(formData.cacDocument || null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;
    setLocalData({ ...localData, [name]: fieldValue });
    if (errors[name]) dispatch(clearFieldError(name));
  };

  const handleDocumentUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      dispatch(
        setFieldError({
          field: "cacDocument",
          error: "Please upload an image file",
        })
      );
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCacPreview(reader.result);
        setLocalData({ ...localData, cacDocument: reader.result });
        dispatch(clearFieldError("cacDocument"));
      };
      reader.readAsDataURL(file);
      URL.revokeObjectURL(objectUrl);
    };
    img.onerror = () => {
      dispatch(
        setFieldError({ field: "cacDocument", error: "Invalid image file" })
      );
      URL.revokeObjectURL(objectUrl);
    };
    img.src = objectUrl;
  };

  const validateForm = () => {
    dispatch(clearAllErrors());
    let isValid = true;

    if (localData.taxIdApplicable && !localData.taxId?.trim()) {
      dispatch(
        setFieldError({ field: "taxId", error: "Tax ID/Registration number is required" })
      );
      isValid = false;
    }

    if (!localData.nin?.trim()) {
      dispatch(setFieldError({ field: "nin", error: "NIN is required" }));
      isValid = false;
    }

    if (!localData.cacDocument) {
      dispatch(
        setFieldError({
          field: "cacDocument",
          error: "CAC Registration Certificate is required",
        })
      );
      isValid = false;
    }

    if (!localData.cacDocumentDetails?.trim()) {
      dispatch(
        setFieldError({
          field: "cacDocumentDetails",
          error: "Document details are required",
        })
      );
      isValid = false;
    }

    return isValid;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    dispatch(updateCompanyFormData(localData));

    try {
      // Register company user
      const registrationData = {
        name: localData.contactName,
        email: localData.contactEmail,
        pwd: localData.password,
        phoneNumber: localData.contactEmail,
        accountType: 'company',
      };
      await dispatch(register(registrationData)).unwrap();

      // Send onboarding details to backend
      try {
        await dispatch(
          completeOnboardingProcess({
            role: 'company',
            commonFields: registrationData,
            roleSpecificFields: { ...formData, ...localData },
          })
        ).unwrap();
      } catch (onboardErr) {
        console.warn('Company onboarding API failed:', onboardErr);
      }

      navigate("/company/dashboard");
    } catch (err) {
      dispatch(
        setFieldError({ field: 'submit', error: err.message || 'Submission failed' })
      );
    }
  };

  const handleBack = () => {
    dispatch(updateCompanyFormData(localData));
    navigate("/company/onboarding");
  };

  return (
    <div className="min-h-screen w-screen  bg-white text-black px-6 py-4 flex flex-col max-w-md mx-auto">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <div onClick={handleBack} className="text-2xl cursor-pointer">
          <ArrowLeft />
        </div>
        <div className="flex gap-2">
          <div className="w-8 h-1.5 rounded-full bg-blue-600"></div>
          <div className="w-8 h-1.5 rounded-full bg-blue-600"></div>
        </div>
        <div className="w-12"></div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto">
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-2">
          Verification & Documentation
        </h1>
        <p className="text-center text-gray-500 text-sm mb-6">
          Please provide required documents for verification
        </p>

        {/* Tax ID Section */}
        <div className="mb-6">
          <label className="flex items-center gap-3 cursor-pointer mb-3">
            <input
              type="checkbox"
              name="taxIdApplicable"
              checked={localData.taxIdApplicable}
              onChange={handleChange}
              className="w-4 h-4 accent-blue-600"
            />
            <span className="font-medium text-gray-900">Not applicable to small enterprises</span>
          </label>

          {localData.taxIdApplicable && (
            <>
              <Input
                label="Tax ID / Registration Number"
                name="taxId"
                value={localData.taxId}
                onChange={handleChange}
                placeholder="Enter tax ID"
              />
              {errors.taxId && (
                <p className="text-red-500 text-xs -mt-3 mb-3">{errors.taxId}</p>
              )}
            </>
          )}
        </div>

        <Input
          label="NIN (National Identification Number)"
          name="nin"
          value={localData.nin}
          onChange={handleChange}
          placeholder="Enter NIN"
          required
        />
        {errors.nin && (
          <p className="text-red-500 text-xs -mt-3 mb-3">{errors.nin}</p>
        )}

        <Input
          label="Details about your document"
          name="cacDocumentDetails"
          isTextArea
          value={localData.cacDocumentDetails}
          onChange={handleChange}
          placeholder="Describe the document details..."
          required
        />
        {errors.cacDocumentDetails && (
          <p className="text-red-500 text-xs -mt-3 mb-3">{errors.cacDocumentDetails}</p>
        )}

        {/* CAC Document Upload */}
        <div className="mb-4">
          <label className="block font-semibold mb-2 text-black">
            CAC Registration Certificate <span className="text-red-500">*</span>
          </label>
          <div className="text-xs text-gray-500 mt-1 mb-3">
            Upload a clear image of your CAC Registration Certificate
          </div>

          <label className="cursor-pointer block py-2">
            <input
              type="file"
              accept="image/*"
              onChange={handleDocumentUpload}
              className="hidden"
            />
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 py-4 flex items-center gap-4 hover:border-blue-500 transition-colors">
              <div className="w-12 h-12 bg-gray-100 flex items-center justify-center rounded-md">
                <CloudUploadIcon className="w-5 text-gray-500" />
              </div>
              <div>
                <div className="text-sm my-2 font-medium text-black">
                  Drag & Drop your Document or{" "}
                  <span className="text-blue-600">Browse</span>
                </div>
              </div>
            </div>
          </label>

          {cacPreview && (
            <img
              src={cacPreview}
              alt="CAC Document"
              className="mt-3 w-full rounded-md object-cover max-h-48"
            />
          )}

          {errors.cacDocument && (
            <p className="text-red-500 text-xs mt-2">{errors.cacDocument}</p>
          )}
        </div>

        {/* Submit Error */}
        {errors.submit && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg mb-4">
            <p className="text-red-700 text-sm font-medium">{errors.submit}</p>
          </div>
        )}
      </main>

      <footer className="pb-8 flex gap-3">
        <Button onClick={handleBack} className="flex-1">
          Back
        </Button>
        <Button onClick={handleSubmit} className="flex-1">
          Submit
        </Button>
      </footer>
    </div>
  );
};

export default CompanyOnboardingStep2;
