'use client';

import { useCallback, useEffect, useState } from 'react';
import { Grid, Tabs } from 'antd';
import { useTranslations } from 'next-intl';

import { handleRankingTop } from '@/plugins/request/client/api';
import utils from '@/plugins/utils';
import { useWebSocket } from '@/plugins/webSocket/useWebSocket';
import { TopList, TopType } from '@/types';
import ListData from './ListTable';
import MListData from './mobile/MListTable';

const { useBreakpoint } = Grid;
const handleMtachLang = (key: string) => {
  switch (key) {
    case '2':
      return 'top';
    case '1':
      return 'news';
    case '3':
      return 'cap';
    case '4':
      return 'list';
    default:
      return 'top';
  }
};
const subcribeTopic = 'realtime:data:marketList';
const TabsList = () => {
  const screens = useBreakpoint();
  const t = useTranslations('market');
  const { send, subscribe } = useWebSocket();
  const [activeKey, setActiveKey] = useState('1');
  const [type, setType] = useState('2');
  const [rankingTop, setRankingTop] = useState<TopList>([]);
  const [loading, setLoading] = useState(false);
  // const ws = useWebSocket();
  const handleTabsChange = (key: string) => {
    setType(() => {
      return key === '1' ? '2' : key === '2' ? '1' : key;
    });
    setActiveKey(key);
  };
  const handleGetRankingTop = useCallback(async () => {
    setLoading(true);
    try {
      const topParams = { type: type as unknown as TopType };
      const res = await handleRankingTop(topParams);
      console.log('🚀 ~ handleGetRankingTop ~ res:', res);
      setLoading(false);
      if (res.code === 200) {
        setRankingTop(res.rows);
      }
    } catch (error) {
      console.log('🚀 ~ handleGetRankingTop ~ error:', error);
      setLoading(false);
    }
  }, [type]);
  useEffect(() => {
    handleGetRankingTop();
  }, [handleGetRankingTop]);
  useEffect(() => {
    send({
      type: 'TOPIC_SUBSCRIBE',
      topics: [subcribeTopic],
      timestamp: Date.now()
    });
    // 处理数据更新的回调函数
    const handleMessage = (payload: { type: string; topic: string; data: any; handleType: string }) => {
      console.log('🚀 ~ handleMessage ~ payload:', payload);
      if (payload.type !== 'DATA_UPDATE' || payload.topic !== subcribeTopic) return;
      const newItem = payload.data;
      console.log('🚀 ~ handleMessage ~ newItem:', newItem);
      setRankingTop((prev) => {
        if (payload.handleType === 'UPDATE') {
          if (prev.length === 0) {
            return [];
          }
          return prev.map((item) =>
            item.tokenPoolAddress === newItem.tokenPoolAddress
              ? {
                  ...item,
                  schedule: newItem.schedule || item.schedule,
                  increaseDecrease: newItem.increaseDecrease || item.increaseDecrease,
                  lastPrice: newItem.lastPrice || item.lastPrice,
                  volume: newItem.volume ? utils.fromPuls(item.volume, newItem.volume) : item.volume,
                  liveStreamRoomId: newItem.liveStreamRoomId
                }
              : item
          );
        }

        if (payload.handleType === 'INSERT' && activeKey === '2') {
          return [newItem, ...prev];
        }

        if (payload.handleType === 'LISTED' && activeKey === '4') {
          return [...prev, newItem];
        }
        return prev;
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
  }, [activeKey, send, subscribe]);
  return (
    <Tabs
      destroyInactiveTabPane
      onChange={handleTabsChange}
      defaultActiveKey={activeKey}
      style={{ border: 'none' }}
      className="tabs-top"
      items={Array.from({ length: 4 }, (_, i) => {
        const id = String(i + 1);
        return {
          label: <span style={{ fontSize: '20px' }}>{t(handleMtachLang(id))}</span>,
          key: id,
          children: screens.md ? (
            <ListData rankingTop={rankingTop} loading={loading} />
          ) : (
            <MListData rankingTop={rankingTop} loading={loading} />
          )
        };
      })}
    />
  );
};
export default TabsList;
