import type { PayloadAction } from '@reduxjs/toolkit';
import { createAsyncThunk, createEntityAdapter, createSlice } from '@reduxjs/toolkit';

import { handleCreatorTokenSelf } from '@/plugins/request/client/market';
import { StatusType, TokenInfo } from '@/types';
import type { RootState } from './index';

const marketAdapter = createEntityAdapter();
type MarketType = { market: string; status: StatusType; tokenSelf: TokenInfo | null };
export const marketTokenSelf = createAsyncThunk('market/token/self', async () => {
  try {
    const res = await handleCreatorTokenSelf();
    return res;
  } catch (error) {
    console.log('🚀 ~ tokenSelf ~ error:', error);
    return null;
  }
});
const initialState = marketAdapter.getInitialState<MarketType>({
  market: '',
  status: 'idle',
  tokenSelf: null
});
export const marketSlice = createSlice({
  name: 'market',
  initialState,
  reducers: {
    resetMarket: () => initialState,
    changeMarket(state, action: PayloadAction<string>) {
      state.market = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(marketTokenSelf.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(marketTokenSelf.fulfilled, (state, action) => {
        if (action.payload) {
          if (action.payload.code === 200) {
            state.tokenSelf = action.payload.data;
          } else {
            state.tokenSelf = null;
          }
        } else {
          state.tokenSelf = null;
        }
      })
      .addCase(marketTokenSelf.rejected, (state) => {
        state.status = 'failed';
      });
  }
});
export const market = (state: RootState) => state.market.market;
export const getTokenSelf = (state: RootState) => state.market.tokenSelf;
export const { resetMarket, changeMarket } = marketSlice.actions;
export default marketSlice.reducer;
