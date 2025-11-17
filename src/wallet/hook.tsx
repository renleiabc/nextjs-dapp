import { useCallback, useEffect, useRef } from 'react';
import { useConnect } from 'wagmi';

import { UseRefLodashParams } from '@/types';
import { baseChainId, DEBOUNCE_TIME } from '.';

// React anti shake function
export const useDebounce = (fn: (_args: any) => void, delay = DEBOUNCE_TIME) => {
  const { current } = useRef<UseRefLodashParams>({ fn, timer: null });
  useEffect(() => {
    current.fn = fn;
  }, [current, fn]);
  return useCallback(
    (args: any) => {
      //   console.log('🚀 ~ file: index.tsx:14 ~ useDebounce ~ args:', args);
      if (current.timer) {
        clearTimeout(current.timer);
      }
      current.timer = setTimeout(() => {
        current.fn(args);
      }, delay);
    },
    [current, delay]
  );
};
// React throttling function
export const useThrottle = (fn: (_args: any) => void, delay = DEBOUNCE_TIME) => {
  const { current } = useRef<UseRefLodashParams>({ fn, timer: null });
  useEffect(
    function () {
      current.fn = fn;
    },
    [current, fn]
  );
  return useCallback(
    function f(args: any) {
      if (!current.timer) {
        current.timer = setTimeout(() => {
          current.timer = null;
        }, delay);
        current.fn(args);
      }
    },
    [current, delay]
  );
};
export const useWalletConnect = () => {
  const { connectors, connect } = useConnect();
  console.log('🚀 ~ useWalletConnect ~ connectors:', connectors);
  const coinbaseConnector = connectors.find((c) => c.name === 'Coinbase Wallet');
  const metamaskConnector = connectors.find((c) => c.name === 'MetaMask');
  const walletConnect = connectors.find((c) => c.name === 'WalletConnect');
  //// const metaMask = connectors.find((c) => c.id === 'metaMask');
  /// const coinbase = connectors.find((c) => c.id === 'coinbaseWallet');
  return {
    isMetaMask: metamaskConnector,
    isCoinBase: coinbaseConnector,
    metaMask() {
      return connect({ connector: metamaskConnector!, chainId: baseChainId() });
    },
    coinBase() {
      return connect({ connector: coinbaseConnector!, chainId: baseChainId() });
    },
    walletConnect() {
      return connect({ connector: walletConnect!, chainId: baseChainId() });
    }
  };
};
