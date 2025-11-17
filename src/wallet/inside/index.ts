import { ENV } from '@/types';
import createPoolAbi from '@/wallet/inside/abi/createPoolAbi.json';
import erc20TokenAbi from '@/wallet/inside/abi/erc20TokenAbi.json';
import factoryAbi from '@/wallet/inside/abi/factoryAbi.json';
import routerAbi from '@/wallet/inside/abi/routerAbi.json';

export function baseRouterContaract() {
  const env = process.env.NEXT_PUBLIC_ENV as ENV;
  switch (env) {
    case 'development':
      return {
        routerAddress: '0x0DEbCC84ffFE913A2ef847Dd4e0aC81b402A883E',
        abi: routerAbi
      };
    case 'test':
      return {
        routerAddress: '0x0DEbCC84ffFE913A2ef847Dd4e0aC81b402A883E',
        //routerAddress: '0xcCc96F7d73f5ee160A4172AEA943BCd3Ddf3b562',
        abi: routerAbi
      };
    case 'production':
      return {
        routerAddress: '0x92094e4D62E9F3807cc66C20C83a3ff37679a3c6',
        abi: routerAbi
      };

    default:
      return {
        routerAddress: '0x92094e4D62E9F3807cc66C20C83a3ff37679a3c6',
        abi: routerAbi
      };
  }
}
export function baseFactoryContaract() {
  const env = process.env.NEXT_PUBLIC_ENV as ENV;
  switch (env) {
    case 'development':
      return {
        factoryAddress: '0x8Cf2ae1FB4d54662177e0D09b3Bbfca8DfcD32a0',
        abi: factoryAbi
      };
    case 'test':
      return {
        factoryAddress: '0x8Cf2ae1FB4d54662177e0D09b3Bbfca8DfcD32a0',
        //factoryAddress: '0x895ca324d55B3479DF0a96F1Dada615692541A4d',
        abi: factoryAbi
      };
    case 'production':
      return {
        factoryAddress: '0x895ca324d55B3479DF0a96F1Dada615692541A4d',
        abi: factoryAbi
      };

    default:
      return {
        factoryAddress: '0x895ca324d55B3479DF0a96F1Dada615692541A4d',
        abi: factoryAbi
      };
  }
}

export function otherContractAbi() {
  return {
    createPoolAbi: createPoolAbi,
    erc20TokenAbi: erc20TokenAbi
  };
}
