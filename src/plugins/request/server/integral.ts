import { ResponseData } from '@/types';
import http from './fetch';

export async function handleSystemBalanceScore() {
  const res = (await http.get(`/system/internalAsset/balance/score`)) as unknown as ResponseData<number>;
  return res;
}
