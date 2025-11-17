import { cookieStorage, createConfig, createStorage, http, injected } from 'wagmi';
//import { base, baseSepolia, linea, lineaSepolia, mainnet } from 'wagmi/chains';
import { base, baseSepolia, mainnet, sepolia } from 'wagmi/chains';
import { coinbaseWallet, metaMask, walletConnect } from 'wagmi/connectors';

export const projectId = 'dd56ea5a1f2b034aa4c31123dfabbcda';
export const config = createConfig({
  // chains: [lineaSepolia, linea, mainnet, baseSepolia, base],
  chains: [base, baseSepolia, mainnet, sepolia],
  connectors: [metaMask(), coinbaseWallet(), injected(), walletConnect({ projectId, showQrModal: true })],
  ssr: true,
  storage: createStorage({
    storage: cookieStorage
  }),
  transports: {
    //  [lineaSepolia.id]: http(),
    [sepolia.id]: http(),
    [mainnet.id]: http(),
    [base.id]: http(),
    [baseSepolia.id]: http()
  }
});
