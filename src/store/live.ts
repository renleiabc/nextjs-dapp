import type { PayloadAction } from '@reduxjs/toolkit';
import { createEntityAdapter, createSlice } from '@reduxjs/toolkit';

import type { RootState } from './index';

const liveAdapter = createEntityAdapter();
type LiveType = { live: string };
const initialState = liveAdapter.getInitialState<LiveType>({
  live: ''
});
export const liveSlice = createSlice({
  name: 'live',
  initialState,
  reducers: {
    resetLive: () => initialState,
    changeLive(state, action: PayloadAction<string>) {
      state.live = action.payload;
    }
  }
});
export const live = (state: RootState) => state.live.live;
export const { resetLive, changeLive } = liveSlice.actions;
export default liveSlice.reducer;
