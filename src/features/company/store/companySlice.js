import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  formData: {
    companyImage: null,
    enterpriseName: "",
    enterpriseDescription: "",
    enterpriseSize: "",
    companyLogo: null,
    contactName: "",
    contactEmail: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
    taxId: "",
    taxIdApplicable: true,
    nin: "",
    cacDocument: null,
    cacDocumentDetails: "",
  },
  profile: {
    id: "",
    enterpriseName: "Your Company",
    contactName: "Admin",
    contactEmail: "admin@company.com",
    companyLogo: null,
    companyImage: null,
  },
  stats: {
    activeJobs: 20,
    onTrack: 80,
    delayed: 23,
    critical: 12,
    totalVehicles: 6,
    totalDrivers: 6,
  },
  errors: {},
  isLoading: false,
};

const companySlice = createSlice({
  name: "company",
  initialState,
  reducers: {
    updateCompanyFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
      state.errors = {};
    },
    setFieldError: (state, action) => {
      const { field, error } = action.payload;
      state.errors[field] = error;
    },
    clearFieldError: (state, action) => {
      delete state.errors[action.payload];
    },
    clearAllErrors: (state) => {
      state.errors = {};
    },
    updateProfile: (state, action) => {
      state.profile = { ...state.profile, ...action.payload };
    },
    resetFormData: (state) => {
      state.formData = initialState.formData;
      state.errors = {};
    },
  },
});

export const {
  updateCompanyFormData,
  setFieldError,
  clearFieldError,
  clearAllErrors,
  updateProfile,
  resetFormData,
} = companySlice.actions;

export default companySlice.reducer;
