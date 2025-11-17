'use client';

import '@ant-design/icons';

import React from 'react';
import Link from 'next/link';
import { Avatar, Flex, Image, Popover, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import icon1 from '@/assets/images/live/icon1.png';
import icon2 from '@/assets/images/live/icon2.png';
import UserProfileCell from '@/components/live/UserProfileCell';
import { getUserInfo } from '@/store/common';
import { useAppSelector } from '@/store/hooks';
import { MemberInfo } from '@/types/live';

interface OnlineUserCellProps {
  data: MemberInfo[];
  onlineCount: number;
}
const { Text } = Typography;
const OnlineUserCell: React.FC<OnlineUserCellProps> = ({ data, onlineCount }) => {
  // console.log('🚀 ~ data:', data);
  const userInfo = useAppSelector(getUserInfo);
  const t = useTranslations('live');
  const MAX_DISPLAY = 10;
  // const repeatedData = Array(8).fill(data).flat();
  const displayedAvatars = data.slice(0, MAX_DISPLAY);
  const extraCount = data.length - MAX_DISPLAY;
  return (
    <Flex vertical style={{ userSelect: 'none' }}>
      <Flex align="center">
        <div style={{ whiteSpace: 'nowrap' }}>{t('t14')}</div>
        <div style={{ fontSize: 12, color: '#999', margin: '0px 10px' }}>·</div>
        <div style={{ fontSize: 12, color: '#999' }}>{onlineCount}</div>
        {/* 头像展示（最多10个） */}{' '}
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end', // 右对齐容器内元素
            textAlign: 'right',
            width: '100%',
            gap: 4, // 保持头像间距
            paddingRight: 8 // 右侧内边距
          }}
        >
          {displayedAvatars.map((item, index) => (
            <Popover
              key={index}
              placement="top"
              destroyTooltipOnHide
              content={<UserProfileCell roomId={''} targetUserId={item.userId} />}
              title=""
              styles={{ body: { padding: 0 } }}
            >
              <Link href={`/personal/${item.userId}`}>
                <Avatar
                  key={index}
                  src={item.avatarUrl}
                  alt="avatar"
                  size={24}
                  style={{
                    width: 24,
                    height: 24,
                    flexShrink: 0,
                    aspectRatio: 1 / 1,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    marginLeft: index === 0 ? 0 : -12,
                    border: '2px solid #fff',
                    zIndex: MAX_DISPLAY - index,
                    cursor: 'pointer',
                    background: 'lightgray 50% / cover no-repeat'
                  }}
                />
              </Link>
            </Popover>
          ))}

          {/* 显示 "+N" */}
          {extraCount > 0 && (
            <Popover
              placement="top"
              destroyTooltipOnHide
              content={
                <div>
                  {data.slice(MAX_DISPLAY).map((item, i) => (
                    <Flex key={i} align="center" style={{ marginBottom: 6 }}>
                      {/* <Image
                        src={item.avatarUrl}
                        alt="avatar"
                        preview={false}
                        style={{ width: 30, height: 30, borderRadius: '50%', marginRight: 8 }}
                      /> */}
                      <Link href={`/personal/${item.userId}`}>
                        <Avatar
                          key={i}
                          src={item.avatarUrl}
                          alt="avatar"
                          size={24}
                          style={{
                            width: 24,
                            height: 24,
                            flexShrink: 0,
                            aspectRatio: 1 / 1,
                            borderRadius: '50%',
                            objectFit: 'cover',
                            marginLeft: i === 0 ? 0 : -8,
                            border: '2px solid #fff',
                            zIndex: MAX_DISPLAY - i,
                            cursor: 'pointer',
                            background: 'lightgray 50% / cover no-repeat'
                          }}
                        />
                        <Text>{item.nickname}</Text>
                      </Link>
                    </Flex>
                  ))}
                </div>
              }
            >
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  backgroundColor: '#ccc',
                  color: '#fff',
                  fontSize: 12,
                  textAlign: 'center',
                  lineHeight: '24px',
                  marginLeft: -8,
                  border: '2px solid #fff',
                  cursor: 'pointer',
                  zIndex: 0
                }}
              >
                +{extraCount}
              </div>
            </Popover>
          )}
        </div>
      </Flex>
      <Flex vertical style={{ maxHeight: 200, overflow: 'auto' }}>
        {Array.isArray(data) &&
          data.map((item, i) => {
            let tc = {};
            if ([0, 1, 2].includes(i)) {
              tc = { color: '#FE3F3F' };
            }
            return (
              <Flex key={i} align="center" style={{ marginTop: 20 }}>
                <div style={{ width: 20, ...tc }}>{i + 1}</div>
                <Popover
                  placement="leftTop"
                  destroyTooltipOnHide={true}
                  content={<UserProfileCell roomId={''} targetUserId={item.userId} />}
                  title=""
                  styles={{ body: { padding: 0 } }}
                >
                  <Flex style={{ flexShrink: 0 }}>
                    <Link href={`/personal/${item.userId}`}>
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
                          cursor: 'pointer'
                        }}
                      ></Image>
                    </Link>
                  </Flex>
                </Popover>
                <Link href={`/personal/${item.userId}`}>
                  <Text
                    code
                    style={{ maxWidth: 100, cursor: 'pointer' }}
                    ellipsis={{
                      tooltip: userInfo && String(userInfo.sysUser.userId) === item.userId ? t('t12') : item.nickname
                    }}
                  >
                    {userInfo && String(userInfo.sysUser.userId) === item.userId ? t('t12') : item.nickname}
                  </Text>
                </Link>
                {item.isFollower ? (
                  <Flex
                    align="center"
                    justify="center"
                    style={{
                      flexShrink: 0,
                      padding: '0px 6px',
                      // width: 36,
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
                  <Flex style={{ flexShrink: 0 }}>
                    <Image
                      style={{ float: 'left', width: 16, height: 16, marginLeft: 6 }}
                      alt="."
                      preview={false}
                      src={icon1.src}
                    ></Image>
                  </Flex>
                ) : null}
                {item.isCreator ? (
                  <Flex style={{ flexShrink: 0 }}>
                    <Image
                      style={{ flexShrink: 0, float: 'left', width: 16, height: 16, marginLeft: 6 }}
                      alt="."
                      preview={false}
                      src={icon2.src}
                    ></Image>
                  </Flex>
                ) : null}
              </Flex>
            );
          })}
      </Flex>
    </Flex>
  );
};

export default OnlineUserCell;
