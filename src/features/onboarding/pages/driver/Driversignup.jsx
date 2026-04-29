import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  updateFormData,
  setFieldError,
  clearFieldError,
  clearAllErrors,
  completeOnboardingProcess,
} from "../../store/onboardingSlice";
// import { register } from "../../auth/store/authSlice";
import Input from "../../../../shared/components/ui/Input";
import Button from "../../../../shared/components/ui/Button";
import {
  ArrowBigLeft,
  ArrowLeft,
  CloudDownload,
  CloudUploadIcon,
  LocateIcon,
  MapIcon,
  MapPin,
  MapPinCheck,
  MapPinHouseIcon,
  MapPinPen,
  MapPinX,
  StepBack,
} from "lucide-react";
import LocationPickerPage from "../../../booking/pages/LocationPickerPage";
import { register } from "../../../auth/store/authSlice";
import providerService from "../../../provider/services/providerService";
import { VEHICLE_CATEGORIES, getVehicleSubtype } from "../../../../shared/constants/vehicleTypes";

const Driversignup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { formData, userType, errors } = useSelector(
    (state) => state.onboarding
  );
  const { isLoading } = useSelector((state) => state.auth);


  // Step state
  const [step, setStep] = useState(1);

  // Local state for driver-specific fields
  const [localData, setLocalData] = useState({
    // Step 1
    firstName: formData.firstName || "",
    lastName: formData.lastName || "",
    profileImage: formData.profileImage || null,
    bio: formData.bio || "",
    phone: formData.phone || "",
    dob: formData.dob || "",
    gender: formData.gender || "",
    ownCar: formData.ownCar ?? null, 
    email: formData.email || "",
    pwd: formData.pwd || "",
    confirmPassword: formData.confirmPassword || "",

    // Step 2
    vehicleType: formData.vehicleType || "",
    vehicleSubtype: formData.vehicleSubtype || "",
    vehicleColor: formData.vehicleColor || "",

    // Step 3
    licenseImage: formData.licenseImage || null,
    licensePreview: formData.licenseImage || null,
    nin: formData.nin || "",
  });

  const [profilePreview, setProfilePreview] = useState(localData.profileImage);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;
    setLocalData({ ...localData, [name]: fieldValue });
    if (errors[name]) dispatch(clearFieldError(name));
  };

  const handleGenderSelect = (gender) => {
    setLocalData({ ...localData, gender });
    if (errors.gender) dispatch(clearFieldError("gender"));
  };

  const handleProfileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/"))
      return dispatch(
        setFieldError({
          field: "profileImage",
          error: "Please upload an image file",
        })
      );
    if (file.size > 5 * 1024 * 1024)
      return dispatch(
        setFieldError({
          field: "profileImage",
          error: "Image size should be less than 5MB",
        })
      );

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfilePreview(reader.result);
      setLocalData({ ...localData, profileImage: reader.result });
      dispatch(clearFieldError("profileImage"));
    };
    reader.readAsDataURL(file);
  };

  // License upload with dimension check (min 300x300)
  const handleLicenseUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/"))
      return dispatch(
        setFieldError({
          field: "licenseImage",
          error: "Please upload an image file",
        })
      );

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      if (img.width < 300 || img.height < 300) {
        dispatch(
          setFieldError({
            field: "licenseImage",
            error: "Image must be at least 300x300 pixels",
          })
        );
        URL.revokeObjectURL(objectUrl);
        return;
      }

      // Read as DataURL
      const reader = new FileReader();
      reader.onloadend = () => {
        setLocalData({
          ...localData,
          licenseImage: reader.result,
          licensePreview: reader.result,
        });
        dispatch(clearFieldError("licenseImage"));
      };
      reader.readAsDataURL(file);
      URL.revokeObjectURL(objectUrl);
    };
    img.onerror = () => {
      dispatch(
        setFieldError({ field: "licenseImage", error: "Invalid image file" })
      );
      URL.revokeObjectURL(objectUrl);
    };
    img.src = objectUrl;
  };

  const validateStep1 = () => {
    dispatch(clearAllErrors());
    let ok = true;
    if (!localData.firstName?.trim()) {
      dispatch(
        setFieldError({ field: "firstName", error: "First name is required" })
      );
      ok = false;
    }
    if (!localData.lastName?.trim()) {
      dispatch(
        setFieldError({ field: "lastName", error: "Last name is required" })
      );
      ok = false;
    }
    if (!localData.phone?.trim()) {
      dispatch(setFieldError({ field: "phone", error: "Phone is required" }));
      ok = false;
    }
    if (!localData.dob) {
      dispatch(
        setFieldError({ field: "dob", error: "Date of birth is required" })
      );
      ok = false;
    }
    if (!localData.gender) {
      dispatch(
        setFieldError({ field: "gender", error: "Please select a gender" })
      );
      ok = false;
    }
    if (localData.ownCar !== "yes" && localData.ownCar !== "no") {
      dispatch(
        setFieldError({
          field: "ownCar",
          error: "Please indicate if you own a car",
        })
      );
      ok = false;
    }

    // Email and password validation
    if (!localData.email?.trim()) {
      dispatch(setFieldError({ field: "email", error: "Email is required" }));
      ok = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(localData.email)) {
      dispatch(setFieldError({ field: "email", error: "Please enter a valid email" }));
      ok = false;
    }

    if (!localData.pwd) {
      dispatch(setFieldError({ field: "pwd", error: "Password is required" }));
      ok = false;
    } else if (localData.pwd.length < 6) {
      dispatch(setFieldError({ field: "pwd", error: "Password must be at least 6 characters" }));
      ok = false;
    }

    if (localData.pwd !== localData.confirmPassword) {
      dispatch(setFieldError({ field: "confirmPassword", error: "Passwords do not match" }));
      ok = false;
    }
    return ok;
  };

  const validateStep2 = () => {
    dispatch(clearAllErrors());
    let ok = true;
    
    if (localData.ownCar === 'yes') {
      if (!localData.vehicleType) {
        dispatch(
          setFieldError({
            field: "vehicleType",
            error: "Please select a vehicle type",
          })
        );
        ok = false;
      }
      if (!localData.vehicleSubtype) {
        dispatch(
          setFieldError({
            field: "vehicleSubtype",
            error: "Please select a vehicle category",
          })
        );
        ok = false;
      }
      if (!localData.vehicleColor) {
        dispatch(
          setFieldError({
            field: "vehicleColor",
            error: "Please select a vehicle color",
          })
        );
        ok = false;
      }
    }
    return ok;
  };

  const validateStep3 = () => {
    dispatch(clearAllErrors());
    let ok = true;
    if (!localData.licenseImage) {
      dispatch(
        setFieldError({
          field: "licenseImage",
          error: "Please upload your license/registration image",
        })
      );
      ok = false;
    }
    if (!localData.nin.trim()) {
      dispatch(setFieldError({ field: "nin", error: "NIN is required" }));
      ok = false;
    }
    return ok;
  };

  const goNext = () => {
    if (step === 1) {
      if (!validateStep1()) return;
      // Always move to step 2 (vehicle step). If user doesn't own a car, vehicle step will show skip message.
      setStep(2);
    } else if (step === 2) {
      if (!validateStep2()) return;
      if (localData.ownCar === "yes") {
        setStep(3);
      } else {
        // if user doesn't own car, treat next as final submit step
        setStep(3);
      }
    }
  };

  const goBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigate("/onboarding");
    }
  };

  const handleSubmit = async () => {
    if (!validateStep3()) return;

    // Merge into global onboarding form data
    dispatch(updateFormData({ ...localData }));

    try {
      // Register user via auth service
      const registrationData = {
        name: `${localData.firstName} ${localData.lastName}`,
        email: localData.email,
        pwd: localData.pwd,
        phoneNumber: localData.phone,
        accountType: 'driver',
      };

      const authResponse = await dispatch(
        register(registrationData)
      ).unwrap();

      // Call onboarding API to persist driver-specific information
      try {
        await dispatch(
          completeOnboardingProcess({
            role: 'driver',
            commonFields: registrationData,
            roleSpecificFields: { ...localData },
          })
        ).unwrap();
      } catch (onboardErr) {
        console.warn('Driver onboarding API failed:', onboardErr);
        // continue; user account has been created
      }

      // If user owns a car, add vehicle to their fleet
      if (localData.ownCar === "yes") {
        try {
          const subtypeData = getVehicleSubtype(localData.vehicleType, localData.vehicleSubtype);
          const vehicleData = {
            vehicleType: localData.vehicleType,
            vehicleSubtype: localData.vehicleSubtype,
            subtypeName: subtypeData?.name || 'Vehicle',
            capacity: subtypeData?.capacity || '',
            color: localData.vehicleColor,
            licenseImage: localData.licenseImage,
            nin: localData.nin,
            isActive: true,
          };

          // Add vehicle via provider service
          await providerService.addVehicle(vehicleData);
          console.log("Vehicle added successfully");
        } catch (vehicleErr) {
          console.warn("Vehicle addition encountered an issue, but driver registration successful", vehicleErr);
        }
      }

      // Store driver-specific onboarding data in redux
      dispatch(updateFormData({
        ...localData,
        registrationComplete: true,
        firstName: localData.firstName,
        lastName: localData.lastName,
        profileImage: localData.profileImage,
        email: localData.email,
        phone: localData.phone,
        ownCar: localData.ownCar,
        licenseImage: localData.licenseImage,
        nin: localData.nin,
      }));

      // Navigate to driver dashboard after successful registration
      navigate("/driver/dashboard");
    } catch (err) {
      const errorMessage = err?.message || err || "Submission failed";
      dispatch(
        setFieldError({ field: "submit", error: errorMessage })
      );
    }
  };





  // Determine total steps - 2 if no car, 3 if owns car
  const totalSteps = localData.ownCar === "yes" ? 3 : 2;
  const displayStep = localData.ownCar === "no" && step === 3 ? 2 : step;

  return (
    <div className="min-h-screen w-screen bg-white text-black px-6 py-4 flex flex-col max-w-md mx-auto">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <div onClick={goBack} className="text-2xl   ">
          <ArrowBigLeft/>
          {/* <ArrowLeft/>   */}
        </div>
        <div className="flex gap-2">
          {totalSteps >= 1 && (
            <div
              className={`w-6 h-1 rounded-full ${
                displayStep >= 1 ? "bg-blue-600" : "bg-gray-200"
              }`}
            ></div>
          )}
          {totalSteps >= 2 && (
            <div
              className={`w-6 h-1 rounded-full ${
                displayStep >= 2 ? "bg-blue-600" : "bg-gray-200"
              }`}
            ></div>
          )}
          {totalSteps >= 3 && (
            <div
              className={`w-6 h-1 rounded-full ${
                displayStep >= 3 ? "bg-blue-600" : "bg-gray-200"
              }`}
            ></div>
          )}
        </div>
        <div className="w-12"></div>
      </header>

      <main className="flex-1 overflow-y-auto">
        {step === 1 && (
          <>            {/* Account Type Display */}
      
            <h1 className="text-3xl font-bold text-center  text-gray-900 mb-3">
              {" "}
              Welcome to Driver Logistics{" "}
            </h1>
            <p className="text-center text-gray-500 text-sm mb-6">
              We would like to know more about you so that we can personalize
              your experience here on Work-X
            </p>

                  <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
              <p className="text-xs text-gray-600 mb-1">Account Type</p>
              <p className="text-sm font-semibold text-blue-600">Driver</p>
            </div>

            <div className="flex justify-center mb-6">
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleProfileUpload}
                  className="hidden"
                />
                <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center border-2 border-dashed border-gray-400 hover:border-blue-500 transition-colors overflow-hidden">
                  {profilePreview ? (
                    <img
                      src={profilePreview}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-3xl text-gray-500">+</span>
                  )}
                </div>
              </label>
            </div>

            <Input
              label="First Name"
              name="firstName"
              value={localData.firstName}
              onChange={handleChange}
              placeholder="Your first name"
              required
            />
            {errors.firstName && (
              <p className="text-red-500 text-xs -mt-3 mb-3">{errors.firstName}</p>
            )}

            <Input
              label="Last Name"
              name="lastName"
              value={localData.lastName}
              onChange={handleChange}
              placeholder="Your last name"
              required
            />
            {errors.lastName && (
              <p className="text-red-500 text-xs -mt-3 mb-3">{errors.lastName}</p>
            )}

            <Input
              label="Email Address"
              name="email"
              type="email"
              value={localData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
            {errors.email && (
              <p className="text-red-500 text-xs -mt-3 mb-3">{errors.email}</p>
            )}

            <Input
              label="Password"
              name="pwd"
              type="password"
              value={localData.pwd}
              onChange={handleChange}
              placeholder="Enter a password"
              required
            />
            {errors.pwd && (
              <p className="text-red-500 text-xs -mt-3 mb-3">{errors.pwd}</p>
            )}

            <Input
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={localData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              required
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-xs -mt-3 mb-3">{errors.confirmPassword}</p>
            )}

            <Input
              label="Bio"
              name="bio"
              isTextArea
              value={localData.bio}
              onChange={handleChange}
              placeholder="Tell us about yourself..."
            />
            <Input
              label="Phone number"
              name="phone"
              type="tel"
              value={localData.phone}
              onChange={handleChange}
              placeholder="+234 803 456 7890"
              required
            />
            {errors.phone && (
              <p className="text-red-500 text-xs -mt-3 mb-3">{errors.phone}</p>
            )}

            <Input
              label="Date of Birth"
              name="dob"
              type="date"
              value={localData.dob}
              onChange={handleChange}
               required
            />
            {errors.dob && (
              <p className="text-red-500 text-xs -mt-3 mb-3">{errors.dob}</p>
            )}

            <div className="mb-4 ">
              <label className="block text-black font-bold mb-2">Gender <span className="text-red-600">*</span></label>
              <a href=""></a>
              <div className="grid grid-cols-2 text-black gap-3">
                {["Male", "Female"].map((g) => (
                  <div
                    key={g}
                    onClick={() => handleGenderSelect(g)}
                    className={`py-3 rounded-xl border text-center ${
                      localData.gender === g
                        ? "border-blue-600 bg-blue-50 text-blue-600"
                        : "border-gray-900"
                    }`}
                  >
                    {g}
                  </div>
                ))}
              </div>
              {errors.gender && (
                <p className="text-red-500 text-xs mt-2">{errors.gender}</p>
              )}
            </div>

            <div className="mb-6">
             
              <label className="block font-bold mb-2">
                Do you Own a Car? <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="ownCar"
                    value="yes"
                    checked={localData.ownCar === "yes"}
                    onChange={() => {
                      setLocalData({ ...localData, ownCar: "yes" });
                      if (errors.ownCar) dispatch(clearFieldError("ownCar"));
                    }}
                    className="w-4 h-4 accent-blue-600"
                  />
                  <span className="font-medium">Yes</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer ">
                  <input
                    type="radio"
                    name="ownCar"
                    value="no"
                    checked={localData.ownCar === "no"}
                    onChange={() => {
                      setLocalData({ ...localData, ownCar: "no" });
                      if (errors.ownCar) dispatch(clearFieldError("ownCar"));
                    }}
                    className="w-4 h-4 accent-blue-600"
                  />
                  <span className="font-medium">No</span>
                </label>
              </div>
              {errors.ownCar && (
                <p className="text-red-500 text-xs mt-2">{errors.ownCar}</p>
              )}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h1 className="text-2xl font-bold text-center text-gray-900 mb-2">
              Your Vehicle
            </h1>
            <p className="text-center text-gray-500 text-sm mb-6">
              Tell us about your delivery vehicle.
            </p>

            {localData.ownCar === 'yes' ? (
              <div>
                {/* Vehicle Type dropdown */}
                <div className="mb-4">
                  <label className="block text-sm font-bold mb-2 text-gray-900">
                    Vehicle Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="vehicleType"
                    value={localData.vehicleType}
                    onChange={(e) => {
                      const val = e.target.value;
                      setLocalData({ ...localData, vehicleType: val, vehicleSubtype: '' });
                      if (errors.vehicleType) dispatch(clearFieldError('vehicleType'));
                    }}
                    className="w-full px-4 py-3 rounded-xl border border-gray-900 text-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Vehicle Type</option>
                    {VEHICLE_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                  {errors.vehicleType && (
                    <p className="text-red-500 text-xs mt-2">{errors.vehicleType}</p>
                  )}
                </div>

                {/* Vehicle Subtype dropdown */}
                {localData.vehicleType && (
                  <div className="mb-4">
                    <label className="block text-sm font-bold mb-2 text-gray-900">
                      Vehicle Category <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="vehicleSubtype"
                      value={localData.vehicleSubtype}
                      onChange={(e) => {
                        const val = e.target.value;
                        setLocalData({ ...localData, vehicleSubtype: val });
                        if (errors.vehicleSubtype)
                          dispatch(clearFieldError('vehicleSubtype'));
                      }}
                      className="w-full px-4 py-3 rounded-xl border border-gray-900 text-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Vehicle Category</option>
                      {VEHICLE_CATEGORIES.find(
                        (cat) => cat.id === localData.vehicleType
                      )?.subtypes.map((sub) => (
                        <option key={sub.id} value={sub.id}>
                          {sub.name}
                        </option>
                      ))}
                    </select>
                    {errors.vehicleSubtype && (
                      <p className="text-red-500 text-xs mt-2">
                        {errors.vehicleSubtype}
                      </p>
                    )}
                  </div>
                )}

                {/* Vehicle Color */}
                <div className="mb-4">
                  <label className="block text-sm font-bold mb-2 text-gray-900">
                    Color <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="vehicleColor"
                    value={localData.vehicleColor}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-900 text-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Vehicle Color</option>
                    <option value="Black">Black</option>
                    <option value="White">White</option>
                    <option value="Silver">Silver</option>
                    <option value="Gray">Gray</option>
                    <option value="Red">Red</option>
                    <option value="Blue">Blue</option>
                    <option value="Green">Green</option>
                    <option value="Yellow">Yellow</option>
                    <option value="Orange">Orange</option>
                    <option value="Brown">Brown</option>
                    <option value="Gold">Gold</option>
                    <option value="Purple">Purple</option>
                  </select>
                  {errors.vehicleColor && (
                    <p className="text-red-500 text-xs mt-1">{errors.vehicleColor}</p>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600">You indicated you don't own a vehicle.</p>
                <p className="text-sm text-gray-500 mt-2">You can proceed to complete your registration.</p>
              </div>
            )}
          </>
        )}

        {step === 3 && (
          <>
            <h1 className="text-2xl font-bold text-center text-gray-900 mb-3">
              License & Registration
            </h1>
            <p className="text-center text-gray-500 text-sm mb-6">
              Upload clear images of your license and registration.
            </p>

            <div className="mb-4">
              <label className="block font-semibold mb-2 text-black">
                Image <span className="text-red-500">*</span>
              </label>
              <div className="text-xs text-gray-500 mt-1">
                Your image needs to be at least 300x300 pixels, preferably
                square.
              </div>

              <label className="cursor-pointer block py-2">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLicenseUpload}
                  className="hidden"
                />
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 py-2 flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 flex items-center justify-center rounded-md">
                    <CloudUploadIcon className="w-5 text-gray-500" />
                    {/* <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" /></svg> */}
                  </div>
                  <div>
                    <div className="text-sm my-2 font-medium text-black">
                      Drag & Drop your Document image or{" "}
                      <span className="text-red-600">Browse</span>
                    </div>
                  </div>
                </div>
              </label>
              {localData.licensePreview && (
                <img
                  src={localData.licensePreview}
                  alt="license"
                  className="mt-3 w-full rounded-md object-cover"
                />
              )}
              {errors.licenseImage && (
                <p className="text-red-500 text-xs mt-2">
                  {errors.licenseImage}
                </p>
              )}
            </div>

            <Input
              label="NIN"
              name="nin"
              value={localData.nin}
              onChange={handleChange}
              placeholder="12345678901"
              required
            />
            {errors.nin && (
              <p className="text-red-500 text-xs -mt-3">{errors.nin}</p>
            )}
          </>
        )}

        {/* Submit error */}
        {errors.submit && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
            {errors.submit}
          </div>
        )}
      </main>

      <footer className="pb-8">
        <div className="flex gap-3">
          {step > 1 && (
            <Button onClick={goBack} className="flex-1">
              Back
            </Button>
          )}
          {step < totalSteps && (
            <Button onClick={goNext} className="flex-1">
              Next
            </Button>
          )}
          {step === totalSteps && (
            <Button
              onClick={handleSubmit}
              className="flex-1"
              disabled={isLoading}
            >
              {isLoading ? "Submitting..." : "Submit"}
            </Button>
          )}
        </div>
      </footer>
    </div>
  );
};

export default Driversignup;
