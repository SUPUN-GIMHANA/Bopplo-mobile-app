import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { InitialState as initialState } from "data/ScreensData";


const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    nextScreen(state) {
      if (state.currentIndex < state.screens.length - 1) {
        state.currentIndex += 1;
      }
    },
    prevScreen(state) {
      if (state.currentIndex > 0) {
        state.currentIndex -= 1;
      }
    },
    setScreen(state, action: PayloadAction<number>) {
      if (action.payload >= 0 && action.payload < state.screens.length) {
        state.currentIndex = action.payload;
      }
    },
    reset(state) {
      state.currentIndex = 0;
      state.buttonsSwapped = false;
    },
    swapButtons(state) {
      state.buttonsSwapped = !state.buttonsSwapped;
    },
  },
});

export const { nextScreen, prevScreen, setScreen, reset, swapButtons } = onboardingSlice.actions;

export default onboardingSlice.reducer;