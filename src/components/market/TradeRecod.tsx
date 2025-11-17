'use client';

import { useEffect, useState } from 'react';
import { Flex, Tabs } from 'antd';
import { useTranslations } from 'next-intl';

import LoginTip from '@/components/common/LoginTip';
import { getToken } from '@/store/common';
import { useAppSelector } from '@/store/hooks';
import { useTokenData } from './hooks/useTokenData';
import TolderTable from './TolderTable';
import TradeTable from './TradeTable';

const handleMtachLang = (key: string) => {
  switch (key) {
    case '1':
      return 'record';
    case '2':
      return 'myTrade';
    case '3':
      return 'hold';
    default:
      return 'record';
  }
};
const TradeRecod = ({ id }: { id: string }) => {
  const t = useTranslations('market');
  const token = useAppSelector(getToken);
  const { tradeRecord, tradeMineRecord, tokenInfo } = useTokenData(id as string);
  // console.log('🚀 ~ TradeRecod ~ tradeRecord:', tradeRecord);
  const [activeKey, setActiveKey] = useState('1');
  const [tokenData, setTokenData] = useState<string | null>(null);
  useEffect(() => {
    if (token) {
      setTokenData(token);
    }
  }, [token]);
  const handleTabsChange = (key: string) => {
    setActiveKey(key);
  };
  return (
    <Tabs
      onChange={handleTabsChange}
      defaultActiveKey={activeKey}
      style={{ border: 'none' }}
      items={Array.from({ length: 3 }, (_, i) => {
        const id = String(i + 1);
        let children = tradeRecord ? <TradeTable tokenTrade={tradeRecord} /> : '';
        if (activeKey === '2') {
          if (tokenData) {
            children = tradeMineRecord ? <TradeTable tokenTrade={tradeMineRecord} /> : <LoginTip></LoginTip>;
          } else {
            children = (
              <Flex align="center" justify="center">
                <LoginTip></LoginTip>
              </Flex>
            );
          }
        } else if (activeKey === '3') {
          children = tokenInfo ? <TolderTable tokenAddress={tokenInfo.tokenAddress} /> : '';
        }
        return {
          label: t(handleMtachLang(id)),
          key: id,
          children: children
        };
      })}
    />
  );
};
export default TradeRecod;
