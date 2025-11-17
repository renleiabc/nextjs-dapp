'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Flex, Image, Popover } from 'antd';
import { useTranslations } from 'next-intl';

import icon_gift from '@/assets/images/live/gift.png';
import recharge from '@/assets/images/live/recharge.png';
import RechargeCell from '@/components/live/RechargeCell';
import { handleBalanceCoin, handleGiftList, handleSendGift } from '@/plugins/request/client/live';
import { useTheme } from '@/theme/ThemeContext';
import { GiftInfo } from '@/types/live';

// 定义礼物列表组件的 Props 类型
interface OutRoomListProps {
  roomId: string;
}
let globalGiftCount: number = 0;

const GifListCell: React.FC<OutRoomListProps> = ({ roomId }) => {
  const { themeMode } = useTheme();
  const sendTimerRef = useRef<NodeJS.Timeout | null>(null);
  const giftIdRef = useRef<number | null>(null);
  const t = useTranslations('live');
  const [giftList, setGiftList] = useState<GiftInfo[]>([]);
  const [coinBalance, setCoinBalance] = useState<number>(0);
  const [currentGift, setCurrentGift] = useState<number>(-1);
  const [currentGiftMore, setCurrentGiftMore] = useState<number>(-1);
  const [showGiftMore, setShowGiftMore] = useState<boolean>(false);
  const [showRecharge, setShowRecharge] = useState<boolean>(false);

  const getBalanceCoin = useCallback(async () => {
    try {
      const res = await handleBalanceCoin();
      if (res.code == 200) {
        setCoinBalance(res.data);
      }
    } catch (error) {
      // console.log(error);
    }
  }, []);

  const getGiftList = useCallback(async () => {
    try {
      const res = await handleGiftList();
      if (res.code == 200) {
        setGiftList(res.data);
      }
    } catch (error) {
      // console.log(error);
    }
  }, []);

  useEffect(() => {
    getBalanceCoin();
    getGiftList();
  }, [getGiftList, getBalanceCoin]);

  const giftItem = (
    isPopover: boolean,
    cG: number,
    enter: (id: number) => void,
    leave: () => void,
    onClick: (item: GiftInfo) => void
  ) => {
    if (!Array.isArray(giftList)) return null; // 提前返回

    return giftList.map((item) => {
      const isActive = cG === item.id;
      let bgStyle = {};
      if (isActive) {
        if (isPopover) {
          if (themeMode === 'dark') {
            bgStyle = {
              borderRadius: 8,
              background: '#1E1E1E',
              backdropFilter: 'blur(4px)',
              boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.25)'
            };
          } else {
            bgStyle = {
              borderRadius: 8,
              background: '#F9F9F9',
              backdropFilter: 'blur(4px)',
              boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.10)'
            };
          }
        } else {
          bgStyle = {
            backgroundColor: 'rgba(255, 255, 255, 0.20)',
            backdropFilter: 'blur(4px)',
            borderRadius: 8
          };
        }
      }
      let ct = { color: '#fff' };
      if (isPopover) {
        if (themeMode === 'dark') {
          ct = { color: '#fff' };
        } else {
          ct = { color: '#333' };
        }
      }

      return (
        <Flex
          key={item.id} // 最好用item.id而不是index
          onMouseEnter={() => enter(item.id)}
          onMouseLeave={() => leave()}
          vertical
          justify="center"
          align="center"
          style={{
            width: 110,
            flexShrink: 0,
            position: 'relative',
            height: 108,
            ...bgStyle
          }}
        >
          <Image style={{ width: 40, height: 40 }} alt="gift icon" preview={false} src={item.giftIconMini} />

          <p
            style={{
              ...ct,
              fontSize: 12,
              height: 25,
              lineHeight: 1,
              textAlign: 'center',
              marginTop: 6
            }}
          >
            {isActive ? `${item.coin}C` : item.giftName}
          </p>

          <p style={{ color: '#ccc', fontSize: 10, marginTop: 2, lineHeight: 1 }}>{item.coin} C</p>

          {isActive && (
            <Flex
              onClick={() => onClick(item)}
              justify="center"
              align="center"
              style={{
                width: '100%',
                height: 30,
                borderRadius: '0px 0px 8px 8px',
                background: '#FE3F3F',
                position: 'absolute',
                bottom: 0,
                cursor: 'pointer',
                userSelect: 'none'
              }}
            >
              <p style={{ color: '#fff' }}>{t('t20')}</p>
            </Flex>
          )}
        </Flex>
      );
    });
  };
  const sendGiftMessage = async (item: GiftInfo, count: number) => {
    try {
      const res = await handleSendGift({
        roomId: roomId, // 房间ID，格式为"数字_数字"
        giftId: item.id, // 礼物ID
        count: count
      });
      if (res.code == 200) {
      }
    } catch (error) {
      console.log('发送礼物失败！', error);
    }
  };
  const onClickGift = (item: GiftInfo) => {
    if (giftIdRef.current && giftIdRef.current !== item.id) {
      return;
    }
    giftIdRef.current = item.id;
    globalGiftCount += 1;
    if (sendTimerRef.current) clearTimeout(sendTimerRef.current);
    sendTimerRef.current = setTimeout(() => {
      setShowGiftMore(false);
      sendGiftMessage(item, globalGiftCount);
      if (sendTimerRef.current) clearTimeout(sendTimerRef.current);
      giftIdRef.current = null;
      globalGiftCount = 0;
      getBalanceCoin();
    }, 500);
  };

  const content = (
    <Flex vertical style={{ userSelect: 'none', width: 420, boxSizing: 'border-box', zIndex: 2, maxHeight: 450 }}>
      <Flex justify="space-between" align="center" style={{ height: 50, padding: '0px 20px' }}>
        <div>{t('t15')}</div>
        <div style={{ color: '#999' }}>
          {t('t16')}C：{coinBalance}C
        </div>
      </Flex>
      <div style={{ backgroundColor: themeMode === 'dark' ? '#333333' : '#ededed', height: 1, width: '100%' }} />
      <Flex
        wrap="wrap"
        justify="space-between"
        style={{ width: '100%', paddingLeft: 10, paddingBottom: 10, paddingTop: 10, overflow: 'auto' }}
      >
        {giftItem(
          true,
          currentGiftMore,
          (id) => {
            setCurrentGiftMore(id);
          },
          () => {
            setCurrentGiftMore(-1);
          },
          (item) => {
            onClickGift(item);
          }
        )}
      </Flex>
    </Flex>
  );

  const styleContainer: React.CSSProperties = {
    height: '108px',
    width: '100%',
    boxSizing: 'border-box',
    userSelect: 'none',
    paddingLeft: 20,
    paddingRight: 20
  };
  const styleDiv: React.CSSProperties = {
    display: 'flex',
    height: '100%',
    alignItems: 'center',
    maxWidth: 'calc(100% - 110px)',
    position: 'relative'
  };
  const styleBg: React.CSSProperties = {
    position: 'absolute',
    height: '100px',
    width: '100%',
    borderRadius: 12,
    background: 'rgba(255, 255, 255, 0.20)'
  };
  if (!giftList || !Array.isArray(giftList) || giftList.length <= 0) {
    return null;
  }
  return (
    <Flex align="center" justify="center" style={styleContainer}>
      <div style={styleDiv}>
        <div style={styleBg} />
        <Flex
          flex={1}
          align="center"
          className="custom-scrollbar"
          style={{
            overflowX: 'auto',
            overflowY: 'hidden',
            width: '100%',
            height: '100%',
            zIndex: 1
          }}
        >
          {giftItem(
            false,
            currentGift,
            (id) => {
              setCurrentGift(id);
            },
            () => {
              setCurrentGift(-1);
            },
            (item) => {
              onClickGift(item);
            }
          )}
        </Flex>
        <div style={{ height: 36, width: 1, backgroundColor: '#4a4343' }} />
        <Popover
          content={content}
          onOpenChange={(open) => {
            setShowGiftMore(open);
            if (open) {
              getBalanceCoin();
            }
          }}
          open={showGiftMore}
          trigger={['hover', 'click']}
          title=""
          styles={{ body: { padding: 0 } }}
        >
          <Flex
            justify="center"
            align="center"
            vertical
            style={{ width: 100, flexShrink: 0, cursor: 'pointer', zIndex: 1 }}
          >
            <Image style={{ width: 22, height: 22 }} alt="." preview={false} src={icon_gift.src} />
            <div style={{ color: '#ccc', fontSize: 12, marginTop: 17 }}>
              {t('t17')}
              {' >'}
            </div>
          </Flex>
        </Popover>
      </div>
      <Popover
        content={<RechargeCell />}
        destroyTooltipOnHide={true}
        onOpenChange={setShowRecharge}
        open={showRecharge}
        trigger={['click']}
        title=""
        styles={{ body: { padding: 0 } }}
      >
        <Flex
          justify="center"
          align="center"
          vertical
          style={{
            ...styleBg,
            position: 'relative',
            width: 100,
            flexShrink: 0,
            cursor: 'pointer',
            zIndex: 1,
            marginLeft: 10
          }}
        >
          <Image style={{ width: 30, height: 30 }} alt="." preview={false} src={recharge.src} />
          <div style={{ color: '#ccc', fontSize: 12, marginTop: 17 }}>
            {t('t25')}
            {' >'}
          </div>
        </Flex>
      </Popover>
    </Flex>
  );
};

export default GifListCell;
