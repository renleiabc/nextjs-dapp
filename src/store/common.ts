import type { PayloadAction } from '@reduxjs/toolkit';
import { createAsyncThunk, createEntityAdapter, createSlice } from '@reduxjs/toolkit';

import { getAppConfInfo, getTokenState, getUserGuideStatus, postAuthUser } from '@/plugins/request/client/api';
import utils from '@/plugins/utils';
import { CurrentUser, GuideStatus, LangItem, StatusType } from '@/types';
import type { RootState } from './index';

const commonAdapter = createEntityAdapter();
const tokenCookie = utils.getCookie('token');
const accountLocal = utils.getCookie('account');
export const fetchAuthUser = createAsyncThunk('auth/user', async () => {
  try {
    const res = await postAuthUser();
    return res;
  } catch (error) {
    console.log('🚀 ~ authUser ~ error:', error);
    return null;
  }
});
export const fetchTokenStatus = createAsyncThunk('auth/status', async () => {
  try {
    const res = await getTokenState();
    return res;
  } catch (error) {
    console.log('🚀 ~ authUser ~ error:', error);
    return null;
  }
});
export const fetchGuideStatus = createAsyncThunk('guide/status', async () => {
  try {
    const res = await getUserGuideStatus();
    return res;
  } catch (error) {
    console.log('🚀 ~ authUser ~ error:', error);
    return null;
  }
});
export const fetchLanguageList = createAsyncThunk('lang/list', async () => {
  try {
    const res = await getAppConfInfo('language');
    return res;
  } catch (error) {
    console.error('🚀 ~ fetchRegionList ~ error:', error);
    return null;
  } finally {
  }
});
type CommonType = {
  token: string | undefined;
  isOpenWallet: boolean;
  account: string | undefined;
  status: StatusType;
  userInfo: CurrentUser | null;
  tokenStatus: number;
  guideInfo: GuideStatus | null;
  multingual: LangItem[];
};
const initialState = commonAdapter.getInitialState<CommonType>({
  token: tokenCookie,
  account: accountLocal,
  isOpenWallet: false,
  status: 'idle',
  userInfo: null,
  tokenStatus: 0,
  guideInfo: null,
  multingual: []
});
export const commonSlice = createSlice({
  name: 'common',
  initialState,
  reducers: {
    resetCommon: () => initialState,
    openCloseWallet(state, action: PayloadAction<boolean>) {
      state.isOpenWallet = action.payload;
    },
    setWallet(state, action: PayloadAction<string>) {
      state.account = action.payload;
      utils.setCookie('account', action.payload);
    },
    removeWallet(state) {
      state.account = undefined;
      utils.removeCookie('account');
    },
    setToken(state, action: PayloadAction<string>) {
      state.token = action.payload;
      utils.setCookie('token', action.payload);
    },
    removeToken(state) {
      state.token = undefined;
      utils.removeCookie('token');
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAuthUser.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchAuthUser.fulfilled, (state, action) => {
        if (action.payload) {
          if (action.payload.code === 200) {
            state.userInfo = action.payload.data;
          } else {
            state.userInfo = null;
          }
        } else {
          state.userInfo = null;
        }
      })
      .addCase(fetchAuthUser.rejected, (state) => {
        state.status = 'failed';
      })
      .addCase(fetchTokenStatus.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTokenStatus.fulfilled, (state, action) => {
        if (action.payload) {
          if (action.payload.code === 200) {
            state.tokenStatus = action.payload.data;
          } else {
            state.tokenStatus = 0;
          }
        } else {
          state.tokenStatus = 0;
        }
      })
      .addCase(fetchTokenStatus.rejected, (state) => {
        state.status = 'failed';
      })
      .addCase(fetchGuideStatus.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchGuideStatus.fulfilled, (state, action) => {
        if (action.payload) {
          if (action.payload.code === 200) {
            state.guideInfo = action.payload.data;
          } else {
            state.guideInfo = null;
          }
        } else {
          state.guideInfo = null;
        }
      })
      .addCase(fetchGuideStatus.rejected, (state) => {
        state.status = 'failed';
      })
      .addCase(fetchLanguageList.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchLanguageList.fulfilled, (state, action) => {
        if (action.payload) {
          if (action.payload.code === 200) {
            state.multingual = action.payload.data.language;
            state.status = 'idle';
          } else {
            state.multingual = [];
          }
        } else {
          state.multingual = [];
        }
      })
      .addCase(fetchLanguageList.rejected, (state) => {
        state.status = 'failed';
      });
  }
});
export const getToken = (state: RootState) => state.common.token;
export const getOpenWallet = (state: RootState) => state.common.isOpenWallet;
export const getAccount = (state: RootState) => state.common.account;
export const getUserInfo = (state: RootState) => state.common.userInfo;
export const getTokenStatus = (state: RootState) => state.common.tokenStatus;
export const getGuideInfo = (state: RootState) => state.common.guideInfo;
export const getMultingual = (state: RootState) => state.common.multingual;
export const { resetCommon, openCloseWallet, setWallet, removeWallet, setToken, removeToken } = commonSlice.actions;
export default commonSlice.reducer;
