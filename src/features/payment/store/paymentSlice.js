import { createSlice } from "@reduxjs/toolkit";

const paymentSlice = createSlice({
  name: "payments",
  initialState: {
    selectedMethod: "cards", // default
    totalAmount: 60,
  },
  reducers: {
    setPaymentMethod: (state, action) => {
      state.selectedMethod = action.payload;
    },
  },
});

export const { setPaymentMethod } = paymentSlice.actions;
export default paymentSlice.reducer;
