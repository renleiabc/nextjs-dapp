//import { base, baseSepolia, linea, lineaSepolia, mainnet } from 'wagmi/chains';
import { base, baseSepolia } from 'wagmi/chains';

import { ENV } from '@/types';

export function applySlippage(
  amount: bigint,
  slippagePercent: number // 如 1 表示 1%
): bigint {
  console.log('🚀 ~ amount:', amount);
  console.log('🚀 ~ slippagePercent:', slippagePercent);
  const slippage = BigInt(Math.floor(slippagePercent * 100));
  return (amount * (10000n - slippage)) / 10000n;
}
export const TARGET_CHAIN_ID = base.id;
export const MAX_UINT256 = 2n ** 256n - 1n; //最大值
export const POllING_INTERVAL = 5000; // 轮询时间间隔
export const DEBOUNCE_TIME = 500;
export const LOGIN_MESSAGE = 'Welcome to CreatorX,pls sign this message to login!';
export const slippageData = [
  {
    value: 2,
    label: '2 %'
  },
  {
    value: 3,
    label: '3 %'
  },
  {
    value: 5,
    label: '5 %'
  },
  {
    value: null,
    label: ''
  }
];
export const amountRatio = [
  {
    value: 0.1,
    label: '10 %'
  },
  {
    value: 0.2,
    label: '20 %'
  },
  {
    value: 0.5,
    label: '50 %'
  },
  {
    value: 0.8,
    label: '80 %'
  },
  {
    value: 1,
    label: '100 %'
  }
];
export function baseChainId() {
  const env = process.env.NEXT_PUBLIC_ENV as ENV;
  switch (env) {
    case 'development':
      return baseSepolia.id;
    case 'production':
      return base.id;
    case 'test':
      return baseSepolia.id;
    //return base.id;
    default:
      return base.id;
  }
}

export function parseTxErrorMessage(message: string): string {
  message = message.toLowerCase();
  if (message.includes('user rejected')) {
    return 'wallet.reject';
  }
  if (message.includes('insufficient funds')) {
    return 'wallet.insufficient';
  }
  if (message.includes('execution reverted')) {
    const match = message.match(/execution reverted: (.*)/);
    return match ? 'wallet.reverted2' : 'wallet.reverted';
  }
  if (message.includes('nonce too low')) {
    return 'wallet.nonce';
  }
  if (message.includes('replacement fee too low')) {
    return 'wallet.gas';
  }
  if (message.includes('call exception')) {
    return 'wallet.call';
  }

  return 'wallet.unknown';
}
