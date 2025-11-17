'use client';

import { memo, useState } from 'react';
import { Button, Skeleton } from 'antd';
import { useTranslations } from 'next-intl';

import Container from '../common/Container';
import { useTokenData } from './hooks/useTokenData';
import InsideTradeBuy from './insideTrade/InsideTradeBuy';
import IndideTradeSell from './insideTrade/InsideTradeSell';
import OutsideTradeBuy from './outsideTrade/OutsideTradeBuy';
import OutsideTradeSell from './outsideTrade/OutsideTradeSell';

/* const { Text } = Typography; */
const handleSwitchTab = (index: number) => {
  switch (index) {
    case 0:
      return '#26C796';
    case 1:
      return '#FE3F3F';
    default:
      return '';
  }
};
const items = [
  {
    key: 0,
    label: 'buy',
    color: '#26C796'
  },
  {
    key: 1,
    label: 'sell',
    color: ''
  }
];
const TradeExchange = ({ id }: { id: string }) => {
  const { tokenInfo } = useTokenData(id as string);
  // console.log('🚀 ~ TradeExchange ~ tokenInfo:', tokenInfo);
  /* const handleGetTokenInfo = useCallback(async () => {
    const res = await handleTokenInfo(id as string);
    console.log('🚀 ~ handleGetTokenInfo ~ res:', res);
    if (res.code === 200) {
      setTokenInfo(res.data);
    }
  }, [id]); */

  const t = useTranslations('market');
  //  const token = useAppSelector(getToken);
  const [activeKey, setActiveKey] = useState(0);
  const [arrBtn, setArrBtn] = useState(items);
  // const [tokenData, setTokenData] = useState('');
  const handleChangeBtn = (key: number) => {
    console.log(key);
    setActiveKey(key);
    setArrBtn(
      arrBtn.map((item: { key: number; label: string; color: any }) => {
        return {
          ...item,
          color: item.key === key ? handleSwitchTab(key) : ''
        };
      })
    );
  };
  /*  useEffect(() => {
    handleGetTokenInfo();
  }, [handleGetTokenInfo]); */

  return (
    <Container className="mb-5">
      <div className="mb-5 flex justify-between">
        {arrBtn.map((item: { key: number; label: string; color: any }) => {
          return (
            <Button
              size="large"
              style={{ border: 'none', boxShadow: 'none', backgroundColor: item.color, width: '48%' }}
              onClick={() => handleChangeBtn(item.key)}
              key={item.key}
              color={item.color}
              variant="solid"
            >
              {t(item.label)}
            </Button>
          );
        })}
      </div>
      <div>
        {tokenInfo ? (
          <>
            {tokenInfo.launchSuccess ? (
              <>
                {activeKey === 0 ? (
                  <OutsideTradeBuy tokenInfo={tokenInfo}></OutsideTradeBuy>
                ) : (
                  <OutsideTradeSell tokenInfo={tokenInfo}></OutsideTradeSell>
                )}
              </>
            ) : (
              <>
                {activeKey === 0 ? (
                  <InsideTradeBuy tokenInfo={tokenInfo}></InsideTradeBuy>
                ) : (
                  <IndideTradeSell tokenInfo={tokenInfo}></IndideTradeSell>
                )}
              </>
            )}
          </>
        ) : (
          <Skeleton active />
        )}
      </div>
    </Container>
  );
};

export default memo(TradeExchange);
