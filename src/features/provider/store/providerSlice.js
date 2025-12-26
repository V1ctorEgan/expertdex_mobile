import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import providerService from "../services/providerService";

const initialState = {
  vehicles: [],
  jobs: [],
  activeJobs: [],
  completedJobs: [],
  earnings: {
    today: 0,
    week: 0,
    month: 0,
    total: 0,
  },
  selectedJob: null,
  isOnline: false,
  isLoading: false,
  error: null,
};

// Async thunks
export const fetchVehicles = createAsyncThunk(
  "provider/fetchVehicles",
  async (_, { rejectWithValue }) => {
    try {
      const response = await providerService.getVehicles();
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch vehicles"
      );
    }
  }
);

export const addVehicle = createAsyncThunk(
  "provider/addVehicle",
  async (vehicleData, { rejectWithValue }) => {
    try {
      const response = await providerService.addVehicle(vehicleData);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to add vehicle"
      );
    }
  }
);

export const fetchJobs = createAsyncThunk(
  "provider/fetchJobs",
  async (_, { rejectWithValue }) => {
    try {
      const response = await providerService.getAvailableJobs();
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch jobs"
      );
    }
  }
);

export const acceptJob = createAsyncThunk(
  "provider/acceptJob",
  async (jobId, { rejectWithValue }) => {
    try {
      const response = await providerService.acceptJob(jobId);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to accept job"
      );
    }
  }
);

export const completeJob = createAsyncThunk(
  "provider/completeJob",
  async (jobId, { rejectWithValue }) => {
    try {
      const response = await providerService.completeJob(jobId);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to complete job"
      );
    }
  }
);

export const fetchEarnings = createAsyncThunk(
  "provider/fetchEarnings",
  async (_, { rejectWithValue }) => {
    try {
      const response = await providerService.getEarnings();
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch earnings"
      );
    }
  }
);

export const updateOnlineStatus = createAsyncThunk(
  "provider/updateOnlineStatus",
  async (status, { rejectWithValue }) => {
    try {
      const response = await providerService.setOnlineStatus(status);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update status"
      );
    }
  }
);

const providerSlice = createSlice({
  name: "provider",
  initialState,
  reducers: {
    setSelectedJob: (state, action) => {
      state.selectedJob = action.payload;
    },
    toggleOnlineStatus: (state) => {
      state.isOnline = !state.isOnline;
    },
    clearError: (state) => {
      state.error = null;
    },
    addNewJob: (state, action) => {
      state.jobs.unshift(action.payload);
    },
    removeJob: (state, action) => {
      state.jobs = state.jobs.filter((job) => job.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Vehicles
      .addCase(fetchVehicles.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchVehicles.fulfilled, (state, action) => {
        state.isLoading = false;
        state.vehicles = action.payload;
      })
      .addCase(fetchVehicles.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Add Vehicle
      .addCase(addVehicle.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addVehicle.fulfilled, (state, action) => {
        state.isLoading = false;
        state.vehicles.push(action.payload);
      })
      .addCase(addVehicle.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch Jobs
      .addCase(fetchJobs.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jobs = action.payload;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Accept Job
      .addCase(acceptJob.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(acceptJob.fulfilled, (state, action) => {
        state.isLoading = false;
        state.activeJobs.push(action.payload);
        state.jobs = state.jobs.filter((job) => job.id !== action.payload.id);
      })
      .addCase(acceptJob.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Complete Job
      .addCase(completeJob.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(completeJob.fulfilled, (state, action) => {
        state.isLoading = false;
        state.completedJobs.push(action.payload);
        state.activeJobs = state.activeJobs.filter(
          (job) => job.id !== action.payload.id
        );
      })
      .addCase(completeJob.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch Earnings
      .addCase(fetchEarnings.fulfilled, (state, action) => {
        state.earnings = action.payload;
      })
      // Update Online Status
      .addCase(updateOnlineStatus.fulfilled, (state, action) => {
        state.isOnline = action.payload.isOnline;
      });
  },
});

export const {
  setSelectedJob,
  toggleOnlineStatus,
  clearError,
  addNewJob,
  removeJob,
} = providerSlice.actions;

export default providerSlice.reducer;
