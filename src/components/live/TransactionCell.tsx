'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { App, Button, Flex, Image } from 'antd';
import { useTranslations } from 'next-intl';

import copy from '@/assets/images/live/copy.png';
import Container from '@/components/common/Container';
import IconFont from '@/plugins/IconFont';
import { handleTokenMarket } from '@/plugins/request/client/api';
import utils from '@/plugins/utils';
import { TokenMarket } from '@/types/market';
import ShortAddress from './ShortAddress';

// 定义礼物列表组件的 Props 类型
interface TransactionCellProps {
  anchorTokenId: number | null;
}

const TransactionCell: React.FC<TransactionCellProps> = ({ anchorTokenId }) => {
  const { message } = App.useApp();
  const t = useTranslations('live');
  const [tokenMarket, settokenMarket] = useState<TokenMarket | null>(null);

  const getTokenMarket = useCallback(async () => {
    try {
      const res = await handleTokenMarket(String(anchorTokenId));
      if (res.code == 200 && res.data) {
        settokenMarket(res.data);
      }
    } catch (error) {
      console.log('请求目标用户失败：' + error);
    }
  }, [anchorTokenId]);
  const handleCopy = async () => {
    try {
      if (tokenMarket && tokenMarket.tokenAddress) {
        await navigator.clipboard.writeText(tokenMarket.tokenAddress);
        message.success('已复制');
      }
    } catch (err) {
      console.error('复制失败', err);
    }
  };
  useEffect(() => {
    if (anchorTokenId) {
      getTokenMarket();
    }
  }, [getTokenMarket, anchorTokenId]);

  if (!tokenMarket) {
    return null;
  }

  return (
    <Container className="mb-[20px] w-full">
      <Flex align="center" style={{ userSelect: 'none', lineHeight: 1 }}>
        {tokenMarket.iconUrl ? (
          <Flex justify="center" align="center">
            <Image
              src={utils.heicToJpeg(tokenMarket.iconUrl)}
              width={48}
              height={48}
              preview={false}
              alt="."
              style={{ borderRadius: 24 }}
            />
          </Flex>
        ) : null}
        <Flex vertical style={{ marginLeft: 10 }}>
          <Flex align="center" style={{ flexWrap: 'wrap' }}>
            <p style={{ fontSize: 24, marginRight: 10 }}>{tokenMarket.tokenSymbol}</p>
            {tokenMarket.priceChange24h > 0 ? (
              <>
                <Flex align="center" style={{ color: '#26C796', fontWeight: 600, flexWrap: 'wrap' }}>
                  <IconFont type="icon-up" style={{ fontSize: 20 }} />
                  <p>${tokenMarket.lastPrice}</p>
                  <p>(+{tokenMarket.priceChange24h}%)</p>
                </Flex>
              </>
            ) : tokenMarket.priceChange24h < 0 ? (
              <Flex align="center" style={{ color: '#fe3f3f', fontWeight: 600, flexWrap: 'wrap' }}>
                <IconFont type="icon-down" style={{ fontSize: 20 }} />
                <p>${tokenMarket.lastPrice}</p>
                <p>(-{tokenMarket.priceChange24h}%)</p>
              </Flex>
            ) : (
              <Flex align="center" style={{ color: '#666', fontWeight: 600, flexWrap: 'wrap' }}>
                <p>${tokenMarket.lastPrice}</p>
                <p>({tokenMarket.priceChange24h}%)</p>
              </Flex>
            )}
          </Flex>
          <Flex style={{ marginTop: 12, wordBreak: 'break-all' }}>
            <p style={{ color: '#999', fontSize: 12 }}>
              {t('t5')}
              <ShortAddress address={tokenMarket.tokenAddress} />
            </p>
            <Image
              onClick={() => {
                handleCopy();
              }}
              src={copy.src}
              preview={false}
              alt="."
              style={{ width: 12, height: 12, marginLeft: 5, cursor: 'pointer' }}
            />
          </Flex>
        </Flex>
      </Flex>
      <Link href={`/token/${tokenMarket.id}`} target="_blank" prefetch={false}>
        <Button className="w-full" type="primary" style={{ marginTop: 22 }}>
          {t('t6')}
        </Button>
      </Link>
    </Container>
  );
};

export default TransactionCell;
