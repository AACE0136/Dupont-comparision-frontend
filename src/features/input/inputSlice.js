import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedOption: 'option1',
  text1: '',
  text2: '',
};

export const inputSlice = createSlice({
  name: 'input',
  initialState,
  reducers: {
    setSelectedOption: (state, action) => {
      state.selectedOption = action.payload;
    },
    setText1: (state, action) => {
      state.text1 = action.payload;
    },
    setText2: (state, action) => {
      state.text2 = action.payload;
    },
  },
});

export const { setSelectedOption, setText1, setText2 } = inputSlice.actions;
export default inputSlice.reducer;
