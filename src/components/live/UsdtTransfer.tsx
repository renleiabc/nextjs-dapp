'use client';

import { useEffect, useState } from 'react';
import { App, Button } from 'antd';
import { useTranslations } from 'next-intl';
import { parseUnits } from 'viem';
import { useWaitForTransactionReceipt, useWriteContract } from 'wagmi';

import { RechargeConfig } from '@/types/live';
import { parseTxErrorMessage } from '@/wallet';
import { otherContractAbi } from '@/wallet/inside';

interface UsdtTransferProps {
  rechargeConfig: RechargeConfig | null;
  currentRecharge: number;
  onRechargeSuccess: () => void;
}
const { erc20TokenAbi } = otherContractAbi();
const UsdtTransfer: React.FC<UsdtTransferProps> = ({ rechargeConfig, currentRecharge, onRechargeSuccess }) => {
  const [hash, setHash] = useState<`0x${string}` | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const { writeContractAsync } = useWriteContract();
  const tCommon = useTranslations('common');
  const tLive = useTranslations('live');

  const { message } = App.useApp();
  const tMarket = useTranslations('market');
  const {
    isLoading: isHashTrading,
    isSuccess: isTradeHashSuccess,
    isError: isTradeHashError,
    error: tradeHashError,
    refetch: refetchTrade
  } = useWaitForTransactionReceipt({
    hash
  });
  useEffect(() => {
    setLoading(isHashTrading);
  }, [isHashTrading]);
  useEffect(() => {
    if (isTradeHashSuccess) {
      message.success(tMarket('tradeSuccess'));
      setLoading(false);
      refetchTrade();
      setHash(undefined);
      onRechargeSuccess();
    }
  }, [isTradeHashSuccess, message, refetchTrade, tMarket, onRechargeSuccess]);
  useEffect(() => {
    if (isTradeHashError) {
      setLoading(false);
      message.error(tCommon(parseTxErrorMessage(tradeHashError.message)));
    }
  }, [tradeHashError, message, tCommon, isTradeHashError]);

  const handleSendUsdt = async () => {
    if (rechargeConfig) {
      try {
        setLoading(true);
        const txhash = await writeContractAsync({
          address: rechargeConfig.usdtAddress as `0x${string}`,
          abi: erc20TokenAbi,
          functionName: 'transfer',
          args: [rechargeConfig.rechargeAddress, parseUnits(String(currentRecharge), rechargeConfig.usdDecimal)]
        });
        setHash(txhash);
      } catch (error: any) {
        console.log("🚀 ~ constonFinish:FormProps<TokenBuyForm>['onFinish']= ~ error:", error);
        setLoading(false);
        setHash(undefined);
        message.error(tCommon(parseTxErrorMessage(error.message)));
      }
    }
  };

  return (
    <Button
      style={{ height: 54, fontSize: 16, fontWeight: 500, lineHeight: 'normal' }}
      type="primary"
      onClick={handleSendUsdt}
      disabled={loading || currentRecharge < 10 || currentRecharge > 10000}
      loading={loading}
      iconPosition={'end'}
    >
      {tLive('t26')} {currentRecharge} U
    </Button>
  );
};

export default UsdtTransfer;
