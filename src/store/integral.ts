import { createAsyncThunk, createEntityAdapter, createSlice } from '@reduxjs/toolkit';

import { getScoreAndLevel, getUsersInfo } from '@/plugins/request/client/api';
import { AuthItem, ScoreAndLevel, StatusType } from '@/types';
import type { RootState } from './index';

const integralAdapter = createEntityAdapter();
export const fetchOauthInfos = createAsyncThunk('auth/oauthInfos', async (userid: string) => {
  try {
    const res = await getUsersInfo(String(userid));
    return res;
  } catch (error) {
    console.log('🚀 ~ authUser ~ error:', error);
    return null;
  }
});
export const fetchScoreLevel = createAsyncThunk('integral/level', async () => {
  try {
    const res = await getScoreAndLevel();
    return res;
  } catch (error) {
    console.log('🚀 ~ authUser ~ error:', error);
    return null;
  }
});
type IntegralType = {
  status: StatusType;
  scoreAndLevel: ScoreAndLevel | null;
  oauthInfos: AuthItem[] | null;
};
const initialState = integralAdapter.getInitialState<IntegralType>({
  status: 'idle',
  scoreAndLevel: null,
  oauthInfos: null
});
export const integralSlice = createSlice({
  name: 'integral',
  initialState,
  reducers: {
    resetIntegral: () => initialState
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchScoreLevel.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchScoreLevel.fulfilled, (state, action) => {
        if (action.payload) {
          if (action.payload.code === 200) {
            state.scoreAndLevel = action.payload.data;
          } else {
            state.scoreAndLevel = null;
          }
        } else {
          state.scoreAndLevel = null;
        }
      })
      .addCase(fetchScoreLevel.rejected, (state) => {
        state.status = 'failed';
      })
      .addCase(fetchOauthInfos.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchOauthInfos.fulfilled, (state, action) => {
        if (action.payload) {
          if (action.payload.code === 200) {
            state.oauthInfos = action.payload.data.oauthInfos;
          } else {
            state.scoreAndLevel = null;
          }
        } else {
          state.scoreAndLevel = null;
        }
      })
      .addCase(fetchOauthInfos.rejected, (state) => {
        state.status = 'failed';
      });
  }
});
export const getScoreLevel = (state: RootState) => state.integral.scoreAndLevel;
export const getOauthInfos = (state: RootState) => state.integral.oauthInfos;
export const { resetIntegral } = integralSlice.actions;
export default integralSlice.reducer;
