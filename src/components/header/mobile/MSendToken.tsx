'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Avatar, Button, Dropdown, Flex, Modal, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import utils from '@/plugins/utils';
import { fetchTokenStatus, getToken, getTokenStatus } from '@/store/common';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { getTokenSelf, marketTokenSelf } from '@/store/market';

const { Text, Title } = Typography;
const MSendToken = ({ width = 'auto' }: { width?: string }) => {
  const dispatch = useAppDispatch();
  const token = useAppSelector(getToken);
  const t = useTranslations('common');
  const [isModalOpen, setIsModalOpen] = useState(false);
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
            <Button
              type="primary"
              style={{ backgroundColor: '#FE3F3F', width, fontSize: 14 }}
              onClick={() => setIsModalOpen(true)}
            >
              {t('nav.send')}
            </Button>
          ) : status === 2 ? (
            <Button
              type="primary"
              style={{ backgroundColor: '#FF9500', width, fontSize: 14 }}
              onClick={() => setIsModalOpen(true)}
            >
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
                <Flex
                  align="center"
                  vertical={false}
                  onClick={() => {
                    window.location.href = `/token/${tokenSelf.id}`;
                  }}
                >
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
              )}
            >
              <Button type="primary" style={{ width, fontSize: 14 }}>
                {t('nav.token')}
              </Button>
            </Dropdown>
          ) : (
            ''
          )}
        </>
      ) : (
        ''
      )}
      <Modal
        centered
        title=""
        open={isModalOpen}
        footer={null}
        closable={false}
        className={
          'modal-launch w-full rounded-[30px] bg-[url(/images/model/bg-lunch.png)] bg-cover bg-center bg-no-repeat'
        }
        width={314}
        height={314}
        zIndex={1000}
      >
        <Flex justify="space-between" align="center" vertical className="!h-[314px]">
          <Flex align="center" vertical>
            <Title className="!mb-5" level={2} style={{ color: '#3F7FFE' }}>
              {t('nav.send')}
            </Title>
            <Text className="ml-2" style={{ textAlign: 'center', color: '#666', wordBreak: 'break-all', fontSize: 12 }}>
              {t('other.onlyApp')}
            </Text>
          </Flex>
          <Button
            type="primary"
            style={{
              color: '#fff',
              border: 'none',
              borderRadius: 45,
              width: '150px',
              height: '40px',
              marginBottom: '50px'
            }}
            onClick={() => setIsModalOpen(false)}
          >
            {t('tip.know')}
          </Button>
        </Flex>
      </Modal>
    </>
  );
};

export default MSendToken;
