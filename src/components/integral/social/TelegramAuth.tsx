'use client';

import { useEffect, useState } from 'react';
import { CheckOutlined } from '@ant-design/icons';
import { Button, Flex, Grid, Image, Typography } from 'antd';

import IconSmall from '@/components/common/IconSmall';
import { getTelegramReward, getTelegramVerifyInvite } from '@/plugins/request/client/api';
import { RewardTask } from '@/types';

const { Text } = Typography;
const { useBreakpoint } = Grid;
const TelegramAuth = ({
  item,
  type,
  reload
}: {
  item: RewardTask;
  type: 'group' | 'channel';
  reload: (_id: number) => void;
}) => {
  const screens = useBreakpoint();
  const [animate, setAnimate] = useState(false);
  const [inviteLink, setInviteLink] = useState('');
  useEffect(() => {
    const fetchTelegramVerifyInvite = async () => {
      const res = await getTelegramVerifyInvite(type);
      console.log('🚀 ~ handleGetTelegramVerifyInvite ~ res:', res);
      if (res.code === 200) {
        setInviteLink(res.data.inviteLink);
      }
    };
    fetchTelegramVerifyInvite();
  }, [type]);
  const handleTelegramReward = async () => {
    try {
      const res = await getTelegramReward(type);
      console.log('🚀 ~ handleTelegramReward ~ res:', res);
      if (res.code === 200) {
        console.log('🚀 ~ handleTelegramReward ~ res.data:', res.data);
      }
    } catch (error) {
      console.log('🚀 ~ handleTelegramReward ~ error:', error);
    }
  };
  return (
    <>
      <Button
        type="text"
        disabled={Number(item.finishPoints) > 0 || item.jump === 0}
        href={inviteLink}
        onClick={handleTelegramReward}
        style={{
          padding: '18px',
          height: 'auto',
          width: '100%',
          textAlign: 'left',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <Flex align="center">
          <IconSmall type="icon-tg-primary" size={24} className="mr-4!" />
          {screens.md ? (
            <Text type={Number(item.finishPoints) > 0 ? 'secondary' : undefined}>{item.rewardTaskName} </Text>
          ) : (
            <Text
              type={item.finishStatus ? 'secondary' : undefined}
              style={{ width: 100 }}
              ellipsis={{ tooltip: item.rewardTaskName }}
            >
              {item.rewardTaskName}
            </Text>
          )}
        </Flex>
        <Flex align="center" className="ml-auto">
          <Image src="/images/integral.png" alt="integral" preview={false} width={14} height={14} />
          <Text className="ml-1">+{item.rewardPoints} </Text>
          {item.finishStatus ? (
            <Flex
              className="mr-2.5! ml-8! rounded-full bg-[#3f7ffe] text-white!"
              style={{ width: 20, height: 20 }}
              align="center"
              justify="center"
            >
              <CheckOutlined size={10} />
            </Flex>
          ) : (
            <div
              className="mr-3! ml-8!"
              onClick={(event: { stopPropagation(): unknown; preventDefault: () => void }) => {
                event.preventDefault(); // 阻止默认跳转行为
                event.stopPropagation(); // ✅ 阻止冒泡
                reload(item.id);
                // 先移除，再重新添加
                setAnimate(false);
                setTimeout(() => setAnimate(true), 0);
              }}
            >
              <IconSmall type="icon-reload" size={14} className={`spinner ${animate ? 'animate' : ''}`} />
            </div>
          )}
          <div id="telegram-button"></div>
        </Flex>
      </Button>
    </>
  );
};

export default TelegramAuth;
