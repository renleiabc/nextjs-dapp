import { ENV } from '@/types';
import erc20TokenAbi from '@/wallet/outside/abi/erc20TokenAbi.json';
import factoryAbi from '@/wallet/outside/abi/factoryAbi.json';
import routerAbi from '@/wallet/outside/abi/routerAbi.json';

export function baseRouterContaract() {
  const env = process.env.NEXT_PUBLIC_ENV as ENV;
  switch (env) {
    case 'development':
      return {
        routerAddress: '0x458CDDCB5Da5de9A80252AFf5c1A83DC264d1D20',
        wethAddress: '0x4200000000000000000000000000000000000006',
        abi: routerAbi
      };
    case 'test':
      return {
        routerAddress: '0x458CDDCB5Da5de9A80252AFf5c1A83DC264d1D20',
        wethAddress: '0x4200000000000000000000000000000000000006',
        //routerAddress: '0xcCc96F7d73f5ee160A4172AEA943BCd3Ddf3b562',
        abi: routerAbi
      };
    case 'production':
      return {
        routerAddress: '0x4752ba5dbc23f44d87826276bf6fd6b1c372ad24',
        wethAddress: '0x4200000000000000000000000000000000000006',
        abi: routerAbi
      };

    default:
      return {
        routerAddress: '0x4752ba5dbc23f44d87826276bf6fd6b1c372ad24',
        wethAddress: '0x4200000000000000000000000000000000000006',
        abi: routerAbi
      };
  }
}
export function baseFactoryContaract() {
  const env = process.env.NEXT_PUBLIC_ENV as ENV;
  switch (env) {
    case 'development':
      return {
        factoryAddress: '0xF61EF1C4964A657a9C3Ddb11861c3db53ed28F7c',
        abi: factoryAbi
      };
    case 'test':
      return {
        factoryAddress: '0xF61EF1C4964A657a9C3Ddb11861c3db53ed28F7c',
        abi: factoryAbi
      };
    case 'production':
      return {
        factoryAddress: '0x8909Dc15e40173Ff4699343b6eB8132c65e18eC6',
        abi: factoryAbi
      };

    default:
      return {
        factoryAddress: '0x8909Dc15e40173Ff4699343b6eB8132c65e18eC6',
        abi: factoryAbi
      };
  }
}
export function baseWETHAddress() {
  return {
    WETH_ADDRESS: '0x4200000000000000000000000000000000000006'
  };
}
export function otherContractAbi() {
  return {
    // createPoolAbi: createPoolAbi,
    erc20TokenAbi: erc20TokenAbi
  };
}
