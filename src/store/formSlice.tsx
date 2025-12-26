import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FormData {
  name: string;
  email: string;
  phone: string;
  plan: string;
  billing: 'monthly' | 'yearly';
  addons: string[];
}

interface FormState {
  data: FormData;
  currentStep: number;
}

const initialState: FormState = {
  data: {
    name: '',
    email: '',
    phone: '',
    plan: '',
    billing: 'monthly',
    addons: [],
  },
  currentStep: 1,
};

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    setField: (state, action: PayloadAction<{ field: keyof FormData; value: any }>) => {
      state.data[action.payload.field] = action.payload.value;
    },
    setCurrentStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    resetForm: () => initialState,
  },
});

export const { setField, setCurrentStep, resetForm } = formSlice.actions;
export default formSlice.reducer;
