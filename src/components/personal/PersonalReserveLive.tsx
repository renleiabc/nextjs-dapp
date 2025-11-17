'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Button, Image, message, Spin } from 'antd';
import { useTranslations } from 'next-intl';

import { subscribe, unsubscribe } from '@/plugins/request/client/api';
import { useTheme } from '@/theme/ThemeContext';
import { LiveReservationData, UserInfo } from '@/types';

const PersonalReserveLive: React.FC<{
  liveReservationData: LiveReservationData[];
  onClose?: () => void;
  userInfo: UserInfo;
  getLiveRes: (userId: string) => Promise<void>;
}> = ({ onClose, liveReservationData, userInfo, getLiveRes }) => {
  const { themeMode } = useTheme();
  const trans = useTranslations('personal');
  // 添加倒计时状态管理
  const [countdowns, setCountdowns] = useState<Record<number, { hours: number; minutes: number; seconds: number }>>({});
  // 存储定时器ID，用于组件卸载时清除
  const timerRefs = useRef<Record<number, NodeJS.Timeout>>({});
  const [liveData, setLiveData] = useState<LiveReservationData[]>(liveReservationData || []);
  const [loading, setLoading] = useState(false);
  const formatDateTime = (isoString: string) => {
    const date = new Date(isoString);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${month}-${day} ${hours}:${minutes}`;
  };
  // 计算剩余时间并格式化
  const calculateCountdown = (startTime: string) => {
    const now = new Date();
    const start = new Date(startTime);
    const diff = start.getTime() - now.getTime();

    if (diff <= 0) return { hours: 0, minutes: 0, seconds: 0 };

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return { hours, minutes, seconds };
  };

  useEffect(() => {
    if (liveReservationData && liveReservationData.length > 0) {
      setLiveData(liveReservationData);
    }
  }, [liveReservationData]);

  useEffect(() => {
    // 清除之前的定时器
    Object.values(timerRefs.current).forEach((timer) => clearInterval(timer));
    timerRefs.current = {};

    // 为每个直播项创建定时器
    liveData.forEach((liveItem) => {
      // 初始化倒计时
      const initialCountdown = calculateCountdown(liveItem.startTime);
      setCountdowns((prev) => ({
        ...prev,
        [liveItem.id]: initialCountdown
      }));

      // 创建每秒更新的定时器
      const timer = setInterval(() => {
        const newCountdown = calculateCountdown(liveItem.startTime);
        setCountdowns((prev) => ({
          ...prev,
          [liveItem.id]: newCountdown
        }));

        // 当倒计时结束时清除定时器
        if (newCountdown.hours === 0 && newCountdown.minutes === 0 && newCountdown.seconds === 0) {
          clearInterval(timer);
          // 从timerRefs中移除已清除的定时器
          delete timerRefs.current[liveItem.id];
        }
      }, 1000);

      timerRefs.current[liveItem.id] = timer;
    });

    // 组件卸载时清除所有定时器
    return () => {
      Object.values(timerRefs.current).forEach((timer) => clearInterval(timer));
    };
  }, [liveData]);

  const handleSubscribeAction = async (id: string) => {
    try {
      if (!id) return;
      setLoading(true);
      console.log('~PersonalReserveLive~handleSubscribeAction', id);
      const res = await subscribe(id);
      console.log('~PersonalReserveLive~handleSubscribeAction', res);
      if (res.code === 200) {
        message.success(trans('reservationSuccessfulTip'), 3);
        await getLiveRes(String(userInfo.userId));
      } else {
        console.error('预约失败，请稍后重试～');
        message.error(trans('reservationFailedTip'), 3);
      }
    } catch (error) {
      console.error('获取用户信息失败:', error);
    } finally {
      setLoading(false);
    }
  };
  const handleUnsubscribeAction = async (id: string) => {
    try {
      if (!id) return;
      setLoading(true);
      console.log('~PersonalReserveLive~handleUnsubscribeAction', id);
      const res = await unsubscribe(id);
      console.log('~PersonalCenter~handleUnsubscribeAction', res);
      if (res.code === 200) {
        await getLiveRes(String(userInfo.userId));
        message.success(trans('cancelReservationTip'), 3);
      } else {
        message.error(trans('cancelReservationFailedTip'), 3);
        console.error('取消预约失败，请稍后重试～');
      }
    } catch (error) {
      console.error('预约失败:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`fixed inset-0 z-50 mx-auto flex w-[90%] items-start justify-center bg-black/40 pt-[10vh]`}>
      <div
        className={`bg-opacity-90 absolute w-full max-w-md rounded-[12px] p-6 shadow-lg ${themeMode === 'dark' ? 'bg-[#1E1E1E]' : 'bg-[#FFFFFF]'}`}
      >
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-gray-700">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <Spin spinning={loading} className="w-full">
          <h2 className="mb-4 text-center">{trans('reserveLiveStream')}</h2>
          <div className="max-h-[538px] overflow-y-auto pr-2">
            {/* 第一个直播项 */}
            {liveData.map((liveItem, index) => {
              // 获取当前直播项的倒计时数据
              const countdown = countdowns[liveItem.id] || { hours: 0, minutes: 0, seconds: 0 };
              return (
                <div key={index} className="mb-3 flex flex-col space-y-4">
                  <div className={`rounded-lg border-0 ${themeMode === 'dark' ? 'bg-[#252525]' : 'bg-[#FFFFFF]'}`}>
                    <div className="mr-2 mb-3 flex h-[40px] items-center justify-between rounded-t-[12px] bg-gradient-to-r from-[rgba(63,127,254,0.26)] to-[rgba(63,127,254,0)]">
                      <div className="ml-2 flex items-center justify-center space-x-1">
                        <p className="text-gray-300" style={{ color: '#3F7FFE' }}>
                          {formatDateTime(liveItem.startTime)}
                        </p>
                        <div
                          style={{ backgroundImage: 'url(/images/live/live_notice.png)' }}
                          className="ml-2 h-[29px] w-[40px] rounded-full bg-cover"
                        />
                      </div>
                      <p className="text-xs text-gray-400">
                        {liveItem.subscriberCount || 0} {trans('peopleReserved')}
                      </p>
                    </div>
                    <div className="mr-2 mb-3 ml-4 flex items-start justify-between gap-2">
                      <Image
                        preview={false}
                        alt="封面"
                        src={liveItem.coverUrl}
                        className="rounded-md object-cover"
                        style={{
                          width: '59.947px',
                          height: '106.593px',
                          flexShrink: 0,
                          aspectRatio: `59.95 / 106.59`,
                          borderRadius: 8
                        }}
                      />
                      <div className="mt-1 w-full">
                        <p className="line-clamp-4">{liveItem.title || ''}</p>
                      </div>
                    </div>

                    <div
                      className={`mr-2 mb-4 ml-2 flex border-b ${themeMode === 'dark' ? 'border-[#333333]' : 'border-[#F9F9F9]'}`}
                    />

                    <div className="mr-2 mb-4 ml-2 flex items-center justify-between text-center">
                      <div className="flex items-center justify-center text-sm leading-normal font-medium not-italic">
                        <span className="mr-2 md:inline-block md:w-auto">{trans('timeUntilLive')}</span>
                        <div className="flex aspect-square h-[24px] w-[24px] shrink-0 items-center justify-center rounded bg-red-500 text-white">
                          {countdown.hours.toString().padStart(2, '0')}
                        </div>
                        <span className="mx-1 text-sm font-bold text-[#FE3F3F]">:</span>
                        <div className="flex aspect-square h-[24px] w-[24px] shrink-0 items-center justify-center rounded bg-red-500 text-white">
                          {countdown.minutes.toString().padStart(2, '0')}
                        </div>
                        <span className="mx-1 text-sm font-bold text-[#FE3F3F]">:</span>
                        <div className="flex aspect-square h-[24px] w-[24px] shrink-0 items-center justify-center rounded bg-red-500 text-white">
                          {countdown.seconds.toString().padStart(2, '0')}
                        </div>
                      </div>
                      <div>
                        {liveItem.subscribe === true ? (
                          <Button
                            type="default"
                            className="px-4 py-2"
                            onClick={() => {
                              handleUnsubscribeAction(String(liveItem.id));
                            }}
                          >
                            {trans('cancelReservation')}
                          </Button>
                        ) : (
                          <Button
                            className="!hover:bg-red-600 !bg-red-500 px-4 py-2 text-white transition-colors"
                            type="primary"
                            onClick={() => {
                              handleSubscribeAction(String(liveItem.id));
                            }}
                          >
                            {trans('reserve')}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Spin>
      </div>
    </div>
  );
};

export default PersonalReserveLive;
