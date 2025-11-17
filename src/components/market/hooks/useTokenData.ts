import { useEffect, useState } from 'react';
import { useAccount } from 'wagmi';

import utils from '@/plugins/utils';
import {
  useGetTokenInfoQuery,
  useGetTokenMarketQuery,
  useGetTokenMineTradeQuery,
  useGetTokenTradeQuery
} from '@/store/tokenData';
import { POllING_INTERVAL } from '@/wallet';

export const useTokenData = (id: string) => {
  const { address } = useAccount();
  const [tokens, setTokens] = useState('');
  const useTokenInfo = useGetTokenInfoQuery(id, { skip: !id, pollingInterval: POllING_INTERVAL });
  const useTokenMarket = useGetTokenMarketQuery(id, { skip: !id, pollingInterval: POllING_INTERVAL });
  /// const [tradeRecord, setTradeRecord] = useState<TokenTradeResponse[]>([]);
  const tradeParams = {
    tokenPoolAddress: useTokenInfo.data?.data.tokenPoolAddress ?? '',
    chainId: useTokenInfo.data?.data.chainId ?? 0,
    pageSize: 20,
    pageNum: 1
  };
  const skipTrade = !(useTokenInfo.data?.data.tokenPoolAddress && useTokenInfo.data?.data.chainId);
  const useTokenTrade = useGetTokenTradeQuery(
    { ...tradeParams },
    { skip: skipTrade, pollingInterval: POllING_INTERVAL }
  );
  const tradeMineParams = {
    tokenPoolAddress: useTokenInfo.data?.data.tokenPoolAddress ?? '',
    walletAddress: (address as `0x${string}`) ?? '',
    chainId: useTokenInfo.data?.data.chainId ?? 0,
    pageSize: 20,
    pageNum: 1
  };
  const skipMineTrade = !(
    useTokenInfo.data?.data.tokenPoolAddress &&
    useTokenInfo.data?.data.chainId &&
    address &&
    tokens
  );

  const useTokenMineTrade = useGetTokenMineTradeQuery(
    { token: tokens, ...tradeMineParams },
    { skip: skipMineTrade, pollingInterval: POllING_INTERVAL }
  );
  useEffect(() => {
    const token = utils.getCookie('token');
    if (token) {
      setTokens(token);
    }
  }, []);
  return {
    tokenInfo: useTokenInfo.data ? useTokenInfo.data.data : null,
    tokenMarket: useTokenMarket.data ? useTokenMarket.data.data : null,
    loading:
      useTokenInfo.isFetching || useTokenMarket.isFetching || useTokenTrade.isFetching || useTokenMineTrade.isFetching,
    isError: useTokenInfo.isError || useTokenMarket.isError || useTokenTrade.isError || useTokenMineTrade.isError,
    tradeRecord: useTokenTrade.data ? useTokenTrade.data.rows : null,
    tradeMineRecord: useTokenMineTrade.data ? useTokenMineTrade.data.rows : null
  };
};
