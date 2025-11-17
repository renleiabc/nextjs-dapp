'use client';

import { memo, useEffect, useMemo, useState } from 'react';
import { App, Avatar, Button, Form, FormProps, InputNumber, InputNumberProps, Space, Typography } from 'antd';
import { useTranslations } from 'next-intl';
import { formatUnits, parseEther, parseUnits } from 'viem';
import { useAccount, useBalance, useReadContract, useWaitForTransactionReceipt, useWriteContract } from 'wagmi';

import AmountRatio from '@/components/common/AmountRatio';
import Slippage from '@/components/common/Slippage';
import utils from '@/plugins/utils';
import { openCloseWallet } from '@/store/common';
import { useAppDispatch } from '@/store/hooks';
import { TokenBuyForm, TokenInfo, UseReadContractResult } from '@/types';
import { applySlippage, MAX_UINT256, parseTxErrorMessage } from '@/wallet';
import { baseFactoryContaract, baseRouterContaract, otherContractAbi } from '@/wallet/outside';
import pairAbi from '@/wallet/outside/abi/pairAbi.json';

const { Text } = Typography;
const { factoryAddress, abi: factoryAbi } = baseFactoryContaract();
const { routerAddress, abi: routerabi, wethAddress } = baseRouterContaract();
const { erc20TokenAbi } = otherContractAbi();
const MAX_VAL = 0.95;
const TradeSell = ({ tokenInfo }: { tokenInfo: TokenInfo }) => {
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const { writeContractAsync } = useWriteContract();
  const dispatch = useAppDispatch();
  const tCommon = useTranslations('common');
  const tMarket = useTranslations('market');
  const [amount, setAmount] = useState<string | null>(null);
  const [slippage, setSlippage] = useState(2);
  const [hash, setHash] = useState<`0x${string}` | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [amountRatio, setAmountRatio] = useState(0);
  const { address, isConnected } = useAccount();
  const [maxLiquidity, setMaxLiquidity] = useState<[bigint, bigint, number] | null>(null);
  const path = useMemo(() => {
    return [tokenInfo.tokenAddress, wethAddress];
  }, [tokenInfo.tokenAddress]);
  const { data: ethData, isSuccess: isBalanceSuccess } = useBalance({
    address
  });
  const {
    data: tokenBalance,
    // isError: isTokenError,
    // error: tokenError,
    isSuccess: isTokenSuccess,
    refetch: refetchToken
  } = useReadContract({
    address: tokenInfo.tokenAddress as `0x${string}`,
    abi: erc20TokenAbi,
    functionName: 'balanceOf',
    args: [address]
  });
  /* useEffect(() => {
    if (isTokenError) {
      message.error(tMarket('getBalanceFail'));
    }
  }, [isTokenError, message, tMarket]); */
  // exchange ETH amount
  const {
    data: ethAmount,
    isLoading: isEthLoading,
    //  isError: isEthError,
    //  error: ethError,
    isSuccess: isEthSuccess,
    refetch: refetchEth
  } = useReadContract({
    address: routerAddress as `0x${string}`,
    abi: routerabi,
    functionName: 'getAmountsOut',
    args: [parseEther(amount || '0'), path],
    query: {
      enabled: false
    }
  }) as UseReadContractResult<bigint[]>;
  /*   const {
    data: poolinfo,
    isSuccess: isPoolInfoSuccess,
    refetch: poolInfoRefetch
  } = useReadContract({
    address: tokenInfo.tokenPoolAddress as `0x${string}`,
    abi: createPoolAbi,
    functionName: 'getPoolInfo'
  }); */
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
  useEffect(() => {
    if (isGetPairSuccess && amount) {
      const val = pairData as bigint[];
      console.log('🚀 ~ useEffect ~ val:', val);
      console.log('🚀 ~ useEffect ~ val:', formatUnits(val[0], 18), formatUnits(val[1], 18));
      setMaxLiquidity(pairData);
    }
  }, [amount, isGetPairSuccess, pairData]);
  useEffect(() => {
    if (isEthSuccess) {
      refetchEth();
      const timer = setInterval(() => {
        refetchEth();
      }, 15000);
      return () => clearInterval(timer);
    }
  }, [ethAmount, isEthSuccess, refetchEth]);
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
    if (isTradeHashError && amount) {
      setLoading(false);
      setHash(undefined);
      message.error(tCommon(parseTxErrorMessage(tradeHashError.message)));
    }
  }, [amount, tradeHashError, message, tCommon, isTradeHashError]);
  useEffect(() => {
    setLoading(isHashTrading);
  }, [isHashTrading]);
  const {
    writeContract: writeContractAllowance,
    data: hashAllowance,
    isError: isTradeErrorAllowance,
    error: tradeErrorAllowance
    //  isPending: isTradePending
  } = useWriteContract();
  const { isLoading: isTradingAllowance, isSuccess: isTradeSuccessAllowance } = useWaitForTransactionReceipt({
    hash: hashAllowance
  });
  useEffect(() => {
    if (isTradeHashSuccess && amount) {
      message.success(tMarket('tradeSuccess'));
      setAmountRatio(0);
      setLoading(false);
      refetchToken();
      refetchTrade();
      refetchPair();
      setHash(undefined);
      form.resetFields();
    }
  }, [amount, form, isTradeHashSuccess, message, refetchPair, refetchToken, refetchTrade, tMarket]);
  const handleAmountChange: InputNumberProps['onChange'] = (value) => {
    console.log('changed', value);
    setAmountRatio(0);
    if (value) {
      console.log('clear');
      setAmount(String(value));
      setTimeout(() => refetchEth(), 1000);
      setTimeout(() => refetchPair(), 1000);
      // console.log(utils.formatDecimalPlaces(String(value), 0));
    } else {
      setAmount(null);
    }
  };
  const {
    data: allowanceData,
    // isError: isAllowanceError,
    //  error: allowanceError,
    isSuccess: isAllowanceSuccess,
    refetch: allowanceRefetch
  } = useReadContract({
    address: tokenInfo.tokenAddress as `0x${string}`,
    abi: erc20TokenAbi,
    functionName: 'allowance',
    args: [address, routerAddress]
  });
  useEffect(() => {
    if (isTradeSuccessAllowance) {
      setLoading(false);
      message.success(tMarket('authSuccess'));
      allowanceRefetch();
      // form.resetFields();
    }
  }, [allowanceRefetch, form, isTradeSuccessAllowance, message, tMarket]);

  useEffect(() => {
    if (isTradeErrorAllowance) {
      setLoading(false);
      message.error(tCommon(parseTxErrorMessage(tradeErrorAllowance.message)));
    }
  }, [isTradeErrorAllowance, message, tCommon, tradeErrorAllowance]);
  useEffect(() => {
    setLoading(isTradingAllowance);
  }, [isTradingAllowance]);
  const onFinish: FormProps<TokenBuyForm>['onFinish'] = async (values) => {
    if (isAllowanceSuccess) {
      setLoading(true);
      if ((allowanceData as bigint) > parseEther(amount || '0')) {
        try {
          const txhash = await writeContractAsync({
            address: routerAddress as `0x${string}`,
            abi: routerabi,
            functionName: 'swapExactTokensForETHSupportingFeeOnTransferTokens',
            args: [
              parseUnits(values.amount || '0', tokenInfo.decimals),
              applySlippage(ethAmount[1] as bigint, slippage),
              path,
              address,
              Math.floor(Date.now() / 1000) + 600 // deadline: 当前时间 + 10 分钟
            ] // 函数的参数
          });
          setHash(txhash);
        } catch (error: any) {
          setLoading(false);
          setHash(undefined);
          message.error(tCommon(parseTxErrorMessage(error.message)));
        }
      } else {
        writeContractAllowance({
          address: tokenInfo.tokenAddress as `0x${string}`,
          abi: erc20TokenAbi,
          functionName: 'approve',
          args: [routerAddress, MAX_UINT256]
        });
      }
    }
  };
  const handleSlippageChange = (value: number) => {
    console.log('changed', value);
    setSlippage(value);
  };
  const onFinishFailed: FormProps<TokenBuyForm>['onFinishFailed'] = (errorInfo) => {
    console.log('🚀 ~ TokenDeloy ~ errorInfo:', errorInfo);
  };
  // const handleDeTrade = useDebounce(onFinish, DEBOUNCE_TIME);
  const handleRatioChange = (value: number) => {
    console.log('changed', value, isBalanceSuccess);
    setAmountRatio(value);
    if (isTokenSuccess && value) {
      const getAmount = utils.decimalPlaces(formatUnits(tokenBalance as bigint, tokenInfo.decimals), 2);
      if (value === 1) {
        value = MAX_VAL;
      }
      const valRatio = utils.times(getAmount, value);
      setAmount(String(valRatio));
      form.setFieldsValue({ amount: String(valRatio) });
      setTimeout(() => refetchEth(), 1000);
    }
  };
  return (
    <div>
      <Space className="mb-2">
        <Text type="secondary" className="!text-xs">
          {tMarket('number')}:
        </Text>
        {isTokenSuccess ? (
          <Space>
            <Text type="secondary">
              {utils.decimalPlaces(formatUnits(tokenBalance as bigint, tokenInfo.decimals), 2)}{' '}
            </Text>
            <Text type="secondary">{tokenInfo.tokenSymbol} </Text>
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
                  const getAmount = utils.decimalPlaces(formatUnits(tokenBalance as bigint, tokenInfo.decimals), 2);
                  const valRatio = utils.times(getAmount, MAX_VAL);
                  if (!value) {
                    return Promise.reject(new Error(tMarket('numberDes')));
                  } else if (isTokenSuccess && utils.greaterThanZero(value, valRatio)) {
                    return Promise.reject(new Error(tMarket('numberDes3')));
                  } else if (isEthSuccess && isGetPairSuccess && isBalanceSuccess && maxLiquidity) {
                    const tokenVal = utils.decimalPlaces(formatUnits(ethAmount[1] as bigint, ethData.decimals), 10);
                    const max = utils.decimalPlaces(formatUnits(maxLiquidity[0] as bigint, tokenInfo.decimals), 10);
                    if (utils.greaterThanZero(tokenVal, max)) {
                      return Promise.reject(new Error(tMarket('noLiquidity')));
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
                  {tokenInfo ? (
                    <Text className="!text-xs">{tokenInfo.tokenSymbol}</Text>
                  ) : (
                    <Text className="!text-xs">ETH</Text>
                  )}
                  <Avatar src={tokenInfo.iconUrl} size={30} alt={tokenInfo.tokenName} />
                </Space>
              }
            />
          </Form.Item>
          <AmountRatio ratio={amountRatio} changeRatio={handleRatioChange}></AmountRatio>
          <Space className="mb-3">
            <Text type="secondary" className="!text-xs">
              {tMarket('receive')}:
            </Text>
            {isEthSuccess && isBalanceSuccess ? (
              <Space>
                <Text type="secondary">
                  {utils.decimalPlaces(formatUnits(ethAmount[1] as bigint, ethData.decimals), 10)}
                </Text>
                <Text type="secondary">{ethData.symbol} </Text>
              </Space>
            ) : (
              <Space>
                <Text type="secondary" className="!text-xs">
                  0
                </Text>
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
                  disabled={loading || isEthLoading}
                  loading={loading || isEthLoading}
                  iconPosition={'end'}
                >
                  {isEthLoading ? tMarket('exchange') : loading ? tMarket('trading') : tMarket('trade')}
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

export default memo(TradeSell);
