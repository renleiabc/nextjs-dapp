'use client';

import { useEffect, useMemo, useState } from 'react';
import type { FormProps, InputNumberProps } from 'antd';
import { App, Avatar, Button, Form, InputNumber, Space, Typography } from 'antd';
import { useTranslations } from 'next-intl';
import { formatUnits, parseEther } from 'viem';
import { useAccount, useBalance, useReadContract, useWaitForTransactionReceipt, useWriteContract } from 'wagmi';

import AmountRatio from '@/components/common/AmountRatio';
import Slippage from '@/components/common/Slippage';
import utils from '@/plugins/utils';
import { openCloseWallet } from '@/store/common';
import { useAppDispatch } from '@/store/hooks';
import { TokenBuyForm, TokenInfo, UseReadContractResult } from '@/types';
import { applySlippage, parseTxErrorMessage } from '@/wallet';
import { baseFactoryContaract, baseRouterContaract } from '@/wallet/outside';
import pairAbi from '@/wallet/outside/abi/pairAbi.json';

const { Text } = Typography;
const { routerAddress, abi: routerabi, wethAddress } = baseRouterContaract();
const { factoryAddress, abi: factoryAbi } = baseFactoryContaract();
const MAX_VAL = 0.95;
const TradeBuy = ({ tokenInfo }: { tokenInfo: TokenInfo }) => {
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const { writeContractAsync } = useWriteContract();
  const dispatch = useAppDispatch();
  const tMarket = useTranslations('market');
  const tCommon = useTranslations('common');
  const { address, isConnected } = useAccount();
  const [amount, setAmount] = useState<string | null>(null);
  const [slippage, setSlippage] = useState(2);
  // const [maxSlippage, setMaxSlippage] = useState(0);
  const [hash, setHash] = useState<`0x${string}` | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [amountRatio, setAmountRatio] = useState(0);
  const [maxLiquidity, setMaxLiquidity] = useState<[bigint, bigint, number] | null>(null);
  const path = useMemo(() => {
    return [wethAddress, tokenInfo.tokenAddress];
  }, [tokenInfo.tokenAddress]);
  // console.log('🚀 ~ path ~ path:', path);
  // get balance info
  const {
    data: balance,
    isSuccess: isBalanceSuccess,
    //  isError: isBalanceError,
    // error: balanceError,
    refetch: refetchBalance
  } = useBalance({
    address
  });
  const {
    data: tokenBalance,
    isLoading: isTokenLoading,
    // isError: isTokenError,
    //  error: tokenError,
    isSuccess: isTokenSuccess,
    refetch: refetchToken
  } = useReadContract({
    address: routerAddress as `0x${string}`,
    abi: routerabi,
    functionName: 'getAmountsOut',
    args: [parseEther(amount || '0'), path],
    query: {
      enabled: false // ✅ 这里在 query 里
    }
  }) as UseReadContractResult<bigint[]>;
  const {
    data: pairAddress
    // isLoading: isPairLoading,
    //  isSuccess: isPairSuccess,
    //  isError: isPairError
  } = useReadContract({
    address: factoryAddress as `0x${string}`,
    abi: factoryAbi,
    functionName: 'getPair',
    args: path
  });
  const {
    data: pairData,
    isSuccess: isGetPairSuccess,
    //isLoading: isGetPairLoading,
    // error: pairgETError
    refetch: refetchPair
  } = useReadContract({
    address: pairAddress as `0x${string}`,
    abi: pairAbi,
    functionName: 'getReserves'
  }) as UseReadContractResult<[bigint, bigint, number]>;
  /*   const {
    data: poolinfo,
    isSuccess: isPoolInfoSuccess,
    refetch: poolInfoRefetch
  } = useReadContract({
    address: tokenInfo.tokenPoolAddress as `0x${string}`,
    abi: createPoolAbi,
    functionName: 'getPoolInfo'
  }); */
  useEffect(() => {
    if (isTokenSuccess && amount) {
      const timer = setInterval(() => {
        refetchToken();
        console.log(tokenBalance);
      }, 15000);
      return () => clearInterval(timer);
    }
  }, [amount, isTokenSuccess, refetchToken, tokenBalance]);
  const {
    isLoading: isTrading,
    isSuccess: isTradeHashSuccess,
    isError: isTradeHashError,
    error: tradeHashError,
    refetch: refetchTrade
  } = useWaitForTransactionReceipt({
    hash
  });
  useEffect(() => {
    if (isTradeHashError) {
      setLoading(false);
      setHash(undefined);
      message.error(tCommon(parseTxErrorMessage(tradeHashError.message)));
    }
  }, [tradeHashError, isTradeHashError, message, tCommon]);
  const handleAmountChange: InputNumberProps['onChange'] = (value) => {
    console.log('金额的改变', value);
    setAmountRatio(0);
    if (value) {
      console.log('clear');
      setAmount(String(value));
      setTimeout(() => refetchToken(), 1000);
      setTimeout(() => refetchPair(), 1000);
    } else {
      setAmount(null);
    }
  };
  useEffect(() => {
    setLoading(isTrading);
  }, [isTrading]);
  useEffect(() => {
    if (isGetPairSuccess && amount) {
      const val = pairData as bigint[];
      console.log('🚀 ~ useEffect ~ val:', val);
      console.log('🚀 ~ useEffect ~ val:', formatUnits(val[0], 18), formatUnits(val[1], 18));
      setMaxLiquidity(pairData);
    }
  }, [amount, isGetPairSuccess, pairData]);
  useEffect(() => {
    if (isTradeHashSuccess) {
      message.success(tMarket('tradeSuccess'));
      setLoading(false);
      setAmountRatio(0);
      setHash(undefined);
      refetchPair();
      refetchBalance();
      refetchTrade();
      form.resetFields();
    }
  }, [form, isTradeHashSuccess, message, refetchBalance, refetchPair, refetchTrade, tMarket]);
  const handleSlippageChange = (value: number) => {
    console.log('滑点', value);
    setSlippage(value);
  };
  const onFinishFailed: FormProps<TokenBuyForm>['onFinishFailed'] = (errorInfo) => {
    console.log('🚀 ~ TokenDeloy ~ errorInfo:', errorInfo);
  };
  const onFinish: FormProps<TokenBuyForm>['onFinish'] = async (values) => {
    setLoading(true);
    console.log(slippage);
    console.log('设置滑点前的数额:', tokenBalance);
    console.log('设置滑点后的数额:', applySlippage(tokenBalance[1] as bigint, slippage));
    // const valSli = maxSlippage === 100 ? maxSlippage : slippage;
    // console.log("🚀 ~ constonFinish:FormProps<TokenBuyForm>['onFinish']= ~ valSli:", valSli);
    try {
      if (isTokenSuccess) {
        const txhash = await writeContractAsync({
          address: routerAddress as `0x${string}`,
          abi: routerabi,
          functionName: 'swapExactETHForTokensSupportingFeeOnTransferTokens',
          value: parseEther(values.amount || '0'),
          args: [
            applySlippage(tokenBalance[1] as bigint, slippage),
            path,
            address,
            Math.floor(Date.now() / 1000) + 600 // deadline: 当前时间 + 10 分钟
          ] // 函数的参数
        });
        setHash(txhash);
      }
    } catch (error: any) {
      setLoading(false);
      setHash(undefined);
      message.error(tCommon(parseTxErrorMessage(error.message)));
    }
  };
  // const handleDeTrade = useDebounce(onFinish, DEBOUNCE_TIME);
  const handleRatioChange = (value: number) => {
    console.log('changed', value, isBalanceSuccess);
    setAmountRatio(value);
    if (isBalanceSuccess && value) {
      const getAmount = utils.decimalPlaces(formatUnits(balance.value, balance.decimals), 10);
      if (value === 1) {
        value = MAX_VAL;
      }
      const val = utils.times(getAmount, value);
      setAmount(String(val));
      form.setFieldsValue({ amount: String(val) });
      setTimeout(() => refetchToken(), 1000);
    }
  };
  return (
    <div>
      <Space className="mb-2">
        <Text type="secondary" className="!text-xs">
          {tMarket('number')}:
        </Text>
        {isBalanceSuccess ? (
          <Space>
            <Text type="secondary">{utils.decimalPlaces(formatUnits(balance.value, balance.decimals), 10)} </Text>
            <Text type="secondary">{balance.symbol} </Text>
          </Space>
        ) : (
          <Text type="secondary">0</Text>
        )}
      </Space>
      <div className="mb-2">
        <Form
          noValidate
          form={form}
          layout="vertical"
          name="layout-multiple-horizontal"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item<TokenBuyForm>
            label={null}
            name="amount"
            style={{ marginBottom: '12px' }}
            rules={[
              {
                required: true,
                validator(_, value) {
                  if (!value) {
                    return Promise.reject(new Error(tMarket('numberDes')));
                  } else if (!utils.comparedTo(value, 0.000001)) {
                    return Promise.reject(new Error(tMarket('numberDes2')));
                  } else if (isBalanceSuccess) {
                    const getAmount = utils.decimalPlaces(formatUnits(balance.value, balance.decimals), 10);
                    const valRatio = utils.times(getAmount, MAX_VAL);
                    if (utils.greaterThanZero(value, valRatio)) {
                      return Promise.reject(new Error(tMarket('numberDes3')));
                    } else if (isTokenSuccess && isGetPairSuccess && maxLiquidity) {
                      const tokenVal = utils.decimalPlaces(
                        formatUnits(tokenBalance[1] as bigint, tokenInfo.decimals),
                        10
                      );
                      console.log('🚀 ~ validator ~ tokenVal:', tokenVal, maxLiquidity);
                      const max = utils.decimalPlaces(formatUnits(maxLiquidity[1] as bigint, tokenInfo.decimals), 10);
                      if (utils.greaterThanZero(tokenVal, max)) {
                        return Promise.reject(new Error(tMarket('noLiquidity')));
                      }
                    }
                  }
                  return Promise.resolve();
                }
              }
            ]}
          >
            <InputNumber<string>
              disabled={!isConnected}
              style={{ width: '100%', height: 54, lineHeight: '54px', border: 'none' }}
              placeholder=""
              type="number"
              value={amount}
              onChange={handleAmountChange}
              stringMode
              controls={false}
              suffix={
                <Space>
                  {isBalanceSuccess ? (
                    <Text className="!text-xs">{balance.symbol}</Text>
                  ) : (
                    <Text className="!text-xs">ETH</Text>
                  )}
                  <Avatar src="/images/ETH.png" size={30} alt="eth" />
                </Space>
              }
            />
          </Form.Item>
          <AmountRatio ratio={amountRatio} changeRatio={handleRatioChange}></AmountRatio>
          <Space className="mb-3">
            <Text type="secondary" className="!text-xs">
              {tMarket('receive')}:
            </Text>
            {isTokenSuccess ? (
              <Space>
                <Text type="secondary">
                  {utils.decimalPlaces(formatUnits(tokenBalance[1] as bigint, tokenInfo.decimals), 2)}
                </Text>
                <Text type="secondary">{tokenInfo.tokenSymbol} </Text>
              </Space>
            ) : (
              <Space>
                <Text type="secondary">0</Text>
                <Text type="secondary">{tokenInfo.tokenSymbol} </Text>
              </Space>
            )}
          </Space>
          <Slippage setingSlippage={handleSlippageChange}></Slippage>
          <div>
            {address ? (
              <Form.Item label={null}>
                <Button
                  htmlType="submit"
                  type="primary"
                  style={{ width: '100%' }}
                  size="large"
                  disabled={loading || isTokenLoading}
                  loading={loading || isTokenLoading}
                  iconPosition={'end'}
                >
                  {isTokenLoading ? tMarket('exchange') : loading ? tMarket('trading') : tMarket('trade')}
                </Button>
              </Form.Item>
            ) : (
              <Button
                type="primary"
                style={{ width: '100%' }}
                size="large"
                onClick={() => dispatch(openCloseWallet(true))}
              >
                {tCommon('nav.connect')}
              </Button>
            )}
          </div>
        </Form>
      </div>
    </div>
  );
};
export default TradeBuy;
