'use client';

import { useCallback, useEffect, useState } from 'react';
import { Flex, Image, InputNumber, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import recharge from '@/assets/images/live/recharge.png';
import { handleBalanceCoin, handleRechargeConfig } from '@/plugins/request/client/live';
import { useTheme } from '@/theme/ThemeContext';
import { RechargeConfig } from '@/types/live';
import UsdtTransfer from './UsdtTransfer';

const { Text } = Typography;
const RechargeCell: React.FC = () => {
  const { themeMode } = useTheme();
  const t = useTranslations('live');
  const [rechargeConfig, setRechargeConfig] = useState<RechargeConfig | null>(null);
  const [coinBalance, setCoinBalance] = useState<number>(0);
  const [currentRecharge, setCurrentRecharge] = useState<number>(0);
  const [currentRechargeIndex, setCurrentRechargeIndex] = useState<number>(0);
  const getBalanceCoin = useCallback(async () => {
    try {
      const res = await handleBalanceCoin();
      if (res.code == 200) {
        setCoinBalance(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  }, []);

  const getRechargeList = useCallback(async () => {
    try {
      const res = await handleRechargeConfig();
      if (res.code == 200 && res.data) {
        res.data.defaultAmounts.push(0);
        setRechargeConfig(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  }, []);

  useEffect(() => {
    if (rechargeConfig) {
      setCurrentRecharge(rechargeConfig.defaultAmounts[0]);
      setCurrentRechargeIndex(0);
    }
  }, [rechargeConfig]);

  useEffect(() => {
    getBalanceCoin();
    getRechargeList();
  }, [getRechargeList, getBalanceCoin]);

  return (
    <Flex vertical style={{ userSelect: 'none', width: 516, boxSizing: 'border-box', padding: 20, zIndex: 2 }}>
      <Flex align="center" style={{ marginBottom: 16 }}>
        <Image style={{ width: 20, height: 20 }} alt="." preview={false} src={recharge.src} />
        <div style={{ color: '#999', marginLeft: 4 }}>
          {t('t24')}：{coinBalance}C
        </div>
      </Flex>
      <div style={{ backgroundColor: themeMode === 'dark' ? '#333333' : '#ededed', height: 1, width: '100%' }} />
      <Flex
        wrap="wrap"
        style={{
          width: '100%',
          columnGap: 12,
          rowGap: 20,
          marginTop: 16,
          marginBottom: 30,
          overflow: 'auto'
        }}
      >
        {rechargeConfig &&
          rechargeConfig.defaultAmounts.map((item, i) => {
            const c = item * Number(rechargeConfig.rechargeRate);
            const isActive = currentRechargeIndex === i;
            let bg = { backgroundColor: themeMode === 'dark' ? '#161616' : '#FAFAFA', border: 'none' };
            if (isActive) {
              bg = { backgroundColor: themeMode === 'dark' ? '#2E3748' : '#F1F5F9', border: '1px solid #3F7FFE' };
            }
            return (
              <Flex
                key={i}
                vertical
                onClick={() => {
                  if (i != currentRechargeIndex) {
                    setCurrentRecharge(item);
                    setCurrentRechargeIndex(i);
                  }
                }}
                justify="center"
                align="center"
                style={{ borderRadius: 12, width: 110, height: 68, ...bg, cursor: 'pointer' }}
              >
                {item == 0 ? (
                  isActive ? (
                    <InputNumber
                      controls={false}
                      style={{ border: 'none' }}
                      onChange={(value) => {
                        const numValue = Number(value);
                        if (!Number.isNaN(numValue) && numValue > 10000) {
                          setCurrentRecharge(10000);
                        } else {
                          setCurrentRecharge(Number.isNaN(numValue) ? 0 : numValue);
                        }
                      }}
                      min={10}
                      max={10000}
                      placeholder="10U-10000U"
                      onBeforeInput={(e) => {
                        const inputEvent = e.nativeEvent as InputEvent;
                        const currentValue = e.currentTarget.value;
                        const newChar = inputEvent.data || '';

                        // Prevent non-digit input
                        if (!/^\d*$/.test(newChar)) {
                          e.preventDefault();
                          return;
                        }

                        // Prevent input if the new value would exceed 10000
                        const potentialNewValue = currentValue + newChar;
                        if (potentialNewValue && Number(potentialNewValue) > 10000) {
                          e.preventDefault();
                        }
                      }}
                    />
                  ) : (
                    <Text style={{ padding: '0 10px' }}>{t('t27')}</Text>
                  )
                ) : (
                  <>
                    <div style={{ fontSize: 16, fontWeight: 500, lineHeight: 'normal' }}>{c}c</div>
                    <div style={{ fontSize: 12, fontWeight: 400, lineHeight: 'normal', marginTop: 6 }}>{item}U</div>
                  </>
                )}
              </Flex>
            );
          })}
      </Flex>
      <UsdtTransfer
        rechargeConfig={rechargeConfig}
        currentRecharge={currentRecharge}
        onRechargeSuccess={() => {
          getBalanceCoin();
        }}
      />
    </Flex>
  );
};

export default RechargeCell;
