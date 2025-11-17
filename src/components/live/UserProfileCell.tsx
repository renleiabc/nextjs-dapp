'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { App, Button, Flex, Image, Skeleton } from 'antd';
import { useTranslations } from 'next-intl';

import icon1 from '@/assets/images/live/icon1.png';
import icon2 from '@/assets/images/live/icon2.png';
import bgImage from '@/assets/images/live/profilebg.png';
import Container from '@/components/common/Container';
import emitter from '@/eventbus/eventBus';
import { EVENT_TYPES } from '@/eventbus/eventTypes';
import { handleFollow, handleUnFollow, handleUserDetail } from '@/plugins/request/client/live';
import { getUserInfo } from '@/store/common';
import { useAppSelector } from '@/store/hooks';
import { useTheme } from '@/theme/ThemeContext';
import { UserDetailsResponse } from '@/types/live';

// 定义礼物列表组件的 Props 类型
interface UserProfileCellProps {
  targetUserId: string;
  roomId: string | '';
}

const UserProfileCell: React.FC<UserProfileCellProps> = ({ targetUserId, roomId }) => {
  const { message } = App.useApp();
  const { themeMode } = useTheme();
  const t = useTranslations('live');
  const userInfo = useAppSelector(getUserInfo);
  const [loading, setLoading] = useState(false);
  const [userProfile, setUserProfile] = useState<UserDetailsResponse | null>(null);

  const getTargetUserInfo = useCallback(async () => {
    try {
      const res = await handleUserDetail({ targetUserId: targetUserId });
      if (res.code == 200 && res.data) {
        setUserProfile(res.data);
      }
    } catch (error) {
      console.log('请求目标用户失败：' + error);
    }
  }, [targetUserId]);

  const follow = useCallback(async () => {
    try {
      if (userProfile && userInfo) {
        setLoading(true);
        const res = await handleFollow({
          followerId: userInfo.sysUser.userId,
          followedId: userProfile.userId,
          roomId: roomId
        });
        if (res.code === 200) {
          getTargetUserInfo();
          emitter.emit(EVENT_TYPES.FOLLOW_CHANGED, { userId: userProfile.userId, followed: true });
        }
      }
    } catch (error: any) {
      message.warning(error);
    } finally {
      setLoading(false);
    }
  }, [userProfile, userInfo, roomId, message, getTargetUserInfo]);

  const unFollow = useCallback(async () => {
    try {
      if (userProfile && userInfo) {
        setLoading(true);
        const res = await handleUnFollow({
          followerId: userInfo.sysUser.userId,
          followedId: userProfile.userId,
          roomId: roomId
        });
        if (res.code === 200) {
          getTargetUserInfo();
          emitter.emit(EVENT_TYPES.FOLLOW_CHANGED, { userId: userProfile.userId, followed: false });
        }
      }
    } catch (error: any) {
      message.warning(error);
    } finally {
      setLoading(false);
    }
  }, [userProfile, userInfo, message, getTargetUserInfo, roomId]);

  useEffect(() => {
    if (targetUserId) {
      getTargetUserInfo();
    }

    return () => {};
  }, [getTargetUserInfo, targetUserId]);

  if (!userProfile) {
    return (
      <Container className="box-border h-[298px] w-[320px]">
        <Skeleton active />
      </Container>
    );
  }
  return (
    <Container className="box-border min-w-[320px]">
      <Flex align="center" style={{ userSelect: 'none' }}>
        <Link href={`/personal/${userProfile.userId}`}>
          <Image
            style={{ borderRadius: 34, objectFit: 'cover' }}
            width={68}
            height={68}
            preview={false}
            alt="."
            src={userProfile.avatarUrl}
          />
        </Link>
        {userProfile.relationshipStatus == 3 ? null : userProfile.relationshipStatus == 0 ? (
          <Button
            loading={loading}
            onClick={() => {
              follow();
            }}
            type={'primary'}
            style={{ backgroundColor: '#FE3F3F', width: 192, height: 36, marginLeft: 20 }}
          >
            + {t('t10')}
          </Button>
        ) : (
          <Button
            loading={loading}
            onClick={() => {
              unFollow();
            }}
            type={'primary'}
            style={{ backgroundColor: '#333', width: 192, height: 36, marginLeft: 20 }}
          >
            {t('t11')}
          </Button>
        )}
      </Flex>
      <Flex align="center" style={{ marginTop: 10, lineHeight: 1 }}>
        <div style={{ fontSize: 20, marginRight: 11 }}>
          {userInfo && userInfo.sysUser.userId === userProfile.userId ? t('t12') : userProfile.nickname}
        </div>
        {userProfile.isVerified == 1 ? (
          <Image
            style={{ userSelect: 'none', float: 'left', width: 16, height: 16, marginRight: 6, objectFit: 'cover' }}
            alt="."
            preview={false}
            src={icon1.src}
          ></Image>
        ) : null}
        {userProfile.creatorTokens?.launchSuccess || userProfile.creatorTokens?.tradingEnabled ? (
          <Image
            style={{ userSelect: 'none', float: 'left', width: 16, height: 16, objectFit: 'cover' }}
            alt="."
            preview={false}
            src={icon2.src}
          ></Image>
        ) : null}
      </Flex>
      <div style={{ backgroundColor: themeMode === 'dark' ? '#333333' : '#ededed', height: 1, margin: '20px 0' }} />
      <div style={{ color: '#999', fontSize: 12 }}>
        {userProfile.followingCount} {t('t10')} · {userProfile.followerCount} {t('t8')}
      </div>
      {userProfile.bio ? <div style={{ fontSize: 12, marginTop: 12 }}>{userProfile.bio}</div> : null}
      {userProfile.creatorTokens ? (
        <Link href={`/token/${userProfile.creatorTokens.id}`} target="_blank" prefetch={false}>
          <Flex
            align="center"
            className="h-[49px] min-w-[280px] bg-cover bg-center"
            style={{
              userSelect: 'none',
              backgroundImage: `url(${bgImage.src})`,
              marginTop: 20,
              paddingLeft: 12,
              paddingRight: 12
            }}
          >
            {userProfile.creatorTokens.iconUrl ? (
              <Image
                style={{ borderRadius: 18, objectFit: 'cover' }}
                width={36}
                height={36}
                alt="."
                src={`${userProfile.creatorTokens.iconUrl}?imageMogr2/format/webp/quality/60`}
                preview={false}
              />
            ) : null}
            <Flex vertical flex={1} style={{ marginLeft: userProfile.creatorTokens.iconUrl ? 8 : 0 }}>
              <div style={{ color: '#fff' }}>{userProfile.creatorTokens.tokenSymbol}</div>
              <Flex justify="space-between" flex={1} style={{ fontSize: 12 }}>
                <div style={{ color: '#fff' }}>${userProfile.creatorTokens.lastPrice}</div>
                <div style={{ color: '#fff', marginLeft: 20 }}>
                  {t('t13')}：${userProfile.creatorTokens.marketCap}
                </div>
              </Flex>
            </Flex>
          </Flex>
        </Link>
      ) : null}
    </Container>
  );
};

export default UserProfileCell;
