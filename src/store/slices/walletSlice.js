import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    balance: 0,
    crToDrAmount: 0,
    lastUpdated: null
};

const walletSlice = createSlice({
    name: 'wallet',
    initialState,
    reducers: {
        updateWalletBalance: (state, action) => {
            state.balance = action.payload;
            state.lastUpdated = new Date().toISOString();
        },
        updateCrToDrAmount: (state, action) => {
            state.crToDrAmount = action.payload;
            state.lastUpdated = new Date().toISOString();
        }
    }
});

export const { updateWalletBalance, updateCrToDrAmount } = walletSlice.actions;
export default walletSlice.reducer; 