import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeft } from "lucide-react";
import {
  updateCompanyFormData,
  setFieldError,
  clearFieldError,
  clearAllErrors,
} from "../store/companySlice";
import Input from "../../../shared/components/ui/Input";
import Button from "../../../shared/components/ui/Button";

const CompanyOnboarding = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { formData, errors } = useSelector((state) => state.company);

  const [localData, setLocalData] = useState({
    companyImage: formData.companyImage || null,
    enterpriseName: formData.enterpriseName || "",
    enterpriseDescription: formData.enterpriseDescription || "",
    enterpriseSize: formData.enterpriseSize || "",
    companyLogo: formData.companyLogo || null,
    contactName: formData.contactName || "",
    contactEmail: formData.contactEmail || "",
    password: formData.password || "",
    confirmPassword: formData.confirmPassword || "",
    acceptTerms: formData.acceptTerms || false,
  });

  const [companyImagePreview, setCompanyImagePreview] = useState(
    formData.companyImage || null
  );
  const [logoPreview, setLogoPreview] = useState(formData.companyLogo || null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;
    setLocalData({ ...localData, [name]: fieldValue });
    if (errors[name]) dispatch(clearFieldError(name));
  };

  const handleImageUpload = (e, imageType) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      dispatch(
        setFieldError({ field: imageType, error: "Please upload an image file" })
      );
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      dispatch(
        setFieldError({
          field: imageType,
          error: "Image size should be less than 5MB",
        })
      );
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (imageType === "companyImage") {
        setCompanyImagePreview(reader.result);
        setLocalData({ ...localData, companyImage: reader.result });
      } else {
        setLogoPreview(reader.result);
        setLocalData({ ...localData, companyLogo: reader.result });
      }
      dispatch(clearFieldError(imageType));
    };
    reader.readAsDataURL(file);
  };

  const validateForm = () => {
    dispatch(clearAllErrors());
    let isValid = true;

    if (!localData.enterpriseName?.trim()) {
      dispatch(
        setFieldError({ field: "enterpriseName", error: "Enterprise name is required" })
      );
      isValid = false;
    }

    if (!localData.enterpriseDescription?.trim()) {
      dispatch(
        setFieldError({
          field: "enterpriseDescription",
          error: "Enterprise description is required",
        })
      );
      isValid = false;
    }

    if (!localData.enterpriseSize) {
      dispatch(
        setFieldError({ field: "enterpriseSize", error: "Enterprise size is required" })
      );
      isValid = false;
    }

    if (!localData.contactName?.trim()) {
      dispatch(setFieldError({ field: "contactName", error: "Contact name is required" }));
      isValid = false;
    }

    if (!localData.contactEmail?.trim()) {
      dispatch(
        setFieldError({ field: "contactEmail", error: "Contact email is required" })
      );
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(localData.contactEmail)) {
      dispatch(
        setFieldError({ field: "contactEmail", error: "Please enter a valid email" })
      );
      isValid = false;
    }

    if (!localData.password) {
      dispatch(setFieldError({ field: "password", error: "Password is required" }));
      isValid = false;
    } else if (localData.password.length < 6) {
      dispatch(
        setFieldError({
          field: "password",
          error: "Password must be at least 6 characters",
        })
      );
      isValid = false;
    }

    if (localData.password !== localData.confirmPassword) {
      dispatch(
        setFieldError({
          field: "confirmPassword",
          error: "Passwords do not match",
        })
      );
      isValid = false;
    }

    if (!localData.acceptTerms) {
      dispatch(
        setFieldError({
          field: "acceptTerms",
          error: "You must accept terms and conditions",
        })
      );
      isValid = false;
    }

    return isValid;
  };

  const handleNext = () => {
    if (!validateForm()) return;

    dispatch(updateCompanyFormData(localData));
    navigate("/company/onboarding/step2");
  };

  const handleBack = () => {
    navigate("/onboarding");
  };

  return (
    <div className="min-h-screen w-screen  bg-white text-black px-6 py-4 flex flex-col max-w-md mx-auto">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <div onClick={handleBack} className="text-2xl cursor-pointer ">
          <ArrowLeft />
        </div>
        <div className="flex gap-2">
          <div className="w-8 h-1.5 rounded-full bg-blue-600"></div>
          <div className="w-8 h-1.5 rounded-full bg-gray-200"></div>
        </div>
        <div className="w-12"></div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Account Type Display */}
      

        <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
          Welcome to Company Signup
        </h1>
        <p className="text-center text-gray-500 text-sm mb-6">
          Complete your enterprise profile to get started
        </p>

          <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
          <p className="text-xs text-gray-600 mb-1">Account Type</p>
          <p className="text-sm font-semibold text-blue-600">Enterprise</p>
        </div>

        {/* Company Image Upload */}
        <div className="mb-6">
          <label className="cursor-pointer">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, "companyImage")}
              className="hidden"
            />
            <div className="w-full h-32 bg-gray-200 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-400 hover:border-blue-500 transition-colors overflow-hidden">
              {companyImagePreview ? (
                <img
                  src={companyImagePreview}
                  alt="Company"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-3xl text-gray-500">+</span>
              )}
            </div>
          </label>
          {errors.companyImage && (
            <p className="text-red-500 text-xs mt-2">{errors.companyImage}</p>
          )}
        </div>

        <Input
          label="Enterprise Name"
          name="enterpriseName"
          value={localData.enterpriseName}
          onChange={handleChange}
          placeholder="Your company name"
          required
        />
        {errors.enterpriseName && (
          <p className="text-red-500 text-xs -mt-3 mb-3">{errors.enterpriseName}</p>
        )}

        <Input
          label="Enterprise Description"
          name="enterpriseDescription"
          isTextArea
          value={localData.enterpriseDescription}
          onChange={handleChange}
          placeholder="Describe your enterprise"
        />
        {errors.enterpriseDescription && (
          <p className="text-red-500 text-xs -mt-3 mb-3">{errors.enterpriseDescription}</p>
        )}

        <div className="mb-4">
          <label className="block text-black font-bold mb-2">
            Enterprise Size <span className="text-red-600">*</span>
          </label>
          <select
            name="enterpriseSize"
            value={localData.enterpriseSize}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
          >
            <option value="">Select size</option>
            <option value="1-10">1-10 employees</option>
            <option value="11-50">11-50 employees</option>
            <option value="51-200">51-200 employees</option>
            <option value="200+">200+ employees</option>
          </select>
          {errors.enterpriseSize && (
            <p className="text-red-500 text-xs mt-1">{errors.enterpriseSize}</p>
          )}
        </div>

        {/* Company Logo Upload */}
        <div className="mb-6">
          <label className="block text-black font-bold mb-2">Company Logo</label>
          <label className="cursor-pointer">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e, "companyLogo")}
              className="hidden"
            />
            <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-400 hover:border-blue-500 transition-colors overflow-hidden mx-auto">
              {logoPreview ? (
                <img
                  src={logoPreview}
                  alt="Logo"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-2xl text-gray-500">+</span>
              )}
            </div>
          </label>
          {errors.companyLogo && (
            <p className="text-red-500 text-xs mt-2 text-center">{errors.companyLogo}</p>
          )}
        </div>

        <Input
          label="Contact Name"
          name="contactName"
          value={localData.contactName}
          onChange={handleChange}
          placeholder="Contact person name"
          required
        />
        {errors.contactName && (
          <p className="text-red-500 text-xs -mt-3 mb-3">{errors.contactName}</p>
        )}

        <Input
          label="Contact Email"
          name="contactEmail"
          type="email"
          value={localData.contactEmail}
          onChange={handleChange}
          placeholder="contact@company.com"
          required
        />
        {errors.contactEmail && (
          <p className="text-red-500 text-xs -mt-3 mb-3">{errors.contactEmail}</p>
        )}

        <Input
          label="Password"
          name="password"
          type="password"
          value={localData.password}
          onChange={handleChange}
          placeholder="At least 6 characters"
          required
        />
        {errors.password && (
          <p className="text-red-500 text-xs -mt-3 mb-3">{errors.password}</p>
        )}

        <Input
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          value={localData.confirmPassword}
          onChange={handleChange}
          placeholder="Re-enter password"
          required
        />
        {errors.confirmPassword && (
          <p className="text-red-500 text-xs -mt-3 mb-3">{errors.confirmPassword}</p>
        )}

        {/* Terms Checkbox */}
        <div className="mb-6">
          <label className="flex items-start cursor-pointer">
            <input
              type="checkbox"
              name="acceptTerms"
              checked={localData.acceptTerms}
              onChange={handleChange}
              className="mt-1 mr-3 w-5 h-5 border border-gray-300 rounded"
            />
            <span className="text-sm text-gray-700">
              I agree with{" "}
              <span className="text-blue-600 font-semibold">
                Terms & Conditions
              </span>
            </span>
          </label>
          {errors.acceptTerms && (
            <p className="text-red-500 text-xs mt-1">{errors.acceptTerms}</p>
          )}
        </div>

        {/* Submit Error */}
        {errors.submit && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg mb-4">
            <p className="text-red-700 text-sm font-medium">{errors.submit}</p>
          </div>
        )}
      </main>

      <footer className="pb-8">
        <Button onClick={handleNext}>Next</Button>
      </footer>
    </div>
  );
};

export default CompanyOnboarding;
