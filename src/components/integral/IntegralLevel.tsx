'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { CaretRightOutlined } from '@ant-design/icons';
import { Avatar, Button, Flex, Skeleton, Space, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import utils from '@/plugins/utils';
import { getUserInfo } from '@/store/common';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchOauthInfos, fetchScoreLevel, getOauthInfos, getScoreLevel } from '@/store/integral';
import { getTokenSelf } from '@/store/market';
import { AuthItem } from '@/types';
import IconSmall from '../common/IconSmall';
import PointDetails from './PointDetails';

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
const IntegralLevel = () => {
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
            <div className="ml-8">
              {badge.map((item: { id: number; src: string }) => {
                return <Avatar src={item.src} alt="metamask" size={40} key={item.id} className="mr-4!" />;
              })}
            </div>
            <Text type="secondary" style={{ fontSize: '12px' }} className="ml-auto!">
              {t('inviteDes')}
            </Text>
            <Avatar src="/images/integral.png" alt="integral" size={40} className="ml-2!" />
            {scoreAndLevel ? (
              <Flex vertical={false} className="ml-2!" align="center">
                <Text> {scoreAndLevel.score}</Text>
                <Button type="text" style={{ padding: '5px 10px 5px 0px', height: '20px' }} onClick={handleOpenModel}>
                  <CaretRightOutlined style={{ color: '#666' }} />
                </Button>
              </Flex>
            ) : (
              ''
            )}
            <Link href={`/integral/invite`} className="mr-5 ml-auto">
              <Button type="primary">{t('invite')}</Button>
            </Link>
          </>
        ) : (
          <Skeleton active />
        )}
      </Flex>
      <PointDetails open={open} hideOpen={() => setOpen(false)}></PointDetails>
    </div>
  );
};
export default IntegralLevel;
