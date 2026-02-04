import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import bookingService from "../services/bookingService";

const initialState = {
  currentBooking: null,
  bookings: [],
  activeBooking: null,
  pickupLocation: null,
  pickupLocation: {
    address: "",
    coordinates: { lat: 4.8472, lng: 6.9746 }, // Default to Port Harcourt
  },
  dropoffLocation: {
    address: "",
    coordinates: null,
  },
  dropoffLocation: null,
  selectedVehicle: null,
  priceEstimate: null,
  isLoading: false,
  error: null,
  bookingStep: 1, // 1: Location, 2: Vehicle, 3: Confirmation
};

// Async thunks
export const createBooking = createAsyncThunk(
  "booking/create",
  async (bookingData, { rejectWithValue }) => {
    try {
      const response = await bookingService.createBooking(bookingData);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create booking",
      );
    }
  },
);

export const fetchBookings = createAsyncThunk(
  "booking/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await bookingService.getUserBookings();
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch bookings",
      );
    }
  },
);

export const fetchBookingById = createAsyncThunk(
  "booking/fetchById",
  async (bookingId, { rejectWithValue }) => {
    try {
      const response = await bookingService.getBookingById(bookingId);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch booking",
      );
    }
  },
);

export const calculatePrice = createAsyncThunk(
  "booking/calculatePrice",
  async (priceData, { rejectWithValue }) => {
    try {
      const response = await bookingService.estimatePrice(priceData);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to calculate price",
      );
    }
  },
);

export const cancelBooking = createAsyncThunk(
  "booking/cancel",
  async (bookingId, { rejectWithValue }) => {
    try {
      const response = await bookingService.cancelBooking(bookingId);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to cancel booking",
      );
    }
  },
);

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setPickupLocation: (state, action) => {
      state.pickupLocation = action.payload;
    },
    setDropoffLocation: (state, action) => {
      state.dropoffLocation = action.payload;
    },

    setBookingStep: (state, action) => {
      state.bookingStep = action.payload;
    },
    nextStep: (state) => {
      if (state.bookingStep < 3) {
        state.bookingStep += 1;
      }
    },
    previousStep: (state) => {
      if (state.bookingStep > 1) {
        state.bookingStep -= 1;
      }
    },
    resetBookingFlow: (state) => {
      state.pickupLocation = null;
      state.dropoffLocation = null;
      state.selectedVehicle = null;
      state.priceEstimate = null;
      state.bookingStep = 1;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    setActiveBooking: (state, action) => {
      state.activeBooking = action.payload;
    },
    setSelectedVehicle: (state, action) => {
      state.selectedVehicle = action.payload;
    },
    clearSelectedVehicle: (state) => {
      state.selectedVehicle = null;
    },
    updateRecipientInfo: (state, action) => {
      if (state.currentBooking) {
        state.currentBooking = {
          ...state.currentBooking,
          ...action.payload,
        };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Booking
      .addCase(createBooking.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentBooking = action.payload;
        state.activeBooking = action.payload;
        state.bookings.unshift(action.payload);
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch Bookings
      .addCase(fetchBookings.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBookings.fulfilled, (state, action) => {
        state.isLoading = false;
        state.bookings = action.payload;
      })
      .addCase(fetchBookings.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch Booking By ID
      .addCase(fetchBookingById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBookingById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentBooking = action.payload;
      })
      .addCase(fetchBookingById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Calculate Price
      .addCase(calculatePrice.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(calculatePrice.fulfilled, (state, action) => {
        state.isLoading = false;
        state.priceEstimate = action.payload;
      })
      .addCase(calculatePrice.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Cancel Booking
      .addCase(cancelBooking.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(cancelBooking.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.bookings.findIndex(
          (b) => b.id === action.payload.id,
        );
        if (index !== -1) {
          state.bookings[index] = action.payload;
        }
        if (state.currentBooking?.id === action.payload.id) {
          state.currentBooking = action.payload;
        }
      })
      .addCase(cancelBooking.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setPickupLocation,
  setDropoffLocation,
  setSelectedVehicle,
  setBookingStep,
  nextStep,
  previousStep,
  resetBookingFlow,
  clearError,
  setActiveBooking,
  clearSelectedVehicle,
  updateRecipientInfo,
} = bookingSlice.actions;

export default bookingSlice.reducer;
