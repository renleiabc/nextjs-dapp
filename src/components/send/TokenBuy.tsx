'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  App,
  Avatar,
  Button,
  Card,
  Flex,
  Form,
  FormProps,
  InputNumber,
  InputNumberProps,
  Space,
  Typography
} from 'antd';
import { useTranslations } from 'next-intl';
import { formatUnits, parseEther } from 'viem';
import { useAccount, useBalance, useReadContract, useWaitForTransactionReceipt, useWriteContract } from 'wagmi';

import utils from '@/plugins/utils';
import { fetchTokenStatus, getTokenStatus } from '@/store/common';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { marketTokenSelf } from '@/store/market';
import { TokenBuyForm, TokenInfo, UseRefParams } from '@/types';
import { applySlippage, parseTxErrorMessage, POllING_INTERVAL } from '@/wallet';
import { baseRouterContaract } from '@/wallet/inside';
import IconSmall from '../common/IconSmall';
import Slippage from '../common/Slippage';

const { routerAddress, abi: routerabi } = baseRouterContaract();

const { Text } = Typography;
const TokenBuy = ({ tokenSelf }: { tokenSelf: TokenInfo }) => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const t = useTranslations('market');
  const tCommon = useTranslations('common');
  const [isBuyStatus, setIsBuyStatus] = useState(0);
  const [amount, setAmount] = useState<string | null>(null);
  const [tokenAmount, setTokenAmount] = useState<string | null>(null);
  const { address } = useAccount();
  const { message } = App.useApp();
  const [slippage, setSlippage] = useState(0.05);
  const [loading, setLoading] = useState(false);
  const status = useAppSelector(getTokenStatus);
  // 用 useRef 来存储定时器ID
  const { current } = useRef<UseRefParams>({ timer: null });
  const {
    data: balance,
    isSuccess: isBalanceSuccess,
    isError: isBalanceError,
    // error: balanceError,
    refetch: refetchBalance
  } = useBalance({
    address
  });
  useEffect(() => {
    if (isBalanceError) {
      message.error(t('getBalanceFail'));
    }
  }, [isBalanceError, message, t]);
  const {
    data: tokenBalance,
    // isError: isTokenError,
    // error: tokenError,
    isSuccess: isTokenSuccess,
    refetch: refetchToken
  } = useReadContract({
    address: routerAddress as `0x${string}`,
    abi: routerabi,
    functionName: 'getTokenAmountOut',
    args: [tokenSelf.tokenAddress, parseEther(amount || '0')],
    query: {
      enabled: false
    }
  });
  /*   useEffect(() => {
    if (isTokenError) {
      message.error(t('exchangeFail'));
    }
  }, [isTokenError, message, t]); */
  useEffect(() => {
    if (isTokenSuccess && amount) {
      const timer = setInterval(() => {
        refetchToken();
      }, 15000);
      return () => clearInterval(timer);
    }
  }, [amount, isTokenSuccess, refetchToken]);
  useEffect(() => {
    if (tokenBalance) {
      setTokenAmount(utils.decimalPlaces(formatUnits(tokenBalance as bigint, tokenSelf.decimals), 2));
    }
  }, [tokenBalance, tokenSelf.decimals]);
  const {
    writeContract,
    data: hash,
    isError: isTradeError,
    error: tradeError
    // isPending: isTradePending
  } = useWriteContract();
  useEffect(() => {
    if (isTradeError) {
      setLoading(false);
      message.error(tCommon(parseTxErrorMessage(tradeError.message)));
    }
  }, [isTradeError, message, tCommon, tradeError]);
  const { isLoading: isTradeHashLoading, isSuccess: isTradeHashSuccess } = useWaitForTransactionReceipt({
    hash
  });
  useEffect(() => {
    if (isTradeHashSuccess) {
      //  message.success(t('tradeSuccess'));
      setLoading(false);
      // form.resetFields();
      dispatch(fetchTokenStatus());
      dispatch(marketTokenSelf());
      refetchBalance();
    }
  }, [dispatch, form, isTradeHashSuccess, refetchBalance]);
  useEffect(() => {
    setLoading(isTradeHashLoading);
  }, [isTradeHashLoading]);
  useEffect(() => {
    dispatch(marketTokenSelf());
  }, [dispatch]);
  const handleImmediately = () => {
    setIsBuyStatus(1);
  };
  const handleAmountChange: InputNumberProps['onChange'] = (value) => {
    console.log('changed', value);
    if (value) {
      console.log('clear');
      setAmount(String(value));
      setTimeout(() => refetchToken(), 1000);
    } else {
      setAmount(null);
    }
  };
  const handleSlippageChange = (value: number) => {
    console.log('changed', value);
    setSlippage(value);
  };
  const onFinishFailed: FormProps<TokenBuyForm>['onFinishFailed'] = (errorInfo) => {
    console.log('🚀 ~ TokenDeloy ~ errorInfo:', errorInfo);
  };
  const onFinish: FormProps<TokenBuyForm>['onFinish'] = (values) => {
    setLoading(true);
    if (isTokenSuccess) {
      writeContract({
        address: routerAddress as `0x${string}`,
        abi: routerabi,
        functionName: 'buyTokens',
        value: parseEther(values.amount || '0'),
        args: [
          tokenSelf.tokenAddress,
          applySlippage(tokenBalance as bigint, slippage), // minTokenAmount: 期望至少得到 1 个 token
          Math.floor(Date.now() / 1000) + 600 // deadline: 当前时间 + 10 分钟
        ] // 函数的参数
      });
    }
  };
  // const handleDeTrade = useDebounce(onFinish, DEBOUNCE_TIME);
  const tokenStatusLoop = useCallback(() => {
    dispatch(fetchTokenStatus());
    setLoading(true);
    const requestInterval = () => {
      dispatch(fetchTokenStatus());
      setLoading(true);
      if (status === 3) {
        setLoading(false);
        setIsBuyStatus(2);
        if (current.timer) {
          clearTimeout(current.timer);
          current.timer = null;
        }
        return;
      }
      if (current.timer) {
        clearTimeout(current.timer);
      }
      current.timer = setTimeout(requestInterval, POllING_INTERVAL);
    };
    // 初始调用
    current.timer = setTimeout(requestInterval, POllING_INTERVAL);
  }, [current, dispatch, status]); // 依赖 token 和 marketData
  useEffect(() => {
    if (isTradeHashSuccess) {
      tokenStatusLoop();
    }
    return () => {
      if (current.timer) {
        clearTimeout(current.timer);
        current.timer = null;
      }
    };
  }, [current, tokenStatusLoop, isTradeHashSuccess, message, t]);
  return (
    <div>
      {tokenSelf && tokenSelf.tradingEnabled ? (
        <div>
          <Flex justify="center" vertical className="text-center">
            <Space direction="vertical" align="center" className="!p-5">
              <Avatar src="/images/success.png" alt="metamask" size={40} />
              <Text> {t('successBuy')}</Text>
            </Space>
          </Flex>
          <Card
            variant="borderless"
            className="!mb-5"
            title={
              <Flex justify="space-between" className="!py-3">
                <Flex align="center">
                  <Space direction="vertical">
                    <Avatar src={tokenSelf.iconUrl} alt="logo" size={40} />
                  </Space>
                  <Space direction="vertical" className="!ml-3">
                    <Text>{tokenSelf.tokenSymbol}</Text>
                    <Text className="!text-xs" copyable={{ text: tokenSelf.tokenAddress }} type="secondary" ellipsis>
                      {utils.shortenText(tokenSelf.tokenAddress)}
                    </Text>
                  </Space>
                </Flex>
                <Flex>
                  {tokenSelf.socialInfo.website && tokenSelf.socialInfo.website.trim() && (
                    <Button
                      href={`${tokenSelf.socialInfo.website}`}
                      target="_blank"
                      type="text"
                      style={{ padding: '0 10px' }}
                    >
                      <IconSmall type="icon-website" size={15} />
                    </Button>
                  )}
                  {tokenSelf.socialInfo.telegramAccountId && tokenSelf.socialInfo.telegramAccountId.trim() && (
                    <Button
                      href={`${tokenSelf.socialInfo.telegramAccountId}`}
                      target="_blank"
                      type="text"
                      style={{ padding: '0 10px' }}
                    >
                      <IconSmall type="icon-tg1" size={15} />
                    </Button>
                  )}
                  {tokenSelf.socialInfo.twitterAccountId && tokenSelf.socialInfo.twitterAccountId.trim() && (
                    <Button
                      href={`${tokenSelf.socialInfo.twitterAccountId}`}
                      target="_blank"
                      type="text"
                      style={{ padding: '0 10px' }}
                    >
                      <IconSmall type="icon-x1" size={15} />
                    </Button>
                  )}
                </Flex>
              </Flex>
            }
          >
            <Flex justify="space-between">
              <Space>
                <Text className="!text-xs" type="secondary">
                  {t('price')}:
                </Text>
                <Text className="!text-xs" type="secondary">
                  $ {utils.decimalAbbreviation(tokenSelf.lastPrice)}
                </Text>
              </Space>
              <Space>
                <Text className="!text-xs" type="secondary">
                  {t('maxSupply')}:
                </Text>
                <Text className="!text-xs" type="secondary">
                  {tokenSelf.totalSupply}
                </Text>
              </Space>
            </Flex>
          </Card>
          <div className="mb-5">
            <Button type="primary" style={{ width: '100%' }}>
              <Link href={`/token/${tokenSelf.id}`} prefetch={false}>
                {t('detail')}
              </Link>
            </Button>
          </div>
        </div>
      ) : (
        <>
          {isBuyStatus === 0 ? (
            <div>
              <Flex justify="center" vertical className="text-center">
                <Space direction="vertical" align="center" className="!p-5">
                  <Avatar src="/images/deploy.png" alt="metamask" size={40} />
                  <Text> {t('successBuy')}</Text>
                </Space>
              </Flex>
              <Card
                variant="borderless"
                className="!mb-5"
                title={
                  <Flex justify="space-between" className="w-full !py-3">
                    <Flex align="center">
                      <Space direction="vertical">
                        <Avatar src={tokenSelf.iconUrl} alt="logo" size={40} />
                      </Space>
                      <Space direction="vertical" className="!ml-3">
                        <Text>{tokenSelf.tokenSymbol}</Text>
                        <Text
                          className="!text-xs"
                          copyable={{ text: tokenSelf.tokenAddress }}
                          type="secondary"
                          ellipsis
                        >
                          {utils.shortenText(tokenSelf.tokenAddress)}
                        </Text>
                      </Space>
                    </Flex>
                    <Flex>
                      {tokenSelf.socialInfo.website && tokenSelf.socialInfo.website.trim() && (
                        <Button
                          href={`${tokenSelf.socialInfo.website}`}
                          target="_blank"
                          type="text"
                          style={{ padding: '0 10px' }}
                        >
                          <IconSmall type="icon-website" size={15} />
                        </Button>
                      )}
                      {tokenSelf.socialInfo.telegramAccountId && tokenSelf.socialInfo.telegramAccountId.trim() && (
                        <Button
                          href={`${tokenSelf.socialInfo.telegramAccountId}`}
                          target="_blank"
                          type="text"
                          style={{ padding: '0 10px' }}
                        >
                          <IconSmall type="icon-tg1" size={15} />
                        </Button>
                      )}
                      {tokenSelf.socialInfo.twitterAccountId && tokenSelf.socialInfo.twitterAccountId.trim() && (
                        <Button
                          href={`${tokenSelf.socialInfo.twitterAccountId}`}
                          target="_blank"
                          type="text"
                          style={{ padding: '0 10px' }}
                        >
                          <IconSmall type="icon-x1" size={15} />
                        </Button>
                      )}
                    </Flex>
                  </Flex>
                }
              >
                <Flex justify="space-between">
                  <Space>
                    <Text className="!text-xs" type="secondary">
                      {t('price')}:
                    </Text>
                    <Text className="!text-xs" type="secondary">
                      $ {tokenSelf.lastPrice}
                    </Text>
                  </Space>
                  <Space>
                    <Text className="!text-xs" type="secondary">
                      {t('maxSupply')}:
                    </Text>
                    <Text className="!text-xs" type="secondary">
                      {tokenSelf.totalSupply}
                    </Text>
                  </Space>
                </Flex>
              </Card>
              <div className="!mb-5 text-center">
                <Text> {t('maxSupplyDes')}</Text>
              </div>
              <div className="mb-5">
                <Button type="primary" style={{ width: '100%' }} onClick={handleImmediately}>
                  {t('immediatelyBuy')}
                </Button>
              </div>
              <div className="!my-5">
                <Button type="default" style={{ width: '100%' }}>
                  <Link href="/" prefetch={false}>
                    {t('later')}
                  </Link>
                </Button>
              </div>
            </div>
          ) : isBuyStatus === 1 ? (
            <div>
              <Flex justify="space-between" align="center" className="!mb-2">
                <Text type="secondary" className="!text-xs">
                  {t('send')}
                </Text>
                <Space>
                  <Text type="secondary" className="!text-xs">
                    {t('number')}:
                  </Text>
                  {isBalanceSuccess ? (
                    <Space>
                      <Text type="secondary">
                        {utils.decimalPlaces(formatUnits(balance.value, balance.decimals), 10)}{' '}
                      </Text>
                      <Text type="secondary">{balance.symbol} </Text>
                    </Space>
                  ) : (
                    <Text type="secondary">0</Text>
                  )}
                </Space>
              </Flex>
              <div className="mb-3">
                <Form
                  noValidate
                  form={form}
                  layout="vertical"
                  name="layout-multiple-horizontal"
                  onFinish={onFinish}
                  onFinishFailed={onFinishFailed}
                  autoComplete="off"
                  disabled={loading}
                >
                  <Form.Item<TokenBuyForm>
                    label={null}
                    name="amount"
                    rules={[
                      {
                        required: true,
                        validator(_, value) {
                          console.log('🚀 ~ validator ~ value:', value);
                          if (!value) {
                            return Promise.reject(new Error(t('numberDes')));
                          } else if (Number(value) < 0.000001) {
                            return Promise.reject(new Error(t('numberDes2')));
                          } else if (
                            isBalanceSuccess &&
                            utils.comparedTo(
                              value,
                              utils.decimalPlaces(formatUnits(balance.value, balance.decimals), 10)
                            )
                          ) {
                            return Promise.reject(new Error(t('numberDes3')));
                          }
                          return Promise.resolve();
                        }
                      }
                    ]}
                  >
                    <InputNumber<string>
                      size="large"
                      type="number"
                      style={{ width: '100%' }}
                      placeholder=""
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
                          <Avatar src="/images/ETH.png" size={25} alt="eth" />
                        </Space>
                      }
                    />
                  </Form.Item>
                  <Flex justify="space-between" align="center" className="!mb-2">
                    <Text type="secondary" className="!text-xs">
                      {t('receiveDes')}
                    </Text>
                  </Flex>
                  <div className="mb-3">
                    <InputNumber<string>
                      size="large"
                      style={{ width: '100%' }}
                      placeholder=""
                      value={tokenAmount}
                      disabled
                      stringMode
                      controls={false}
                      suffix={
                        <Space>
                          <Text className="!text-xs">{tokenSelf.tokenSymbol}</Text>
                          <Avatar src={tokenSelf.iconUrl} size={25} alt="eth" />
                        </Space>
                      }
                    />
                  </div>
                  <Slippage setingSlippage={handleSlippageChange}></Slippage>
                  <div className="mb-5">
                    <Form.Item label={null}>
                      <Button
                        htmlType="submit"
                        type="primary"
                        style={{ width: '100%' }}
                        size="large"
                        disabled={loading}
                        loading={loading}
                        iconPosition={'end'}
                      >
                        {loading ? t('trading') : t('buyConfirm')}
                      </Button>
                    </Form.Item>
                    {/*  <Button type="primary" style={{ width: '100%' }} onClick={handleDeTrade} disabled={isTrading}>
                  {t('buyConfirm')}
                </Button> */}
                  </div>
                </Form>
              </div>
            </div>
          ) : (
            <div>
              <Flex justify="center" vertical className="text-center">
                <Space direction="vertical" align="center" className="!p-5">
                  <Avatar src="/images/success.png" alt="metamask" size={40} />
                  <Text> {t('successDeploy')}</Text>
                </Space>
              </Flex>
              <Card
                variant="borderless"
                className="!mb-5"
                title={
                  <Flex justify="space-between" className="!py-3">
                    <Flex align="center">
                      <Space direction="vertical">
                        <Avatar src={tokenSelf.iconUrl} alt="logo" size={40} />
                      </Space>
                      <Space direction="vertical" className="!ml-3">
                        <Text>{tokenSelf.tokenSymbol}</Text>
                        <Text
                          className="!text-xs"
                          copyable={{ text: tokenSelf.tokenAddress }}
                          type="secondary"
                          ellipsis
                        >
                          {utils.shortenText(tokenSelf.tokenAddress)}
                        </Text>
                      </Space>
                    </Flex>
                    <Flex>
                      {tokenSelf.socialInfo.website && tokenSelf.socialInfo.website.trim() && (
                        <Button
                          href={`${tokenSelf.socialInfo.website}`}
                          target="_blank"
                          type="text"
                          style={{ padding: '0 10px' }}
                        >
                          <IconSmall type="icon-website" size={15} />
                        </Button>
                      )}
                      {tokenSelf.socialInfo.telegramAccountId && tokenSelf.socialInfo.telegramAccountId.trim() && (
                        <Button
                          href={`${tokenSelf.socialInfo.telegramAccountId}`}
                          target="_blank"
                          type="text"
                          style={{ padding: '0 10px' }}
                        >
                          <IconSmall type="icon-tg1" size={15} />
                        </Button>
                      )}
                      {tokenSelf.socialInfo.twitterAccountId && tokenSelf.socialInfo.twitterAccountId.trim() && (
                        <Button
                          href={`${tokenSelf.socialInfo.twitterAccountId}`}
                          target="_blank"
                          type="text"
                          style={{ padding: '0 10px' }}
                        >
                          <IconSmall type="icon-x1" size={15} />
                        </Button>
                      )}
                    </Flex>
                  </Flex>
                }
              >
                <Flex justify="space-between">
                  <Space>
                    <Text className="!text-xs" type="secondary">
                      {t('price')}:
                    </Text>
                    <Text className="!text-xs" type="secondary">
                      $ {utils.decimalAbbreviation(tokenSelf.lastPrice)}
                    </Text>
                  </Space>
                  <Space>
                    <Text className="!text-xs" type="secondary">
                      {t('maxSupply')}:
                    </Text>
                    <Text className="!text-xs" type="secondary">
                      {tokenSelf.totalSupply}
                    </Text>
                  </Space>
                </Flex>
              </Card>
              <div className="mb-5">
                <Button type="primary" style={{ width: '100%' }}>
                  <Link href={`/token/${tokenSelf.id}`} prefetch={false}>
                    {t('detail')}
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TokenBuy;
