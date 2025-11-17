'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckOutlined } from '@ant-design/icons';
import { Button, Flex, Grid, Image, Typography } from 'antd';

import IconSmall from '@/components/common/IconSmall';
import { handleDiscordOauthUrl, handleOauthJoinDiscord } from '@/plugins/request/client/api';
import { RewardTask } from '@/types';

const { Text } = Typography;
const { useBreakpoint } = Grid;
const DiscordAuth = ({ item, id, reload }: { item: RewardTask; id: string; reload: (_id: number) => void }) => {
  const screens = useBreakpoint();
  const [discordAuth, setDiscordAuth] = useState('');
  const router = useRouter();
  const [animate, setAnimate] = useState(false);
  const searchParams = useSearchParams();
  console.log('🚀 ~ XVerify ~ searchParams:', searchParams);
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const handleGetDiscord = useCallback(async () => {
    const res = await handleDiscordOauthUrl();
    console.log('🚀 ~ handleGetDiscord ~ res:', res);
    if (res.code === 200) {
      setDiscordAuth(res.data);
    }
  }, []);
  useEffect(() => {
    handleGetDiscord();
  }, [handleGetDiscord]);
  const handleOauthAccessToken = useCallback(async () => {
    if (code && state) {
      const res = await handleOauthJoinDiscord({ code: code, state: state });
      console.log('🚀 ~ handleOauthAccessToken ~ res:', res);
      if (res.code === 200) {
        // window.location.href = `${window.location.origin}/integral/4`;
        router.push(`/integral/${id}`);
      }
    }
  }, [code, state, router, id]);
  useEffect(() => {
    handleOauthAccessToken();
  }, [handleOauthAccessToken]);
  return (
    <Button
      id="telegram-button"
      type="text"
      href={discordAuth}
      disabled={Number(item.finishPoints) > 0 || item.jump === 0 || !discordAuth}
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
        <IconSmall type="icon-dis-primary" size={24} className="mr-4!" />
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
      <Flex align="center">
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
            onClick={(event: { preventDefault: () => void }) => {
              event.preventDefault(); // 阻止默认跳转行为
              reload(item.id);
              // 先移除，再重新添加
              setAnimate(false);
              setTimeout(() => setAnimate(true), 0);
            }}
          >
            <IconSmall type="icon-reload" size={14} className={`spinner ${animate ? 'animate' : ''}`} />
          </div>
        )}
      </Flex>
    </Button>
  );
};

export default DiscordAuth;
