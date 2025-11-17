'use client';

import { memo, useEffect, useState } from 'react';
import { Avatar, Button, Typography } from 'antd';
import { useTranslations } from 'next-intl';
import Marquee from 'react-fast-marquee';

import { getTokenDynamic } from '@/plugins/request/client/api';
import utils from '@/plugins/utils';
import { useWebSocket } from '@/plugins/webSocket/useWebSocket';
import { TokenDynamic } from '@/types';

const { Text } = Typography;
const subcribeTopic = 'realtime:data:token:dynamic';
const FastMarquee = () => {
  const t = useTranslations('market');
  const { send, subscribe } = useWebSocket();
  const [tokenDynamic, setTokenDynamic] = useState<TokenDynamic[]>([]);
  useEffect(() => {
    const fetchGetTokenDynamic = async () => {
      const res = await getTokenDynamic();
      console.log('🚀 ~ handleGetTokenDynamic ~ res:', res);
      if (res.code === 200) {
        setTokenDynamic(res.data);
      }
    };
    fetchGetTokenDynamic();
  }, []);

  useEffect(() => {
    send({
      type: 'TOPIC_SUBSCRIBE',
      topics: [subcribeTopic],
      timestamp: Date.now()
    });
    const handleMessage = (payload: { type: string; topic: string; data: any }) => {
      if (payload.type !== 'DATA_UPDATE' || payload.topic !== subcribeTopic) return;
      const item = payload.data;
      console.log('🚀 ~ handleMessage ~ item:', item);
      setTokenDynamic((prev) => {
        const updated = prev.length < 10 ? [...prev, item] : [...prev.slice(1), item];
        const result = utils.handleReduce(updated, 'id');
        console.log('🚀 ~ setTokenDynamic ~ result:', result);
        return [...result];
      });
    };
    // 接收数据
    const unsubscribe = subscribe(subcribeTopic, handleMessage);
    return () => {
      send({
        type: 'TOPIC_UNSUBSCRIBE',
        topics: [subcribeTopic],
        timestamp: Date.now()
      });
      unsubscribe();
    };
  }, [send, subscribe]);
  return (
    <div className="mt-5 mb-5">
      {tokenDynamic.length ? (
        <Marquee pauseOnHover={true} autoFill speed={150}>
          {tokenDynamic.map((item: TokenDynamic) => {
            return (
              <>
                {item.handleType === 'LISTED' ? (
                  <Button
                    className="mx-2"
                    href={`/token/${item.tokenId}`}
                    type="primary"
                    style={{ height: '40px' }}
                    key={item.id}
                  >
                    <Avatar src={`${item.avatarUrl}?imageMogr2/format/webp/quality/60`} alt="logo" size={24} />
                    <Text className="!text-white">{item.tokenSymbol}</Text>
                    <Text className="!text-white">{t('tokenLaunchSuccess')}</Text>
                  </Button>
                ) : item.handleType === 'BUY' ? (
                  <Button
                    className="mx-2"
                    type="primary"
                    href={`/token/${item.tokenId}`}
                    style={{ height: '40px', backgroundColor: '#26C796' }}
                    key={item.id}
                  >
                    {/* 绿色是买入代币 */}
                    <Avatar src={`${item.avatarUrl}?imageMogr2/format/webp/quality/60`} alt="logo" size={24} />
                    <Text className="!text-white">{item.walletAddress.slice(-6)}</Text>
                    <Text className="!text-white">{t('buyDes')}</Text>
                    <Text className="!text-white">
                      {utils.decimalAbbreviation(utils.decimalPlaces(item.volume, 10))}
                    </Text>
                    <Avatar src={`${item.avatarUrl}?imageMogr2/format/webp/quality/60`} alt="logo" size={24} />
                    <Text className="!text-white">{item.tokenSymbol}</Text>
                  </Button>
                ) : (
                  <Button
                    className="mx-2"
                    href={`/token/${item.tokenId}`}
                    type="primary"
                    style={{ height: '40px', backgroundColor: '#FE3F3F' }}
                    key={item.id}
                  >
                    {/* 红色是卖出代币 */}
                    <Avatar src={`${item.avatarUrl}?imageMogr2/format/webp/quality/60`} alt="logo" size={24} />
                    <Text className="!text-white">{item.walletAddress.slice(-6)}</Text>
                    <Text className="!text-white">{t('sellDes')}</Text>
                    <Text className="!text-white">
                      {utils.decimalAbbreviation(utils.decimalPlaces(item.volume, 10))}
                    </Text>
                    <Avatar src={`${item.avatarUrl}?imageMogr2/format/webp/quality/60`} alt="logo" size={24} />
                    <Text className="!text-white">{item.tokenSymbol}</Text>
                  </Button>
                )}
              </>
            );
          })}
        </Marquee>
      ) : (
        ''
      )}
    </div>
  );
};

export default memo(FastMarquee);
