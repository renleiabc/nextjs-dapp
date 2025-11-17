'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { CaretRightOutlined } from '@ant-design/icons';
import { Avatar, Button, Flex, Skeleton, Space, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import IconSmall from '@/components/common/IconSmall';
import utils from '@/plugins/utils';
import { getUserInfo } from '@/store/common';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchOauthInfos, fetchScoreLevel, getOauthInfos, getScoreLevel } from '@/store/integral';
import { getTokenSelf } from '@/store/market';
import { AuthItem } from '@/types';
import MPointDetails from './MPointDetails';

const { Text, Paragraph } = Typography;
const handleGetBadge = (len: number, name: string) => {
  return Array.from({ length: len }).map((_, i) => {
    return {
      id: i + 1,
      src: `/images/badge/${name}/${i + 1}.png`
    };
  });
};
const grayBadge = handleGetBadge(9, 'gray');
const MIntegralLevel = () => {
  const dispatch = useAppDispatch();
  const scoreAndLevel = useAppSelector(getScoreLevel);
  console.log('🚀 ~ UserLevel ~ scoreAndLevel:', scoreAndLevel);
  const oauthInfos = useAppSelector(getOauthInfos);
  const userInfo = useAppSelector(getUserInfo);
  console.log('🚀 ~ UserLevel ~ userInfo:', userInfo);
  const tokenSelf = useAppSelector(getTokenSelf);
  console.log('🚀 ~ UserLevel ~ tokenSelf:', tokenSelf);
  const [open, setOpen] = useState(false);
  // const [oauthInfos, setOauthInfos] = useState<AuthItem[] | null>(null);
  const handleGetUsersInfo = useCallback(async () => {
    if (!userInfo) return;
    dispatch(fetchOauthInfos(String(userInfo.sysUser.userId)));
  }, [dispatch, userInfo]);
  const t = useTranslations('integral');
  const badge = useMemo(() => {
    if (scoreAndLevel) {
      const grayBadgeFix = grayBadge.slice(Number(scoreAndLevel.level));
      const lightBadge = handleGetBadge(Number(scoreAndLevel.level), 'got');
      return [...lightBadge, ...grayBadgeFix];
    }
    return grayBadge;
  }, [scoreAndLevel]);
  useEffect(() => {
    dispatch(fetchScoreLevel());
  }, [dispatch]);
  useEffect(() => {
    handleGetUsersInfo();
  }, [handleGetUsersInfo]);
  const handleOpenModel = () => {
    setOpen(true);
  };
  return (
    <div>
      <Flex vertical={false} align="center" wrap={true}>
        {userInfo ? (
          <>
            <Flex
              vertical={false}
              align="center"
              wrap={true}
              style={{ width: '100%', marginBottom: 10 }}
              justify="space-between"
            >
              <Flex>
                <Avatar src={userInfo.sysUser.avatarUrl} alt="metamask" size={40} />
                <Space direction="vertical" size={0} className="ml-2!">
                  <Paragraph style={{ maxWidth: '80px', marginBottom: 5 }} ellipsis={{ tooltip: true }}>
                    {userInfo.sysUser.nickname}
                  </Paragraph>
                  <Flex align="center">
                    {tokenSelf ? <IconSmall type="icon-token" size={15} className="mr-2" /> : ''}
                    {oauthInfos
                      ? oauthInfos.map((item: AuthItem) => {
                          return (
                            <Button
                              key={item.type}
                              disabled={!item.url}
                              href={item.url ? item.url : '#'}
                              target="_blank"
                              type="text"
                              style={{ padding: '5px', height: '20px' }}
                            >
                              <Avatar src={utils.iconMatchUrl(item.type)} alt="metamask" size={15} shape="square" />
                            </Button>
                          );
                        })
                      : ''}
                  </Flex>
                </Space>
              </Flex>
              {scoreAndLevel ? (
                <Flex className="ml-2!" align="center" gap={5} onClick={handleOpenModel}>
                  <Avatar src="/images/integral.png" alt="integral" size={40} className="ml-2!" />
                  <Text> {scoreAndLevel.score}</Text>
                  <Button type="text" style={{ padding: '5px 10px 5px 0px', height: '20px' }}>
                    <CaretRightOutlined style={{ color: '#666' }} />
                  </Button>
                </Flex>
              ) : (
                ''
              )}
            </Flex>
            <Flex
              vertical={false}
              align="center"
              className="!mb-2"
              wrap={true}
              justify="space-between"
              style={{ width: '100%' }}
            >
              {badge.map((item: { id: number; src: string }) => {
                return <Avatar src={item.src} alt="metamask" size={30} key={item.id} />;
              })}
            </Flex>
            <Link href={`/integral/invite`} className="mb-2 flex w-full">
              <Button type="primary" style={{ width: '100%', fontSize: '12px' }}>
                {t('invite')}
              </Button>
            </Link>
          </>
        ) : (
          <Skeleton active />
        )}
      </Flex>
      <MPointDetails open={open} hideOpen={() => setOpen(false)}></MPointDetails>
    </div>
  );
};
export default MIntegralLevel;
