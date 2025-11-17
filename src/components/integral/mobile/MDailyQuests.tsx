'use client';

import { useCallback, useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { CheckOutlined } from '@ant-design/icons';
import { Button, Card, Flex, Image, Skeleton, Space, Typography } from 'antd';

import IconSmall from '@/components/common/IconSmall';
import { handleAuthCallback, handleRewardTaskFinishStatus, handleRewardTaskList } from '@/plugins/request/client/api';
import utils from '@/plugins/utils';
import { getUserInfo } from '@/store/common';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchOauthInfos, fetchScoreLevel } from '@/store/integral';
import { useTheme } from '@/theme/ThemeContext';
import { RewardTask, VerifyType } from '@/types';
import DiscordAuth from '../social/DiscordAuth';
import TelegramAuth from '../social/TelegramAuth';

const { Text } = Typography;
const DailyQuests = () => {
  const dispatch = useAppDispatch();
  const userInfo = useAppSelector(getUserInfo);
  console.log('🚀 ~ DailyQuests ~ userInfo:', userInfo);
  const { themeMode } = useTheme();
  const params = useParams();
  const searchParams = useSearchParams();
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const router = useRouter();
  const providerType = (searchParams.get('provider') || 'tiktok') as VerifyType | null;
  const id = params.id as string;
  // const t = useTranslations('integral');
  const [rewardTask, setRewardTask] = useState<RewardTask[]>([]);
  const [groupName, setGroupName] = useState('');
  const [animateMap, setAnimateMap] = useState<Record<number, boolean>>({});
  const handleCallback = useCallback(async () => {
    const res = await handleRewardTaskList({ groupId: Number(id) });
    console.log('🚀 ~ handleCallback ~ res:', res);
    if (res.code === 200) {
      setRewardTask(() => {
        return res.data.rows.map((item: RewardTask) => {
          return {
            ...item,
            isAnimate: false
          };
        });
      });
      setGroupName(res.data.groupName);
    }
  }, [id]);
  useEffect(() => {
    handleCallback();
  }, [handleCallback]);
  const handleReload = async (id: number) => {
    console.log('🚀 ~ handleReload ~ id:', id);
    setAnimateMap((prev) => ({
      ...prev,
      [id]: false
    }));
    setTimeout(() => {
      setAnimateMap((prev) => ({
        ...prev,
        [id]: true
      }));
    }, 0);
    const res = await handleRewardTaskFinishStatus({
      taskId: id
    });
    console.log('🚀 ~ handleReload ~ res:', res);
    if (res.code === 200) {
      if (res.data) {
        handleCallback();
        dispatch(fetchScoreLevel());
      }
    }
  };
  const handleOauthAccessToken = useCallback(async () => {
    try {
      if (code && providerType && userInfo) {
        const res = await handleAuthCallback({
          code: code,
          state: state!,
          provider: providerType!,
          callback:
            providerType === 'tiktok'
              ? `${window.location.origin}/integral/2`
              : `${window.location.origin}/integral/2?provider=${providerType}`
        });
        console.log('🚀 ~ handleOauthAccessToken ~ res:', res);
        if (res.code === 200) {
          handleCallback();
          dispatch(fetchScoreLevel());
          dispatch(fetchOauthInfos(String(userInfo.sysUser.userId)));
          router.push(`/integral/2`);
        } else {
          router.push(`/integral/2`);
        }
      }
    } catch (error) {
      console.log('🚀 ~ handleOauthAccessToken ~ error:', error);
    }
  }, [code, providerType, state, handleCallback, dispatch, userInfo, router]);
  useEffect(() => {
    handleOauthAccessToken();
  }, [handleOauthAccessToken]);
  return (
    <div
      style={{ maxHeight: 550, overflowY: 'auto', padding: 0 }}
      className={`${themeMode === 'dark' ? 'ant-box-scroll-dark' : 'ant-box-scroll-light'}`}
    >
      {rewardTask.length ? (
        <>
          <Flex align="center" className="mb-5">
            <Space className="rectangle-with-triangle bg-[#3f7ffe] px-2 py-0.5" align="center">
              <IconSmall type="icon-task1" size={15} />
              <Text className="text-sm !text-white">{groupName}</Text>
            </Space>
            <IconSmall type="icon-details1" size={60} className="ml-2" />
          </Flex>
          {rewardTask.map((item) => (
            <Card style={{ border: 'none' }} className="task-card-details mb-5!" key={item.id}>
              {item.routing ? (
                <>
                  {item.id === 12 ? (
                    <TelegramAuth item={item} reload={handleReload} type={'channel'}></TelegramAuth>
                  ) : item.id === 13 ? (
                    <DiscordAuth item={item} reload={handleReload} id={id}></DiscordAuth>
                  ) : item.id === 42 ? (
                    <TelegramAuth item={item} reload={handleReload} type={'group'}></TelegramAuth>
                  ) : (
                    <Button
                      href={item.routing}
                      type="text"
                      disabled={item.finishStatus || item.jump === 0}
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
                        <IconSmall type={utils.iconMatch(item.id)} size={24} className="mr-4!" />
                        <Text
                          type={item.finishStatus ? 'secondary' : undefined}
                          style={{ width: 100 }}
                          ellipsis={{ tooltip: item.rewardTaskName }}
                        >
                          {item.rewardTaskName}
                        </Text>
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
                              handleReload(item.id);
                            }}
                          >
                            <IconSmall
                              type="icon-reload"
                              size={14}
                              className={`spinner ${animateMap[item.id] ? 'animate' : ''}`}
                            />
                          </div>
                        )}
                      </Flex>
                    </Button>
                  )}
                </>
              ) : (
                <Card style={{ border: 'none' }}>
                  <div
                    style={{
                      padding: '15px 20px',
                      height: 'auto',
                      width: '100%',
                      textAlign: 'left',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <Flex align="center">
                      <IconSmall type={utils.iconMatch(item.id)} size={24} className="mr-4!" />
                      <Text
                        type={item.finishStatus ? 'secondary' : undefined}
                        style={{ width: 100 }}
                        ellipsis={{ tooltip: item.rewardTaskName }}
                      >
                        {item.rewardTaskName}
                      </Text>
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
                        <Button
                          type="text"
                          className="ml-3!"
                          onClick={(event: { preventDefault: () => void }) => {
                            event.preventDefault(); // 阻止默认跳转行为
                            handleReload(item.id);
                          }}
                        >
                          <IconSmall
                            type="icon-reload"
                            size={14}
                            className={`spinner ${animateMap[item.id] ? 'animate' : ''}`}
                          />
                        </Button>
                      )}
                    </Flex>
                  </div>
                </Card>
              )}
            </Card>
          ))}
        </>
      ) : (
        <div className="pb-5">
          <Skeleton active />
        </div>
      )}
    </div>
  );
};

export default DailyQuests;
