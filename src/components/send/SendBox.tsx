'use client';

import { useEffect } from 'react';
import { Flex } from 'antd';
import { useTranslations } from 'next-intl';

import { fetchTokenStatus, getToken, getTokenStatus } from '@/store/common';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { getTokenSelf, marketTokenSelf } from '@/store/market';
import { useTheme } from '@/theme/ThemeContext';
import TokenBuy from './TokenBuy';
import TokenDeloy from './TokenDeloy';
import Verify from './Verify';

const handleSendBoxTheme = (theme: string) => {
  if (theme === 'dark') {
    return {
      className: 'rectangle-with-triangle-dark',
      bgColor: '#252525'
    };
  }
  return {
    className: 'rectangle-with-triangle-light',
    bgColor: '#F9F9F9'
  };
};
const SendBox = () => {
  const dispatch = useAppDispatch();
  const { themeMode } = useTheme();
  const t = useTranslations('market');
  const status = useAppSelector(getTokenStatus);
  const tokenSelf = useAppSelector(getTokenSelf);
  const token = useAppSelector(getToken);
  useEffect(() => {
    if (token) {
      dispatch(fetchTokenStatus());
      dispatch(marketTokenSelf());
    }
  }, [dispatch, token]);
  return (
    <div className="m-auto w-10/12">
      <Flex justify="space-around" align="center" className="steps !mb-5">
        <div className="step" style={{ background: status >= 0 ? '#3f7ffe' : handleSendBoxTheme(themeMode).bgColor }}>
          {t('auth')}
        </div>
        <div
          className="step"
          style={{
            background: status >= 1 ? '#3f7ffe' : handleSendBoxTheme(themeMode).bgColor,
            color: status >= 1 ? '#fff' : '#999'
          }}
        >
          {t('deploy')}
        </div>
        <div
          className="step"
          style={{
            background: status >= 3 ? '#3f7ffe' : handleSendBoxTheme(themeMode).bgColor,
            color: status >= 3 ? '#fff' : '#999'
          }}
        >
          {t('pay')}
        </div>
      </Flex>
      {/* {status === 1 && <Verify></Verify>}
      {status === 0 && <TokenDeloy></TokenDeloy>} */}
      {status === 0 && <Verify></Verify>}
      {status === 1 && <TokenDeloy></TokenDeloy>}
      {status >= 2 && tokenSelf ? <TokenBuy tokenSelf={tokenSelf}></TokenBuy> : ''}
    </div>
  );
};
export default SendBox;
