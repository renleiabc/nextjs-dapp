'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { App, Button, Col, Form, FormProps, Input, Row } from 'antd';
import { useTranslations } from 'next-intl';
import { useWaitForTransactionReceipt, useWriteContract } from 'wagmi';

import { fetchAuthUser, fetchTokenStatus, getTokenStatus, getUserInfo } from '@/store/common';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { marketTokenSelf } from '@/store/market';
import { TokenDeloyType, UseRefParams } from '@/types';
import { parseTxErrorMessage, POllING_INTERVAL } from '@/wallet';
import { baseFactoryContaract } from '@/wallet/inside';
import TokenLogo from './TokenLogo';

const { factoryAddress, abi: factoryabi } = baseFactoryContaract();

const TokenDeloy = () => {
  const t = useTranslations('market');
  const dispatch = useAppDispatch();
  const tCommon = useTranslations('common');
  const userInfo = useAppSelector(getUserInfo);
  const [form] = Form.useForm();
  const status = useAppSelector(getTokenStatus);
  // 用 useRef 来存储定时器ID
  const { current } = useRef<UseRefParams>({ timer: null });
  const { message } = App.useApp();
  const [loading, setLoading] = useState(false);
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
  const { isLoading: isTrading, isSuccess: isTradeSuccess } = useWaitForTransactionReceipt({
    hash
  });
  useEffect(() => {
    if (userInfo && userInfo.sysUser.twitterUrl) {
      console.log('🚀 ~ useEffect ~ userInfo:', userInfo);
      form.setFieldsValue({ twitter: userInfo.sysUser.twitterUrl });
    }
  }, [form, userInfo]);
  const tokenStatusLoop = useCallback(() => {
    dispatch(fetchTokenStatus());
    dispatch(marketTokenSelf());
    setLoading(true);
    const requestInterval = () => {
      dispatch(fetchTokenStatus());
      dispatch(marketTokenSelf());
      setLoading(true);
      if (status === 2) {
        setLoading(false);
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
    if (isTradeSuccess) {
      // message.success(t('successDeploy'));
      tokenStatusLoop();
    }
    return () => {
      if (current.timer) {
        clearTimeout(current.timer); // 清除定时器，防止内存泄漏
        current.timer = null; // 清空定时器引用
      }
    };
  }, [current, tokenStatusLoop, isTradeSuccess]);
  const onFinish: FormProps<TokenDeloyType>['onFinish'] = (values) => {
    // setTokenParams(values);
    setLoading(true);
    console.log('Success:', values.logo[0].response.url);
    writeContract({
      address: factoryAddress as `0x${string}`,
      abi: factoryabi,
      functionName: 'createToken',
      args: [values.name, values.symbol, values.description, values.logo[0].response.url, ' ', '', '']
    });
  };

  const onFinishFailed: FormProps<TokenDeloyType>['onFinishFailed'] = (errorInfo) => {
    console.log('🚀 ~ TokenDeloy ~ errorInfo:', errorInfo);
    if (errorInfo.values.logo && errorInfo.values.logo.length) {
      console.log('Failed:', errorInfo.values.logo[0].response.url);
    }
  };
  useEffect(() => {
    dispatch(fetchAuthUser());
  }, [dispatch]);
  // const handleDeTrade = useDebounce(onFinish, DEBOUNCE_TIME);
  return (
    <Form
      layout="vertical"
      name="layout-multiple-horizontal"
      /*  labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      style={{ maxWidth: 600 }} */
      form={form}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      autoComplete="off"
    >
      <Row gutter={20} justify={'space-between'}>
        <Col xs={23} sm={12} md={12}>
          <Form.Item<TokenDeloyType>
            label={t('tokenName')}
            name="name"
            rules={[
              {
                required: true,
                validator(_, value) {
                  console.log('🚀 ~ validator ~ value:', value);
                  const reg = /^[a-zA-Z]+$/;
                  if (!value || value.trim() === '') {
                    return Promise.reject(new Error(t('tokenNameDes2')));
                  } else if (value.length > 12 || value.length < 2) {
                    return Promise.reject(new Error(t('tokenNameDes3')));
                  } else if (!reg.test(value)) {
                    return Promise.reject(new Error(t('tokenNameDes4')));
                  }
                  return Promise.resolve();
                }
              }
            ]}
          >
            <Input placeholder={t('tokenNameDes')} />
          </Form.Item>
          <Form.Item<TokenDeloyType>
            label={t('symbol')}
            name="symbol"
            rules={[
              {
                required: true,
                validator(_, value) {
                  const reg = /^[a-zA-Z]+$/;
                  if (!value || value.trim() === '') {
                    return Promise.reject(new Error(t('symbolDes2')));
                  } else if (value.length > 8 || value.length < 2) {
                    return Promise.reject(new Error(t('symbolDes3')));
                  } else if (!reg.test(value)) {
                    return Promise.reject(new Error(t('symbolDes4')));
                  }
                  return Promise.resolve();
                }
              }
            ]}
          >
            <Input placeholder={t('symbolDes')} />
          </Form.Item>
          <Form.Item<TokenDeloyType>
            name="description"
            label={t('des')}
            rules={[
              {
                required: true,
                validator(_, value) {
                  console.log('🚀 ~ validator ~ value:', value);
                  if (!value || value.trim() === '') {
                    return Promise.reject(new Error(t('desDes2')));
                  } else if (value.length > 100) {
                    return Promise.reject(new Error(t('desDes3')));
                  }
                  return Promise.resolve();
                }
              }
            ]}
          >
            <Input.TextArea placeholder={t('desDes')} rows={4} />
          </Form.Item>
        </Col>
        <Col xs={23} sm={6} md={6}>
          <TokenLogo />
        </Col>
      </Row>
      <Form.Item label={null}>
        <Button
          type="primary"
          htmlType="submit"
          style={{ width: '100%' }}
          disabled={isTrading || loading}
          loading={isTrading || loading}
          iconPosition="end"
        >
          {isTrading || loading ? t('loading') : t('immediatelyDeploy')}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default TokenDeloy;
