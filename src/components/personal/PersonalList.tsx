'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import type { TabsProps } from 'antd';
import { Avatar, Button, Empty, Flex, Grid, Image, message, Pagination, Tabs, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import ModalTip from '@/components/common/ModalTip';
import { addFollows, getConcernCount, getConcernList, getFollowUser, UnFollows } from '@/plugins/request/client/api';
import utils from '@/plugins/utils';
import { useTheme } from '@/theme/ThemeContext';
import { AuthItem, ConcernCountData, ConcernPersonalData, PersonalPageParams, UserInfo } from '@/types';

const { Text } = Typography;
interface PersonalListProps {
  relationshipStatus: number;
  userInfo: UserInfo;
  currentUserId: number;
  setLoading: (loading: boolean) => void;
}
const { useBreakpoint } = Grid;
const PersonalList: React.FC<PersonalListProps> = ({ relationshipStatus, userInfo, currentUserId, setLoading }) => {
  const { themeMode } = useTheme();
  const [total, setTotal] = useState(1);
  const [pageParams, setPageParams] = useState<PersonalPageParams>({
    userId: userInfo?.userId,
    pageNum: 1,
    pageSize: 10,
    type: 1
  });
  const [concernCountData, setConcernCountData] = useState<ConcernCountData>({} as ConcernCountData);
  const [dataMap, setDataMap] = useState<{
    [key: string]: { list: ConcernPersonalData[]; pageNum: number; lastFetch?: number };
  }>({
    '1': { list: [], pageNum: 1 },
    '2': { list: [], pageNum: 1 },
    '3': { list: [], pageNum: 1 }
  });
  console.log(`~PersonalList~currentUserId`, userInfo?.userId, currentUserId);
  const trans = useTranslations('personal');
  const tCommon = useTranslations('common');
  const screens = useBreakpoint();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleTipCancel = () => setIsModalOpen(false);
  const getFollowState = async (sourceUserId: number, targetUserId: number) => {
    try {
      if (!sourceUserId || !targetUserId) return;
      const res = await getFollowUser(sourceUserId, targetUserId);
      if (res.code === 200 && res.data) {
        return res.data;
      }
    } catch (error) {
      console.error('获取用户信息失败:', error);
    }
  };
  const fetchConcernList = useCallback(
    async (params: PersonalPageParams) => {
      try {
        setLoading(true);
        const concernListRes = await getConcernList({
          userId: Number(params.userId),
          pageNum: params.pageNum,
          pageSize: params.pageSize,
          type: params.type
        });

        if (concernListRes.code === 200) {
          return concernListRes;
        }
      } catch (error) {
        console.error('获取用户信息失败:', error);
      } finally {
        setLoading(false);
      }
    },
    [setLoading]
  );
  const loadData = useCallback(
    async (key: number, pageNum: number, reset = false) => {
      const { list, lastFetch } = dataMap[key];
      if (!reset && list.length > 0 && Date.now() - (lastFetch ?? 0) < 10000) {
        return; // 缓存10秒内直接使用
      }
      const res = await fetchConcernList({
        ...pageParams,
        pageNum,
        type: key
      });
      if (res) {
        setTotal(res.total || 0);
        setDataMap((prev) => ({
          ...prev,
          [key]: {
            ...prev[key],
            list: res.rows || [],
            pageNum,
            lastFetch: Date.now()
          }
        }));
      }
    },
    [dataMap, fetchConcernList, pageParams]
  );
  const fetchConcernCount = useCallback(async (userId: string) => {
    try {
      const concernCountRes = await getConcernCount(userId);
      if (concernCountRes.code === 200 && concernCountRes.data) {
        setConcernCountData({ ...concernCountRes.data });
      }
    } catch (error) {
      console.error('获取用户信息失败:', error);
    }
  }, []);

  useEffect(() => {
    console.log('~PersonalList~useEffect~fetchConcernCount', userInfo?.userId);
    if (userInfo?.userId || relationshipStatus != undefined) {
      fetchConcernCount(String(userInfo?.userId));
    }
  }, [userInfo.userId, fetchConcernCount, relationshipStatus]);

  useEffect(() => {
    const initLoadData = async () => {
      // 直接内联loadData的初始化逻辑
      const res = await fetchConcernList({ ...pageParams });
      setTotal(res?.total || 0);
      setDataMap((prev) => ({
        ...prev,
        [`${pageParams.type}`]: { list: (res?.rows || []) as ConcernPersonalData[], pageNum: 1, lastFetch: Date.now() }
      }));
    };
    console.log('~PersonalList~useEffect~initLoadData', userInfo?.userId);
    if (userInfo?.userId) {
      initLoadData();
    }
  }, [fetchConcernList, userInfo?.userId, pageParams, relationshipStatus]);

  const handlePageChange = async (pageNum: number) => {
    setPageParams((prev) => ({
      ...prev,
      pageNum
    }));
  };

  const onTabChange = async (key: string) => {
    setPageParams((prev) => ({
      ...prev,
      type: Number(key),
      pageNum: 1 // 重置页码为1
    }));
  };

  // 添加关注
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleFollow = async (targetUserId: number, index: number) => {
    console.log(`~PersonalList~handleFollow`, targetUserId, index);
    try {
      setLoading(true);
      //followerId 关注者id 、followedId 被关注者id 、"roomId": 从直播间添加需要传
      const objFollow = {
        followerId: currentUserId !== userInfo.userId ? currentUserId : userInfo.userId,
        followedId: targetUserId,
        roomId: ''
      };

      const followData = await getFollowState(currentUserId, targetUserId);
      if (!followData?.blacklistType) {
        const res = await addFollows(objFollow);
        if (res.code === 200) {
          message.success(trans('followSuccess'), 3);
          const concernCountRes = await getConcernCount(String(userInfo.userId));
          if (concernCountRes.code === 200 && concernCountRes.data) {
            setConcernCountData({ ...concernCountRes.data });
          }
          await loadData(Number(pageParams.type), pageParams.pageNum, true);
        } else {
          console.error('关注失败');
        }
      }
    } catch (error) {
      console.error('关注失败:', error);
    } finally {
      setLoading(false);
    }
  };

  // 取消关注
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleUnfollow = async (targetUserId: number, index: number) => {
    try {
      console.log(`~PersonalList~handleUnfollow`, targetUserId, index);
      setLoading(true);
      //followerId 关注者id 、followedId 被关注者id 、"roomId": 从直播间添加需要传
      const objFollow = {
        followerId: currentUserId !== userInfo.userId ? currentUserId : userInfo.userId,
        followedId: targetUserId,
        roomId: ''
      };
      const followData = await getFollowState(currentUserId, targetUserId);
      if (!followData?.blacklistType) {
        const res = await UnFollows(objFollow);
        if (res.code === 200) {
          message.success(trans('unFollowSuccess'), 3);
          await fetchConcernCount(String(userInfo?.userId));
          await loadData(Number(pageParams.type), pageParams.pageNum, true);
        } else {
          console.error('取消关注失败');
        }
      }
    } catch (error) {
      console.error('取消关注失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const tabConfig = [
    {
      key: 1,
      label: `${trans('mutualFollowC')}（${concernCountData?.mutualFollowCount || 0}）` //互关
    },
    {
      key: 2,
      label: `${trans('follow')}（${concernCountData?.followingCount || 0}）` //关注
    },
    {
      key: 3,
      label: `${trans('fans')}（${concernCountData?.followerCount || 0}）` //粉丝
    }
  ];

  const renderFollowButton = (tabItem: { key: number; label: string }, item: ConcernPersonalData) => {
    if (userInfo?.userId === currentUserId) {
      //查看自己主页
      if (tabItem.key === 1) {
        return null;
      } else if (tabItem.key === 2) {
        if (Number(item.followStatus) === 0) {
          return (
            <Button
              type="default"
              className="min-w-[80px] border-none!"
              onClick={() => {
                setIsModalOpen(true);
                // handleUnfollow(item.userId, index);
              }}
            >
              {/* 取消关注 */}
              {trans('unFollow')}
            </Button>
          );
        } else if (Number(item.followStatus) === 1) {
          return (
            <Button
              type="default"
              className="min-w-[80px] border-none!"
              onClick={() => {
                setIsModalOpen(true);
                // handleUnfollow(item.userId, index);
              }}
            >
              {/* 互相关注 */}
              {trans('mutualFollow')}
            </Button>
          );
        } else if (Number(item.followStatus) === 2) {
          return null;
        }
        //  else if (Number(item.followStatus) === -1) { //这个不会出现
        //   return (
        //     <Button className="text-white" onClick={() => handleUnfollow(item.userId, index)}>
        //       关注
        //     </Button>
        //   );
        // }
      } else if (tabItem.key === 3) {
        if (Number(item.followStatus) === 1) {
          return (
            <Button
              type="default"
              className="min-w-[80px] border-none!"
              onClick={() => {
                setIsModalOpen(true);
                // handleUnfollow(item.userId, index);
              }}
            >
              {/* 互相关注 */}
              {trans('mutualFollow')}
            </Button>
          );
        } else if (Number(item.followStatus) === 2) {
          return (
            <Button type="default" className="min-w-[80px] border-none! bg-red-500! text-white!">
              {'关注 '}
              {trans('following')}
            </Button>
          );
        } else if (Number(item.followStatus) === -1) {
          return (
            <Button
              type="default"
              className="min-w-[80px] border-none! bg-red-500! text-white!"
              onClick={() => {
                setIsModalOpen(true);
                // handleFollow(item.userId, index);
              }}
            >
              {/* 回关 */}
              {trans('followBack')}
            </Button>
          );
        }
      }
    } else {
      if (Number(item.followStatus) === 0) {
        return (
          <Button
            className="min-w-[80px] border-none! text-white"
            type="default"
            onClick={() => {
              setIsModalOpen(true);
              // handleUnfollow(item.userId, index)
            }}
          >
            {/* 取消关注 */}
            {trans('unFollow')}
          </Button>
        );
      } else if (Number(item.followStatus) === 1) {
        return (
          <Button
            type="default"
            className="min-w-[80px] border-none!"
            onClick={() => {
              setIsModalOpen(true);
              // handleUnfollow(item.userId, index);
            }}
          >
            {/* 互相关注 */}
            {trans('mutualFollow')}
          </Button>
        );
      } else if (Number(item.followStatus) === -1) {
        return (
          <Button
            type="primary"
            className="min-w-[80px] border-none! bg-red-500! text-white!"
            onClick={() => {
              setIsModalOpen(true);
              // handleFollow(item.userId, index);
            }}
          >
            {/* 关注 */}
            {trans('follow')}
          </Button>
        );
      } else if (Number(item.followStatus) === 2 && item.userId === currentUserId) {
        return null;
        // (
        //   <Button
        //     type="default"
        //     onClick={() => {
        //       handleUnfollow(item.userId, index);
        //     }}
        //   >
        //     {trans('mutualFollow')}
        //   </Button>
        // );
      }
    }
  };

  const items: TabsProps['items'] = tabConfig.map((tabItem) => ({
    key: String(tabItem.key),
    label: tabItem.label,
    children: (
      <div className="w-full">
        <div className={`border-b ${themeMode === 'dark' ? 'txt-[#FFFFFF] border-[#252525]' : 'border-[#F9F9F9]'}`} />

        <div className="mt-[27px] flex flex-col" style={{ minHeight: 185 }}>
          <ul className="space-y-4">
            {dataMap[tabItem.key].list.length === 0 ? (
              <Flex vertical justify="center" align="center">
                <Empty description={tCommon('other.noData')} image={Empty.PRESENTED_IMAGE_SIMPLE} />
              </Flex>
            ) : (
              dataMap[tabItem.key].list.map((item) => (
                <li key={item.userId} className="flex items-center space-x-3 md:space-x-6">
                  <Link href={`/personal/${item.userId}`}>
                    <Image
                      width={40}
                      height={40}
                      preview={false}
                      src={`${item.avatarUrl || ''}?imageMogr2/format/webp/quality/60/`}
                      alt="avatar"
                      className="rounded-full object-cover md:h-12 md:w-12"
                    />
                  </Link>

                  <div>
                    <div className="flex items-center space-x-2 md:space-x-4">
                      <Link href={`/personal/${item.userId}`}>
                        <Text style={{ maxWidth: screens.md ? '100%' : 120 }} ellipsis>
                          {item.nickname}
                        </Text>
                      </Link>
                      {item.oauthInfos
                        ? item.oauthInfos.map((oauth: AuthItem) => {
                            return (
                              <Avatar
                                src={utils.iconMatchUrl(oauth.type)}
                                key={oauth.type}
                                alt="metamask"
                                className="aspect-square flex-shrink-0"
                                style={{ marginLeft: '5px', width: '14px', height: '14px' }}
                                size={14}
                                shape="square"
                                onClick={() => {
                                  if (oauth.url) {
                                    window.open(oauth.url, '_blank');
                                  }
                                }}
                              />
                            );
                          })
                        : ''}
                    </div>
                    <Text className="md:text-base">{item.lastPrice.includes('--') ? '--' : '$' + item.lastPrice}</Text>
                  </div>

                  <div className="ml-auto">
                    {/* 自己的账号不显示按钮 */}
                    {renderFollowButton(tabItem, item)}
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
        <div className="my-5 flex items-center justify-center">
          <Pagination
            onChange={handlePageChange}
            className="custom-pagination"
            current={pageParams.pageNum}
            total={total}
            hideOnSinglePage={true}
            defaultPageSize={pageParams.pageSize}
            showSizeChanger={false}
            pageSizeOptions={['bottomCenter']}
          />
        </div>
      </div>
    )
  }));
  return (
    <div style={{ minWidth: '320px' }}>
      <Tabs
        defaultActiveKey="1"
        tabBarStyle={{
          padding: 0,
          margin: 0,
          height: 36 // 设置固定高度
        }}
        onChange={onTabChange}
        items={items}
      />
      <ModalTip
        isModalOpen={isModalOpen}
        cancel={handleTipCancel}
        redirectDownLoadPage={true}
        options={{
          tipTitle: trans('downloadCreatorX'),
          tipContent: trans('tipOnlyInApp'),
          btnText: trans('goDownload')
        }}
      ></ModalTip>
    </div>
  );
};
export default React.memo(PersonalList);
