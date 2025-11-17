'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Avatar, Button, Dropdown, Flex, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import utils from '@/plugins/utils';
import { fetchTokenStatus, getToken, getTokenStatus } from '@/store/common';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { getTokenSelf, marketTokenSelf } from '@/store/market';

const { Text } = Typography;
const SendToken = ({ width = 'auto' }: { width?: string }) => {
  const dispatch = useAppDispatch();
  const token = useAppSelector(getToken);
  const t = useTranslations('common');
  const tMarket = useTranslations('market');
  const tokenSelf = useAppSelector(getTokenSelf);
  const status = useAppSelector(getTokenStatus);
  console.log('🚀 ~ SendToken ~ status:', status);
  const [tokenData, setTokenData] = useState('');
  useEffect(() => {
    if (token) {
      setTokenData(token as string);
      dispatch(fetchTokenStatus());
      dispatch(marketTokenSelf());
    }
  }, [dispatch, token]);

  return (
    <>
      {tokenData ? (
        <>
          {status <= 1 ? (
            <Button type="primary" style={{ backgroundColor: '#FE3F3F', width }}>
              <Link href="/send" prefetch={false}>
                {t('nav.send')}
              </Link>
            </Button>
          ) : status === 2 ? (
            <Button type="primary" style={{ backgroundColor: '#FF9500', width }}>
              <Link href="/send" prefetch={false}>
                {t('nav.buy')}
              </Link>
            </Button>
          ) : status === 3 && tokenSelf ? (
            <Dropdown
              placement="bottomLeft"
              arrow={true}
              overlayStyle={{
                borderRadius: '8px',
                padding: '10px 20px',
                background: "url('/images/myToken.png') no-repeat",
                backgroundSize: 'cover'
              }}
              dropdownRender={() => (
                <div>
                  <Flex align="center" vertical={false}>
                    <Avatar src={tokenSelf.iconUrl} alt="logo" size={40} />
                    <Flex vertical className="!ml-2">
                      <Text className="!text-white">{tokenSelf.tokenSymbol}</Text>
                      <Flex vertical={false} align="center">
                        <Text className="!text-white">${utils.decimalAbbreviation(tokenSelf.lastPrice)}</Text>
                        <Text className="mr-1 ml-12 !text-white">{tMarket('marketValue')}:</Text>
                        <Text className="!text-white">${utils.formatNumber(tokenSelf.marketCap)}</Text>
                      </Flex>
                    </Flex>
                  </Flex>
                </div>
              )}
            >
              <Button type="primary" style={{ width }}>
                <Link href={`/token/${tokenSelf.id}`} prefetch={false}>
                  {t('nav.token')}
                </Link>
              </Button>
            </Dropdown>
          ) : (
            ''
          )}
        </>
      ) : (
        ''
      )}
    </>
  );
};

export default SendToken;
