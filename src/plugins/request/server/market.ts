import { ResponseData, TokenInfo, TokenMarket } from '@/types';
import http from './fetch';

export async function handleSystemToken(id: string) {
  const res = (await http.get(`/system/token/${id}`, { tokenType: 'PUMP_FUN' })) as unknown as ResponseData<TokenInfo>;
  return res;
}

export async function handleTokenMarket(id: string) {
  const res = (await http.get(`/system/creator/token/market/${id}`)) as unknown as ResponseData<TokenMarket>;
  return res;
}
