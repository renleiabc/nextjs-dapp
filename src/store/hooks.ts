import type { EntityId } from '@reduxjs/toolkit';
import type { TypedUseSelectorHook } from 'react-redux';
import { shallowEqual, useDispatch, useSelector } from 'react-redux';

import type { AppDispatch, RootState } from '@/store';

export type useEntityId = EntityId;
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = (params) => {
  // 也可以通过使用 shallowEqual 来优化 useSelector 的使用，该用于比较对象的键和值是否相等。例如：
  return useSelector(params, shallowEqual);
};
