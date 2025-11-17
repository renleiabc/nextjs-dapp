import { KlineRequest, NowParams, ResponseData } from '@/types';
import http from './fetch';

export async function handleCandlestickNow1(nowParams: NowParams) {
  const res = (await http.get(`/system/candlestick/now`, nowParams)) as unknown as ResponseData<KlineRequest[]>;
  return res;
}
