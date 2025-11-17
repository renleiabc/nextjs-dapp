import type { Action, ThunkAction } from '@reduxjs/toolkit';
import { configureStore } from '@reduxjs/toolkit';

import commonReducer from './common';
import integralReducer from './integral';
import liveReducer from './live';
import marketReducer from './market';
import { tokenDataApi } from './tokenData';

export const store = configureStore({
  reducer: {
    common: commonReducer,
    live: liveReducer,
    market: marketReducer,
    integral: integralReducer,
    [tokenDataApi.reducerPath]: tokenDataApi.reducer
  },
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware().concat(tokenDataApi.middleware);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppThunk<ReturnType = void> = ThunkAction<ReturnType, RootState, unknown, Action<string>>;
