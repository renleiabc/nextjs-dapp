'use client';

import '@ant-design/icons';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Avatar, Button, Grid, Result, Spin, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import ModalTip from '@/components/common/ModalTip';
import {
  addFollows,
  editUserInfo,
  getFollowUser,
  getReservationList,
  getUserInfos,
  UnFollows
} from '@/plugins/request/client/api';
import utils from '@/plugins/utils';
import { useAppSelector } from '@/store/hooks';
import { useTheme } from '@/theme/ThemeContext';
import { AuthItem, FollowUserData, LiveReservationData, UserInfo } from '@/types';
import EditPersonalForm from './EditPersonalForm';
import PersonalList from './PersonalList';
import PersonalReserveLive from './PersonalReserveLive';

const { Text } = Typography;

interface PersonalCenterProps {
  id: string;
}
const { useBreakpoint } = Grid;
const PersonalCenter: React.FC<PersonalCenterProps> = ({ id }) => {
  const { themeMode } = useTheme();
  const [showEditPersonalForm, setShowEditPersonalFormModal] = useState(false);
  const [showPersonalReserveLive, setShowPersonalReserveLiveModal] = useState(false);

  const currentUserInfo = useAppSelector((state) => state.common);
  console.log('PersonalCenter', id);
  const [loading, setLoading] = useState(false);
  const [targetUserInfo, setTargetUserInfo] = useState<UserInfo>({} as UserInfo);
  const [followState, setFollowState] = useState<FollowUserData>({} as FollowUserData);
  const searchParams = useSearchParams();
  const fromShare = searchParams.get('fromShare');
  const shareStatus = searchParams.get('status');
  const [liveReservationData, setLiveReservationData] = useState<LiveReservationData[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const sysUser = currentUserInfo?.userInfo?.sysUser;
  const trans = useTranslations('personal');
  const screens = useBreakpoint();

  const handleTipCancel = () => setIsModalOpen(false);
  const initFollowState = async (sourceUserId: number, targetUserId: number) => {
    try {
      if (!sourceUserId || !targetUserId) return;
      console.log('~PersonalCenter~initFollowState', sourceUserId, targetUserId);
      const res = await getFollowUser(sourceUserId, targetUserId);
      console.log('~PersonalCenter~initFollowState', res);
      if (res.code === 200 && res.data) {
        setFollowState(res.data);
      }
    } catch (error) {
      console.error('获取用户信息失败:', error);
    }
  };

  const initData = async (userId: string) => {
    try {
      if (!userId) return;
      console.log('~PersonalCenter~initData', userId);
      const res = await getUserInfos(userId);
      console.log('~PersonalCenter~initData', res);
      if (res.code === 200 && res.data) {
        setTargetUserInfo(res.data);
      }
    } catch (error) {
      console.error('获取用户信息失败:', error);
    }
  };

  const getLiveRes = async (userId: string) => {
    try {
      if (!userId) return;
      console.log('~PersonalCenter~getLiveRes', userId);
      const res = await getReservationList(userId);

      console.log('~PersonalCenter~getLiveRes', res);
      if (res.code === 200 && Array.isArray(res.rows)) {
        setLiveReservationData(res.rows);
      }
    } catch (error) {
      console.error('获取用户信息失败:', error);
    }
  };
  const editInfo = async (userInfo: UserInfo) => {
    try {
      setLoading(true);
      const res = await editUserInfo(userInfo);
      console.log('🚀 ~ personal ~ editUserInfo ~ res:', res);
      if (res.code === 200 && res.data) {
        setShowEditPersonalFormModal(false);
        await initData(String(sysUser?.userId));
      }
    } catch (error) {
      setShowEditPersonalFormModal(true);
      console.log('保存失败', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log('~PersonalCenter~useEffect~initFollowState', sysUser?.userId, id);
    if (!sysUser?.userId) return;
    try {
      setLoading(true);
      initFollowState(Number(sysUser?.userId), Number(id));
      initData(id);
      if (sysUser?.userId !== Number(id)) {
        getLiveRes(id);
      }
    } catch (error) {
      console.log('初始化失败', error);
    } finally {
      setLoading(false);
    }
  }, [id, sysUser]);

  useEffect(() => {
    if (fromShare && shareStatus === '1') {
      setShowPersonalReserveLiveModal(true);
    }
  }, [fromShare, shareStatus]);
  const handleEditInfo = (userInfo: UserInfo) => {
    console.log('~PersonalCenter~handleEditInfo', userInfo);
    editInfo(userInfo);
  };
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleFollowAction = async () => {
    if (!sysUser?.userId) return;
    //followerId 关注者id 、followedId 被关注者id 、"roomId": 从直播间添加需要传
    const objFollow = { followerId: sysUser.userId, followedId: Number(id), roomId: '' };

    try {
      setLoading(true);

      if (followState.canViewWork) {
        if (followState.relationshipStatus == 0) {
          const res = await addFollows(objFollow);
          if (res.code === 200) {
            console.log('关注成功');
            await initFollowState(Number(sysUser?.userId), Number(id));
          }
        } else {
          const res = await UnFollows(objFollow);
          if (res.code === 200) {
            console.log('取消关注');
            await initFollowState(Number(sysUser?.userId), Number(id));
          }
        }
      }
    } catch (error) {
      console.log('初始化失败', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`w-full text-left ${screens.md ? 'p-[20px]' : ''}`}>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-left text-[20px]">
          {String(sysUser?.userId) != id ? trans('authorHomepage') : trans('personalCenter')}
        </h1>
        {sysUser && String(sysUser?.userId) !== id && liveReservationData && liveReservationData.length > 0 && (
          <Button
            type="primary"
            className="min-w-[80px] bg-blue-500 text-white"
            onClick={() => setShowPersonalReserveLiveModal(true)}
          >
            {trans('reserveLiveStream')}
          </Button>
        )}
      </div>
      <div className={`border-b ${themeMode === 'dark' ? 'border-[#252525]' : 'border-[#F9F9F9]'}`} />
      {followState && followState?.canViewWork === false ? (
        <Result status="403" title="403" subTitle={trans('noPermissionAccess')} />
      ) : (
        <Spin spinning={loading} className="w-full">
          <div className="my-4 flex items-center">
            <div className="rounded-full border-0 object-cover outline-none">
              <Avatar size={60} src={`${targetUserInfo?.avatarUrl}?imageMogr2/format/webp/quality/60/`} />
            </div>
            <div className="mr-2 ml-4">
              <div className={`flex flex-wrap items-center ${screens.md ? 'nowrap whitespace-nowrap' : 'flex-wrap'}`}>
                <span className="text-sm font-normal">{targetUserInfo?.nickname}</span>
                <div className="flex items-center">
                  {targetUserInfo.isPoster && (
                    <Avatar
                      src="/images/ambassador.png"
                      alt="metamask"
                      className="aspect-square flex-shrink-0"
                      size={14}
                      shape="square"
                      style={{ marginLeft: '10px', width: '14px', height: '14px' }}
                    />
                  )}
                  {targetUserInfo.participantOfflineActivity && (
                    <Avatar
                      src="/images/participantOfflineActivity.png"
                      alt="metamask"
                      className="aspect-square flex-shrink-0"
                      size={14}
                      shape="square"
                      style={{ marginLeft: '10px', width: '14px', height: '14px' }}
                    />
                  )}
                  {targetUserInfo.oauthInfos
                    ? targetUserInfo.oauthInfos.map((oauth: AuthItem) => {
                        return (
                          <Avatar
                            src={utils.iconMatchUrl(oauth.type)}
                            key={oauth.type}
                            alt="metamask"
                            className="aspect-square flex-shrink-0"
                            style={{ marginLeft: '10px', width: '14px', height: '14px' }}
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
              </div>
              <Text type="secondary" copyable={{ text: targetUserInfo.walletAddress || '' }}>
                {utils.shortenText(targetUserInfo.walletAddress || '')}
              </Text>
            </div>
            {sysUser && String(sysUser?.userId) === id ? (
              <Button
                type="primary"
                className="ml-auto min-w-[80px] bg-blue-500 text-left text-white"
                onClick={() => setShowEditPersonalFormModal(true)}
              >
                {trans('edit')}
              </Button>
            ) : (
              <div className={`mt-2 ml-auto flex max-w-full items-center justify-end md:pl-5`}>
                <Button
                  className={`h-[30px] min-w-[80px] justify-end border-none! ${followState && followState?.relationshipStatus === 0 ? 'bg-red-500! text-white!' : ''}`}
                  onClick={() => setIsModalOpen(true)}
                >
                  {followState && followState?.relationshipStatus === 0 ? trans('follow') : trans('unFollow')}
                </Button>
              </div>
            )}
          </div>

          <div className="mt-4 mb-4">{targetUserInfo?.bio || ''}</div>
          {showEditPersonalForm && (
            <EditPersonalForm
              userInfo={targetUserInfo}
              onClose={() => setShowEditPersonalFormModal(false)}
              onSave={(userInfo) => {
                handleEditInfo(userInfo);
              }}
            />
          )}
          {showPersonalReserveLive && liveReservationData.length > 0 && (
            <PersonalReserveLive
              userInfo={targetUserInfo}
              liveReservationData={liveReservationData}
              getLiveRes={getLiveRes}
              onClose={() => setShowPersonalReserveLiveModal(false)}
            />
          )}
          {targetUserInfo && targetUserInfo.userId && sysUser && sysUser.userId && (
            <PersonalList
              relationshipStatus={followState && followState?.relationshipStatus}
              userInfo={targetUserInfo}
              currentUserId={sysUser?.userId}
              setLoading={setLoading}
            />
          )}
        </Spin>
      )}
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

export default PersonalCenter;
