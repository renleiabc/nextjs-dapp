'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Avatar, Button, Flex, Progress, Skeleton, Space, Typography } from 'antd';
import { dispose, init, type Chart } from 'klinecharts';
import { useLocale, useTranslations } from 'next-intl';

import IconFont from '@/plugins/IconFont';
import { handleCandlestickHistory, handleCandlestickNow } from '@/plugins/request/client/api';
import utils from '@/plugins/utils';
import { klineInterval, klineTheme } from '@/theme/klineTheme';
import { useTheme } from '@/theme/ThemeContext';
import { UseRefParams } from '@/types';
import { POllING_INTERVAL } from '@/wallet';
import { useTokenData } from './hooks/useTokenData';

const { Title, Text } = Typography;
const KlineChart = ({ id }: { id: string }) => {
  const { tokenInfo } = useTokenData(id as string);
  const { tokenMarket } = useTokenData(id as string);
  const t = useTranslations('market');
  const locale = useLocale();
  const { themeMode } = useTheme();
  const chartRef = useRef<HTMLDivElement>(null);
  const chart = useRef<Chart>(null);
  const [interval, setInterval] = useState('1m');
  const latestTimestampRef = useRef<number>(0);
  const { current } = useRef<UseRefParams>({ timer: null });
  const handleGetHistory = useCallback(async () => {
    if (!tokenInfo) return;
    const historyParams = { interval: interval, poolAddress: tokenInfo.tokenPoolAddress as string };
    const res = await handleCandlestickHistory(historyParams);
    console.log('🚀 ~ handleGetRankingTop ~ res:', res);
    if (res.code === 200) {
      console.log('🚀 ~ handleGetRankingTop ~ res:', res);
      if (chart.current) {
        const data = utils.klinechartsData(res.data);
        if (res.data.length > 0) {
          latestTimestampRef.current = res.data[res.data.length - 1].time;
        }
        console.log('🚀 ~ handleGetHistory ~ data:', data);
        chart.current.applyNewData(data);
      }
    }
  }, [interval, tokenInfo]);
  useEffect(() => {
    handleGetHistory();
  }, [handleGetHistory]);
  useEffect(() => {
    if (!chartRef.current) return;
    // const chart = init('chart');
    // 初始化图表
    chart.current = init(chartRef.current);
    if (chart.current) {
      // 成交量指标
      chart.current!.createIndicator(
        {
          name: 'VOL',
          styles: {
            bar: {
              upColor: '#26A69A',
              downColor: '#EF5350',
              noChangeColor: '#888888'
            }
          }
        },
        true
      );
      return () => {
        dispose(chart.current!);
      };
    }
  }, []);
  useEffect(() => {
    if (!chart.current) return;
    chart.current.setStyles(klineTheme(themeMode));
    chart.current.setLocale(locale);
  }, [locale, themeMode]);
  // Dynamically setting decimals
  useEffect(() => {
    if (!chart.current) return;
    if (!tokenInfo) return;
    chart.current.setPrecision({
      price: tokenInfo.decimals,
      volume: tokenInfo.decimals
    });
    chart.current.setDecimalFold({
      format: (value) => {
        return utils.decimalAbbreviation(utils.cutZero(`${value}`));
      }
    });
    // MA指标
    chart.current!.createIndicator(
      {
        name: 'MA',
        shortName: '',
        shouldOhlc: true,
        visible: true,
        precision: tokenInfo.decimals,
        // calcParams: [7, 10, 20],
        styles: {
          lines: [{ color: '#FF9600' }, { color: '#9D65C9' }, { color: '#2196F3' }]
        }
      },
      false,
      {
        id: 'candle_pane',
        axis: {
          name: '',
          inside: false,
          createTicks: ({ defaultTicks }) => {
            return defaultTicks.map(({ coord, value, text }) => ({
              coord,
              value,
              text: `${text}`
            }));
          }
        }
      }
    );
  }, [tokenInfo]);
  const fetchDataRecursively = useCallback(() => {
    if (!tokenInfo) return;
    const handleUpdateData = async () => {
      const res = await handleCandlestickNow({
        interval: interval,
        poolAddress: tokenInfo.tokenPoolAddress as string,
        timestamp: String(latestTimestampRef.current)
      });
      if (res.code === 200 && res.data.length > 0) {
        const newBars = utils.klinechartsData(res.data);
        if (chart.current) {
          newBars.forEach((bar) => chart.current!.updateData(bar));
        }
        latestTimestampRef.current = res.data[res.data.length - 1].time;
      }
      current.timer = setTimeout(handleUpdateData, POllING_INTERVAL);
    };
    current.timer = setTimeout(handleUpdateData, POllING_INTERVAL);
  }, [current, interval, tokenInfo]);
  useEffect(() => {
    fetchDataRecursively();
    return () => {
      if (current.timer) {
        clearTimeout(current.timer); // 清除定时器，防止内存泄漏
        current.timer = null; // 清空定时器引用
      }
    };
  }, [current, fetchDataRecursively]);
  return (
    <div className="mb-5">
      <div className="token-info mb-2">
        <Flex gap="middle" align="center" justify="space-between" wrap={true}>
          {tokenInfo && tokenMarket ? (
            <Flex>
              <Link href={`/personal/${tokenInfo.userId}`}>
                <Avatar src={tokenInfo.iconUrl} alt="logo" size={48} />
              </Link>
              <Flex vertical style={{ marginLeft: 20 }}>
                <Flex gap="small" align="center">
                  <Title level={4} style={{ margin: 0 }}>
                    {tokenInfo.tokenSymbol}
                  </Title>
                  {tokenMarket.priceChange24h > 0 ? (
                    <>
                      <IconFont type="icon-up" style={{ fontSize: 20 }} />
                      <Text type="success">
                        $ {utils.decimalAbbreviation(tokenInfo.lastPrice)} ({tokenMarket.priceChange24h}%)
                      </Text>
                    </>
                  ) : tokenMarket.priceChange24h < 0 ? (
                    <>
                      <IconFont type="icon-down" style={{ fontSize: 20 }} />
                      <Text type="danger">
                        $ {utils.decimalAbbreviation(tokenInfo.lastPrice)} ({tokenMarket.priceChange24h}%)
                      </Text>
                    </>
                  ) : (
                    <>
                      <Text style={{ color: '#666' }}>—</Text>
                      <Text style={{ color: '#666' }}>
                        $ {utils.decimalAbbreviation(tokenInfo.lastPrice)}({tokenMarket.priceChange24h}%)
                      </Text>
                    </>
                  )}
                </Flex>
                <Space>
                  <Text type="secondary">{t('contract')}:</Text>
                  <Text type="secondary" ellipsis copyable={{ text: tokenInfo.tokenAddress }}>
                    {utils.shortenText(tokenInfo.tokenAddress)}
                  </Text>
                </Space>
              </Flex>
            </Flex>
          ) : (
            <Skeleton active />
          )}
          {tokenMarket ? (
            <div style={{ width: 180 }}>
              <Flex vertical={false} justify="space-between">
                <Text type="secondary">{t('progress')}</Text>
                <Text type="secondary">{tokenMarket.launchProgressRate ? tokenMarket.launchProgressRate : 0} %</Text>
              </Flex>
              <Progress percent={tokenMarket.launchProgressRate} size="small" showInfo={false} />
            </div>
          ) : (
            <Skeleton active />
          )}
        </Flex>
      </div>
      <Flex>
        {klineInterval.map((item) => (
          <Button
            style={{ margin: '0 10px' }}
            key={item.value}
            type={item.value === interval ? 'primary' : 'text'}
            onClick={() => setInterval(item.value)}
          >
            {item.label}
          </Button>
        ))}
      </Flex>
      <div className="aspect-[3/1] w-full" ref={chartRef}></div>
    </div>
  );
};

export default KlineChart;
