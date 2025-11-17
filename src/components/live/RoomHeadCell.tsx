'use client';

import Link from 'next/link';
import { Empty, Flex, Image, Popover } from 'antd';
import { useTranslations } from 'next-intl';

import icon_followed from '@/assets/images/live/followed.png';
import icon1 from '@/assets/images/live/icon1.png';
import icon2 from '@/assets/images/live/icon2.png';
import UserProfileCell from '@/components/live/UserProfileCell';
import { EVENT_TYPES } from '@/eventbus/eventTypes';
import { useEmitter } from '@/eventbus/useEmitter';
import { handleFollow, handleUnFollow } from '@/plugins/request/client/live';
import { getUserInfo } from '@/store/common';
import { useAppSelector } from '@/store/hooks';
import { useTheme } from '@/theme/ThemeContext';
import { LiveRoomInfo, TopDonatorInfo } from '@/types/live';

// 定义礼物列表组件的 Props 类型
interface OutRoomListProps {
  data: TopDonatorInfo[];
  liveRoomInfo: LiveRoomInfo;
  likesCount: number;
  followed: boolean | false;
  onFollowed: (id: boolean) => void;
}
const styleContainer: React.CSSProperties = {
  width: '100%',
  boxSizing: 'border-box',
  minWidth: 500,
  marginTop: 20,
  marginBottom: 4,
  userSelect: 'none',
  paddingLeft: 20,
  paddingRight: 20
};
const RoomHeadCell: React.FC<OutRoomListProps> = ({ likesCount, data, liveRoomInfo, followed, onFollowed }) => {
  const { themeMode } = useTheme();
  const userInfo = useAppSelector(getUserInfo);
  const t = useTranslations('live');
  useEmitter(EVENT_TYPES.FOLLOW_CHANGED, (data) => {
    console.log('收到关注变化:', data);
    const { userId, followed } = data;
    if (liveRoomInfo.anchorId && userId === liveRoomInfo.anchorId) {
      onFollowed(followed);
    }
    // 这里可以 setState 更新
  });

  const follow = async () => {
    try {
      if (userInfo && liveRoomInfo) {
        const res = await handleFollow({
          followerId: userInfo.sysUser.userId,
          followedId: liveRoomInfo.anchorId,
          roomId: liveRoomInfo.roomId
        });
        if (res.code == 200) {
          onFollowed(true);
        }
      }
    } catch (error) {
      console.log('🚀 ~ follow ~ error:', error);
    }
  };

  const unFollow = async () => {
    try {
      if (userInfo && liveRoomInfo) {
        const res = await handleUnFollow({
          followerId: userInfo.sysUser.userId,
          followedId: liveRoomInfo.anchorId,
          roomId: liveRoomInfo.roomId
        });
        if (res.code == 200) {
          onFollowed(false);
        }
      }
    } catch (error) {
      console.log('🚀 ~ unFollow ~ error:', error);
    }
  };

  const content = (
    <Flex vertical style={{ userSelect: 'none', width: 250, boxSizing: 'border-box', zIndex: 2, maxHeight: 450 }}>
      <Flex justify="space-between" align="center" style={{ height: 50, padding: '0px 20px' }}>
        <div>{t('t7')}</div>
      </Flex>
      <div style={{ backgroundColor: themeMode === 'dark' ? '#333333' : '#ededed', height: 1, width: '100%' }} />
      {data.length > 0 ? (
        <Flex vertical style={{ width: '100%', paddingLeft: 10, overflow: 'auto' }}>
          {Array.isArray(data) &&
            data.map((item, i) => {
              let tc = {};
              if ([0, 1, 2].includes(i)) {
                tc = { color: '#FE3F3F' };
              }
              return (
                <Flex key={i} align="center" style={{ marginTop: 10, marginBottom: 10 }}>
                  <div style={{ width: 20, ...tc }}>{i + 1}</div>
                  <Popover
                    placement="leftTop"
                    destroyTooltipOnHide={true}
                    content={<UserProfileCell roomId="" targetUserId={item.userId} />}
                    title=""
                    styles={{ body: { padding: 0 } }}
                  >
                    <Image
                      src={item.avatarUrl}
                      alt="avatarUrl"
                      preview={false}
                      style={{
                        width: 40,
                        height: 40,
                        flexShrink: 0,
                        borderRadius: 20,
                        background: '#999',
                        marginRight: 8,
                        objectFit: 'cover'
                      }}
                    ></Image>
                  </Popover>
                  <div>{userInfo && String(userInfo.sysUser.userId) === item.userId ? t('t12') : item.nickname}</div>
                  {item.isFollower ? (
                    <Flex
                      align="center"
                      justify="center"
                      style={{
                        // width: 36,
                        padding: '0px 6px',
                        height: 16,
                        backgroundColor: '#FE3F3F',
                        borderRadius: 8,
                        marginLeft: 6
                      }}
                    >
                      <p style={{ fontSize: 10, color: '#ffffff' }}>{t('t8')}</p>
                    </Flex>
                  ) : null}
                  {item.isVerified ? (
                    <Image
                      style={{ float: 'left', width: 16, height: 16, marginLeft: 6, objectFit: 'cover' }}
                      alt="."
                      preview={false}
                      src={icon1.src}
                    ></Image>
                  ) : null}
                  {item.isCreator ? (
                    <Image
                      style={{ float: 'left', width: 16, height: 16, marginLeft: 6, objectFit: 'cover' }}
                      alt="."
                      preview={false}
                      src={icon2.src}
                    ></Image>
                  ) : null}
                </Flex>
              );
            })}
        </Flex>
      ) : (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      )}
    </Flex>
  );
  return (
    <Flex align="center" justify="space-between" style={styleContainer}>
      <Flex
        align="center"
        justify="center"
        style={{
          height: 38,
          borderRadius: 18,
          background: 'rgba(225, 225, 225, 0.20)',
          paddingLeft: 2,
          paddingRight: 2
        }}
      >
        <Popover
          placement="bottomLeft"
          destroyTooltipOnHide={true}
          content={<UserProfileCell roomId={liveRoomInfo.roomId} targetUserId={String(liveRoomInfo.anchorId)} />}
          title=""
          styles={{ body: { padding: 0 } }}
        >
          <Link href={`/personal/${liveRoomInfo.anchorId}`}>
            <Image
              style={{ width: 32, height: 32, borderRadius: 16, objectFit: 'cover' }}
              src={liveRoomInfo.anchorAvatar}
              preview={false}
              alt=""
            />
          </Link>
        </Popover>
        <Flex vertical style={{ marginLeft: 6 }}>
          <p style={{ color: '#fff' }}>{liveRoomInfo.anchorName}</p>
          <p style={{ color: '#ccc', fontSize: 12 }}>
            {likesCount} {t('t9')}
          </p>
        </Flex>
        {followed ? (
          <Flex
            onClick={() => {
              unFollow();
            }}
            justify="center"
            align="center"
            style={{
              height: 32,
              width: 57,
              borderRadius: 16,
              backgroundColor: '#FFF',
              marginLeft: 10,
              cursor: 'pointer'
            }}
          >
            <Image
              style={{ width: 24, height: 24, borderRadius: 16, objectFit: 'cover' }}
              src={icon_followed.src}
              preview={false}
              alt=""
            />
          </Flex>
        ) : (
          <Flex
            onClick={() => {
              follow();
            }}
            justify="center"
            align="center"
            style={{
              height: 32,
              padding: '0 9px',
              // width: 100,
              borderRadius: 16,
              backgroundColor: '#FE3F3F',
              marginLeft: 10,
              cursor: 'pointer'
            }}
          >
            <p style={{ color: '#fff' }}>{t('t10')}</p>
          </Flex>
        )}
      </Flex>
      <Popover placement="leftTop" content={content} title="" styles={{ body: { padding: 0 } }}>
        {data ? (
          <Flex
            align="center"
            justify="center"
            style={{
              height: 30,
              padding: '0 9px',
              borderRadius: 18,
              backgroundColor: 'rgba(225, 225, 225, 0.20)',
              cursor: 'pointer',
              color: '#fff'
            }}
          >
            {t('t7')}
          </Flex>
        ) : null}
      </Popover>
    </Flex>
  );
};

export default RoomHeadCell;
