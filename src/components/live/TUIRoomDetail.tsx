'use client';

import React from 'react';
import { LoadingOutlined } from '@ant-design/icons';
import TUIRoomEngine, {
  TUILiveConnectionManagerEvents,
  TUIRoomEvents,
  TUIRoomType,
  TUIVideoStreamType
} from '@tencentcloud/tuiroom-engine-js';
import { Col, Flex, message, Row, Spin } from 'antd';

import Container from '@/components/common/Container';
import ChatListCell from '@/components/live/ChatListCell';
import GifListCell from '@/components/live/GifListCell';
import OnlineUserCell from '@/components/live/OnlineUserCell';
import RoomHeadCell from '@/components/live/RoomHeadCell';
import RoomPasswordModal from '@/components/live/RoomPasswordModal';
import { getUserSig, handleBattlePk, handleLiveDetail } from '@/plugins/request/client/api';
import { CurrentUser } from '@/types/common';
import { LiveRoomInfo, MemberInfo, PKInfo, Seat, TopDonatorInfo, UserDetailsResponse } from '@/types/live';
import { decrypt } from '@/utils/crypto';
import FullscreenSVGA from './FullscreenSVGA';
import PkProgress from './PkProgress';
import SeatedUserCell from './SeatedUserCell';

const TAG = '🚀~ TUIRoomDetail ~🚀';
interface TUIRoomDetailProps {
  roomId: string;
  navigate: any;
  userInfo: CurrentUser | null;
  onAnchorToken: (id: number) => void;
  t: (key: string) => string;
  fromShare?: boolean | false;
  needPassword?: boolean | false;
}

interface TUIRoomDetailState {
  timRef: any | null;
  isLoading: boolean;
  trigger: number;
  url: string;
  onlineCount: number;
  members: MemberInfo[];
  likesCount: number;
  topDonators: TopDonatorInfo[];
  liveRoomInfo: LiveRoomInfo | null;
  followed: boolean | false;
  seatedInfo: any | null;
  userDetail: UserDetailsResponse | null;
  participants: Seat[];
  userVolumeList: { userId: string; volume: number }[];
  showPasswordModal: boolean;
  pkInfo: PKInfo | null;
  forceQuitUserId: number | null;
}

const getGridLayout = (count: number) => {
  if (count < 1) return { cols: 1, rows: 1 };
  if (count === 1) return { cols: 1, rows: 1 };
  if (count === 2) return { cols: 2, rows: 1 }; // 2人横向排列
  if (count <= 4) return { cols: 2, rows: 2 }; // 3-4人2x2网格
  if (count <= 6) return { cols: 3, rows: 2 };
  return { cols: 3, rows: 3 };
};
const getGridRowHeight = (count: number) => {
  let _row = 1;
  let _h = 295;
  if (count > 2 && count <= 6) {
    _row = 2;
    _h = 299;
  } // 2人横向排列
  if (count > 6) {
    _h = 303;
    _row = 3;
  }
  if (count <= 2) {
    const heightRow = `calc((100vh - ${_h}px) / ${_row})`;
    const widthColumn = `calc((100vh - ${_h}px) / ${_row} * 9 / 16)`;
    return { widthColumn, heightRow };
  }
  const heightRow = `calc((100vh - ${_h}px) / ${_row})`;
  const widthColumn = `calc((100vh - ${_h}px) / ${_row})`;
  return { widthColumn, heightRow };
};

const getVolumeByUserId = (userVolumeList: { userId: string; volume: number }[], userId: string): number => {
  const userVolume = userVolumeList.find((item) => item.userId === userId);
  return userVolume ? userVolume.volume : 0; // 找不到返回0
};

class TUIRoomDetail extends React.Component<TUIRoomDetailProps, TUIRoomDetailState> {
  engineRef: TUIRoomEngine | null = null;
  liveConnectionManager: any = null;
  initTimer: any | null = null;
  currentRoomId: string | null = null;
  lastFilterParticipantsCount: number = -1;
  constructor(props: TUIRoomDetailProps) {
    super(props);
    this.state = {
      timRef: null,
      trigger: Date.now(),
      url: '',
      onlineCount: 0,
      members: [],
      likesCount: 0,
      topDonators: [],
      liveRoomInfo: null,
      followed: false,
      isLoading: false,
      seatedInfo: null,
      userDetail: null,
      participants: [],
      userVolumeList: [],
      showPasswordModal: false,
      pkInfo: null,
      forceQuitUserId: null
    };
  }

  async componentDidMount(): Promise<Promise<void>> {
    await this.exitRoom();
    await this.ready();
  }
  async componentDidUpdate(prevProps: TUIRoomDetailProps, prevState: TUIRoomDetailState) {
    const shouldLog =
      prevState.likesCount !== this.state.likesCount ||
      prevState.onlineCount !== this.state.onlineCount ||
      prevState.members !== this.state.members ||
      prevState.participants !== this.state.participants ||
      prevState.userVolumeList !== this.state.userVolumeList;

    if (shouldLog) {
    }
  }

  async componentWillUnmount(): Promise<void> {
    await this.exitRoom();
  }

  async ready() {
    try {
      this.setState({ isLoading: true });
      const { roomId, userInfo, onAnchorToken, fromShare } = this.props;
      if (!userInfo) {
        return;
      }
      const liveDetailResponse = await handleLiveDetail(roomId);
      if (liveDetailResponse.code === 200) {
        const liveRoomInfo = liveDetailResponse.data;
        console.log(`${TAG}liveRoomInfo~`, liveRoomInfo);
        const battleInfo = await handleBattlePk(roomId);
        console.log(`${TAG}handleBattlePk~`, battleInfo);
        if (battleInfo.code === 200) {
          if (battleInfo.data) {
            const { startTime, duration, participants, currentTime } = battleInfo.data;
            const safeParticipants: any[] = Array.isArray(participants) ? participants : [];
            // 查找主播
            const anchorParticipant = safeParticipants.find((p) => Number(p.anchorId) === liveRoomInfo.anchorId);

            // 其他参与者
            const otherParticipants = safeParticipants.filter((p) => Number(p.anchorId) !== liveRoomInfo.anchorId);
            console.log(
              `${TAG}handleBattlePk battleInfo~`,
              `${JSON.stringify(anchorParticipant)}`,
              `${JSON.stringify(otherParticipants)}`
            );
            this.setState({
              pkInfo: {
                startTime: new Date(startTime).getTime(), // 单位：秒时间戳
                currentTime: currentTime == null || currentTime == 0 ? Date.now() : currentTime,
                duration: duration, // 倒计时总时长（毫秒）
                anchorA: {
                  avatarId: anchorParticipant?.anchorId,
                  name: anchorParticipant?.nickName,
                  score: anchorParticipant?.score || 0
                },
                anchorB: {
                  avatarId: otherParticipants[0]?.anchorId,
                  name: otherParticipants[0]?.nickName,
                  score: otherParticipants[0]?.score || 0
                }
              }
            });
          } else {
            this.setState({ pkInfo: null });
          }
        }

        if (liveRoomInfo && liveRoomInfo.password && !fromShare) {
          //分享过来的，不需要密码，直接进
          this.setState({
            liveRoomInfo: liveRoomInfo,
            followed: liveRoomInfo.isFollowed
          });
          this.setState({ showPasswordModal: true });
          return;
        } else {
          this.setState(
            {
              liveRoomInfo: liveRoomInfo,
              followed: liveRoomInfo.isFollowed
            },
            () => {
              this.login();
              if (liveRoomInfo.anchorToken) {
                onAnchorToken(liveRoomInfo.anchorToken.id);
              }
            }
          );
        }
      } else {
        this.setState({ isLoading: false });
      }
    } catch (error) {
      this.setState({ isLoading: false });
      this.props.navigate.replace('/live');
      console.log(TAG, 'ready()', error);
    }
  }

  //离开房间
  async exitRoom() {
    try {
      if (this.engineRef) {
        await this.engineRef.exitRoom();
        await TUIRoomEngine.logout();
      }
    } catch (error) {
      console.log(TAG, 'exitRoom()', error);
    } finally {
      this.removeListen();
      this.engineRef = null;
      this.setState({ timRef: null });
    }
  }

  async updateSeatInfo(userId: string) {
    if (!this.engineRef) {
      return;
    }

    const { liveRoomInfo } = this.state;

    try {
      const userInfo = await this.engineRef.getUserInfo({ userId: userId });
      const newData = {
        userId: userInfo.userId,
        isAudio: userInfo.hasAudioStream,
        isVideo: userInfo.hasVideoStream,
        userName: userInfo.userName || (userId === String(liveRoomInfo?.anchorId) ? liveRoomInfo?.anchorName : ''),
        avatarUrl: userInfo.avatarUrl
      };
      console.log(TAG, 'updateSeatInfo', userId, newData);
      this.setState((prevState) => {
        const existingParticipant = prevState.participants.find((item) => item.userId === userId);

        // 如果用户不存在于participants中，无需更新
        if (!existingParticipant) {
          setTimeout(() => {
            this.startVideo(userId, `remote_${userId}`);
          }, 0);
          return {
            participants: [...prevState.participants, newData]
          };
        }

        // 检查音视频状态是否发生变化
        const hasMediaChanged =
          existingParticipant.isAudio !== newData.isAudio || existingParticipant.isVideo !== newData.isVideo;

        // 检查用户信息是否发生变化
        const hasInfoChanged =
          existingParticipant.userName !== newData.userName || existingParticipant.avatarUrl !== newData.avatarUrl;

        // 如果没有变化，避免不必要的重渲染
        if (!hasMediaChanged && !hasInfoChanged) {
          return null;
        }

        // 更新participants数组
        const updatedParticipants = prevState.participants.map((item) =>
          item.userId === userId ? { ...item, ...newData } : item
        );

        // 如果音视频状态发生变化，需要重新调用startVideo
        if (hasMediaChanged) {
          // 使用setTimeout确保在状态更新完成后执行
          setTimeout(() => {
            this.startVideo(userId, `remote_${userId}`);
          }, 0);
        }
        return {
          participants: updatedParticipants
        };
      });
    } catch (error) {
      console.error(TAG, `Failed to get user info for ${userId}`, error);
    }
  }

  //登录
  async login() {
    try {
      const { userInfo } = this.props;
      if (!userInfo) {
        return;
      }
      const res = await getUserSig();
      if (res.code === 200 && res.data) {
        await TUIRoomEngine.login({
          sdkAppId: res.data.SDKAppID,
          userId: String(userInfo.sysUser.userId),
          userSig: res.data.userSig
        });
        console.log(`${TAG} this.handleEngineReady`);
        TUIRoomEngine.once('ready', this.handleEngineReady);
      }
    } catch (error) {
      this.toastErr(error);
    }
  }

  handleEngineReady = async () => {
    const { roomId } = this.props;
    try {
      console.log(TAG, 'roomId:', roomId);
      const { liveRoomInfo } = this.state;
      this.engineRef = TUIRoomEngine.getInstance();
      const timRef = this.engineRef.getTIM();
      this.setState({ timRef: timRef });

      if (this.engineRef) {
        this.liveConnectionManager = this.engineRef.getLiveConnectionManager();
      }
      if (liveRoomInfo) {
        this.addListen();
      }
      const res = await this.engineRef.enterRoom({
        roomId,
        roomType: TUIRoomType.kLive
      });
      console.log(TAG, '进房成功', res);
      if (!liveRoomInfo) {
        console.warn(TAG, 'liveRoomInfo 为空，跳过后续操作');
        return;
      }

      try {
        const txSeatList = (await this.engineRef?.getSeatList()) || [];
        const seatList = txSeatList
          ?.filter((item) => item.userId)
          .map((item: any) => ({
            userId: item.userId,
            isAudio: item.hasAudioStream,
            isVideo: item.hasVideoStream,
            userName: item.userName || '',
            avatarUrl: item.avatarUrl || ''
          }));
        console.log(`${TAG}getSeatList~seatList:`, seatList);
        this.setState({ participants: seatList });
        seatList.forEach(async (item) => {
          if (item.userId) {
            await this.updateSeatInfo(item.userId);
          }
        });
      } catch (error) {
        console.warn(TAG, '获取 seatList 失败', error);
      }
    } catch (error: any) {
      console.error(TAG, 'handleEngineReady 失败', error);
      this.toastErr(error);
    }
  };

  // 添加密码验证处理方法
  private handlePasswordConfirm = async (password: string) => {
    const { liveRoomInfo } = this.state;
    const { t } = this.props;
    const decryptedPassword = decrypt(liveRoomInfo?.password || '', `${liveRoomInfo?.anchorId}`);
    if (decryptedPassword != password) {
      message.error(t('t30'));
      return;
    }
    try {
      // 验证密码（调用您的 API）
      this.setState({
        showPasswordModal: false
      });
      const liveRoomInfo = this.state.liveRoomInfo;
      await this.login();
      const { onAnchorToken } = this.props;
      if (liveRoomInfo && liveRoomInfo.anchorToken) {
        onAnchorToken(liveRoomInfo.anchorToken.id);
      }
    } catch (error) {
      console.error('密码验证失败', error);
    }
  };

  private handlePasswordCancel = () => {
    this.setState({ showPasswordModal: false });
    // 密码验证取消，返回直播间列表
    this.props.navigate.replace('/live');
  };

  //开始视频
  async startVideo(userId: string, view: string) {
    if (!this.engineRef) {
      return;
    }
    if (!document.getElementById(view)) {
      console.log(TAG, `视图 ${view} 不存在`);
      return;
    }
    try {
      this.setState({ isLoading: false });
      await Promise.all([
        this.engineRef.setRemoteVideoView({
          userId,
          streamType: TUIVideoStreamType.kCameraStream,
          view
        }),
        this.engineRef.startPlayRemoteVideo({
          userId,
          streamType: TUIVideoStreamType.kCameraStream
        })
      ]);
      try {
        const el = document.getElementById(`video_${userId}`);
        if (el) {
          if (this.state.participants.length >= 2) {
            el.style.objectFit = 'cover';
          } else {
            el.style.objectFit = 'contain';
          }
        }
      } catch (error) {
        console.log(TAG, error);
      }
    } catch (error) {
      console.log(TAG, '播放失败' + error);
    } finally {
      this.setState({ isLoading: false });
    }
  }

  renderVideo() {
    const { participants } = this.state;

    const filterParticipants = participants.filter((item) => item.userId);
    console.log(TAG, 'renderVideo', participants, filterParticipants);
    filterParticipants.forEach(async (item) => {
      await this.startVideo(item.userId, `remote_${item.userId}`);
    });
  }

  toastErr(rawError: any) {
    this.setState({ isLoading: false });
    const error = {
      code: rawError.code || rawError.error_code || rawError.Error?.Code,
      message: rawError.message || rawError.error_message || rawError.Error?.Message,
      requestId: rawError.requestId || rawError.request_id || rawError.RequestId
    };
    if (error.message) {
      message.error(error.message);
    }
  }

  private onUserVideoStateChanged = async (event: any) => {
    const { userId, hasAudio, hasVideo } = event;
    if (userId) {
      console.log(`${TAG}event ~ onUserVideoStateChanged`, event);
      if (!this.engineRef) {
        return;
      }
      const { liveRoomInfo } = this.state;

      const userInfo = await this.engineRef.getUserInfo({ userId: userId });
      const newData = {
        userId: userInfo.userId,
        isAudio: hasAudio || userInfo.hasAudioStream,
        isVideo: hasVideo,
        userName: userInfo.userName || (userId === String(liveRoomInfo?.anchorId) ? liveRoomInfo?.anchorName : ''),
        avatarUrl: userInfo.avatarUrl
      };
      console.log(`${TAG}event~onUserVideoStateChanged~userInfo`, userInfo);
      this.setState((prevState) => ({
        participants: prevState.participants.map((item) => (item.userId === userId ? newData : item))
      }));
      setTimeout(() => {
        this.startVideo(userId, `remote_${userId}`);
      }, 1000);
    }
  };
  private onUserAudioStateChanged = async (event: any) => {
    const { userId, hasAudio, hasVideo } = event;
    if (userId) {
      const { liveRoomInfo } = this.state;
      console.log(`${TAG} ~ event ~ onUserAudioStateChanged-----`, event);
      if (!this.engineRef) {
        return;
      }
      const userInfo = await this.engineRef.getUserInfo({ userId: userId });
      const newData = {
        userId: userInfo.userId,
        isAudio: hasAudio,
        isVideo: hasVideo || userInfo.hasVideoStream,
        userName: userInfo.userName || (userId === String(liveRoomInfo?.anchorId) ? liveRoomInfo?.anchorName : ''),
        avatarUrl: userInfo.avatarUrl
      };
      console.log(`${TAG} ~ event ~ onUserAudioStateChanged ~ userInfo`, userInfo);
      this.setState((prevState) => ({
        participants: prevState.participants.map((item) => (item.userId === userId ? newData : item))
      }));
      setTimeout(() => {
        this.startVideo(userId, `remote_${userId}`);
      }, 1000);
    }
  };

  private onUserVoiceVolumeChanged = ({ userVolumeList }: { userVolumeList: { userId: string; volume: number }[] }) => {
    this.setState((prevState) => {
      const isEqual = JSON.stringify(prevState.userVolumeList) === JSON.stringify(userVolumeList);
      return isEqual ? null : { userVolumeList };
    });
  };

  private onRoomDismissed = async (event: any) => {
    console.log(TAG, `房间已解散，直播结束,${JSON.stringify(event)}`);
    this.props.navigate.replace('/live');
  };
  private onRemoteUserEnterRoomChanged = async ({}: { roomId: string; userInfo: any }) => {
    // console.log(`${TAG} ~ event ~ onRemoteUserEnterRoomChanged-----`, roomId, userInfo);
  };

  private onRemoteUserLeaveRoomChanged = async ({}: { roomId: string; userInfo: any }) => {
    // console.log(`${TAG} ~ event ~ onRemoteUserLeaveRoomChanged-----`, roomId, userInfo);
  };
  private onConnectionUserListChanged = async ({
    connectedList,
    joinedList,
    leavedList
  }: {
    connectedList: any[];
    joinedList: any[];
    leavedList: any[];
  }) => {
    if (!this.engineRef) {
      return;
    }

    const seatList = [];
    for (const seat of connectedList) {
      try {
        const parseSeat = JSON.parse(seat);
        const userInfo = await this.engineRef.getUserInfo({ userId: parseSeat.userId });
        seatList.push({
          userId: parseSeat.userId,
          userName: parseSeat.userName,
          avatarUrl: parseSeat.avatarUrl,
          isAudio: userInfo.hasAudioStream,
          isVideo: userInfo.hasVideoStream
        });
      } catch (error) {
        console.error(TAG, '解析用户信息失败', error);
      }
    }
    console.log(`${TAG} ~ event ~ onConnectionUserListChanged-----`, connectedList, joinedList, leavedList, seatList);
    this.setState({ participants: seatList }, () => {
      this.renderVideo();
    });

    if (connectedList.length == 0 && leavedList.length > 0) {
      const { liveRoomInfo } = this.state;
      await this.updateSeatInfo(String(liveRoomInfo?.anchorId));
    }
  };

  private onSeatListChanged = ({ seatList }: { seatList: Seat[] }) => {
    const validParticipants = seatList.filter((item) => item.userId && item.avatarUrl);
    console.log(`${TAG} ~ event ~ onSeatListChanged-----`, validParticipants);
    this.setState({ participants: validParticipants });
    validParticipants.forEach(async (item) => {
      if (item.userId) {
        await this.updateSeatInfo(item.userId);
      }
    });
  };

  private handleChangeTrigger = (url: string, trigger: number) => {
    this.setState({ url, trigger });
  };

  private handleChangeData = (data: any) => {
    console.log(`${TAG} ~ handleChangeData data:`, data);
    const { liveRoomInfo } = this.state;
    if (data && data.BattleType === 'AfterStartBattle') {
      const scoreList = [...data.anchorA.score, ...data.anchorB.score];
      const anscore = scoreList.find((item: any) => String(item.userId) === String(liveRoomInfo?.anchorId));
      const otscore = scoreList.find((item: any) => String(item.userId) !== String(liveRoomInfo?.anchorId));
      data.anchorA.score = anscore && anscore.score ? anscore.score : 0;
      data.anchorB.score = otscore && otscore.score ? otscore.score : 0;
      this.setState({ pkInfo: { ...data }, forceQuitUserId: data.forceQuitUserId });
    } else if (data && data.BattleType === 'ScoreUpdate') {
      const scoreList = [...data.anchorA.score, ...data.anchorB.score];
      const anscore = scoreList.find((item: any) => String(item.userId) === String(liveRoomInfo?.anchorId));
      const otscore = scoreList.find((item: any) => String(item.userId) !== String(liveRoomInfo?.anchorId));
      // 保留原有 pkInfo 信息，仅更新分数字段
      this.setState((prevState) => {
        console.log(`${TAG} ~ handleChangeData ~ scoreUpdate 后，旧的prevState值:`, prevState);
        if (!prevState.pkInfo) return null; // 如果之前没有 pkInfo，不做处理
        const newPkInfo = { ...prevState.pkInfo };
        // 仅在新数据存在且有效时更新分数
        if (anscore && anscore.score) {
          console.log(`${TAG} handleChangeData scoreUpdate 后，anchorA-score值:`, anscore.score);
          newPkInfo.anchorA.score = anscore.score;
        }
        if (otscore && otscore.score) {
          console.log(`${TAG}~ handleChangeData scoreUpdate 后，anchorB-score值:`, otscore.score);
          newPkInfo.anchorB.score = otscore.score;
        }
        return { pkInfo: newPkInfo, forceQuitUserId: data.forceQuitUserId };
      });
    } else if (data && data.BattleType === 'AfterForceQuitBattle') {
      console.log(`${TAG} ~ handleChangeData AfterForceQuitBattle:`, data);
      this.setState({ forceQuitUserId: data.forceQuitUserId });
      // 延迟5秒后执行状态更新
      setTimeout(() => {
        this.setState({ pkInfo: null });
      }, 5000);
    } else if (data && data.BattleType === 'AfterEndBattle') {
      // 延迟5秒后执行状态更新
      setTimeout(() => {
        this.setState({ pkInfo: null });
      }, 5000);
    } else if (data && data.messageType === 'ROOM_SEAT') {
      const pkMembers = data.pkMembers;
      console.log(`${TAG} ~ handleChangeData ~pkMembers~~~`, `${pkMembers}`);
      pkMembers.forEach(async (item: { userId: any; joinTime: any; nickname: any }) => {
        const { userId } = item;
        if (userId) {
          this.updateSeatInfo(userId);
        }
      });
    } else {
      this.setState((prevState) => {
        const nextState = {
          likesCount: data.likesCount !== undefined ? data.likesCount : prevState.likesCount,
          members: data.members !== undefined ? data.members : prevState.members,
          onlineCount: data.onlineCount !== undefined ? data.onlineCount : prevState.onlineCount,
          topDonators: data.topDonators !== undefined ? data.topDonators : prevState.topDonators
        };
        const hasChanged = Object.keys(nextState).some(
          (key) => JSON.stringify((nextState as any)[key]) !== JSON.stringify((prevState as any)[key])
        );
        return hasChanged ? nextState : null;
      });
    }
  };

  removeListen() {
    if (this.engineRef) {
      this.engineRef.off(TUIRoomEvents.onSeatListChanged, this.onSeatListChanged);
      this.engineRef.off(TUIRoomEvents.onUserVideoStateChanged, this.onUserVideoStateChanged);
      this.engineRef.off(TUIRoomEvents.onRoomDismissed, this.onRoomDismissed);
      this.engineRef.off(TUIRoomEvents.onKickedOutOfRoom, this.onRoomDismissed);
      this.engineRef.off(TUIRoomEvents.onKickedOffLine, this.onRoomDismissed);
      this.engineRef.off(TUIRoomEvents.onUserAudioStateChanged, this.onUserAudioStateChanged);
      this.engineRef.off(TUIRoomEvents.onUserVoiceVolumeChanged, this.onUserVoiceVolumeChanged);
      this.engineRef.off(TUIRoomEvents.onRemoteUserEnterRoom, this.onRemoteUserEnterRoomChanged);
      this.engineRef.off(TUIRoomEvents.onRemoteUserLeaveRoom, this.onRemoteUserLeaveRoomChanged);
      if (this.liveConnectionManager) {
        this.liveConnectionManager.off(
          TUILiveConnectionManagerEvents.onConnectionUserListChanged,
          this.onConnectionUserListChanged
        );
      }
    }
  }

  addListen() {
    if (this.engineRef) {
      this.engineRef.on(TUIRoomEvents.onSeatListChanged, this.onSeatListChanged);
      this.engineRef.on(TUIRoomEvents.onUserVideoStateChanged, this.onUserVideoStateChanged);
      this.engineRef.on(TUIRoomEvents.onRoomDismissed, this.onRoomDismissed);
      this.engineRef.on(TUIRoomEvents.onKickedOutOfRoom, this.onRoomDismissed);
      this.engineRef.on(TUIRoomEvents.onKickedOffLine, this.onRoomDismissed);
      this.engineRef.on(TUIRoomEvents.onUserAudioStateChanged, this.onUserAudioStateChanged);
      this.engineRef.on(TUIRoomEvents.onUserVoiceVolumeChanged, this.onUserVoiceVolumeChanged);
      this.engineRef.on(TUIRoomEvents.onRemoteUserEnterRoom, this.onRemoteUserEnterRoomChanged);
      this.engineRef.on(TUIRoomEvents.onRemoteUserLeaveRoom, this.onRemoteUserLeaveRoomChanged);
      if (this.liveConnectionManager) {
        this.liveConnectionManager.on(
          TUILiveConnectionManagerEvents.onConnectionUserListChanged,
          this.onConnectionUserListChanged
        );
      }
    }
  }

  render(): React.ReactNode {
    const {
      trigger,
      url,
      members,
      likesCount,
      onlineCount,
      topDonators,
      liveRoomInfo,
      isLoading,
      followed,
      timRef,
      participants,
      userVolumeList
    } = this.state;
    const { roomId, userInfo } = this.props;

    const filterParticipants = participants
      .filter((item) => item.userId && item.avatarUrl)
      .sort((a, b) => {
        // 检查是否是主播ID
        const isAnchorA = a.userId === String(liveRoomInfo?.anchorId);
        const isAnchorB = b.userId === String(liveRoomInfo?.anchorId);

        // 如果a是主播，排在前面
        if (isAnchorA) return -1;
        // 如果b是主播，排在后面
        if (isAnchorB) return 1;
        // 其他情况保持原有顺序
        return 0;
      });

    if (filterParticipants.length !== this.lastFilterParticipantsCount) {
      console.log(`${TAG} ~ render ~ filterParticipants:`, filterParticipants);
      this.lastFilterParticipantsCount = filterParticipants.length;
    }

    const { cols, rows } = getGridLayout(filterParticipants.length);
    const { widthColumn, heightRow } = getGridRowHeight(filterParticipants.length);
    return (
      <Row justify={'center'} style={{}}>
        <Col span={23}>
          <Row gutter={20} wrap={false}>
            <Col flex={'auto'}>
              <div
                className="live_left c-center w-full"
                style={{ position: 'relative', left: 0, height: 'calc(100vh - 125px)' }}
              >
                {liveRoomInfo ? (
                  <RoomHeadCell
                    onFollowed={(isFollow) => {
                      this.setState({ followed: isFollow });
                    }}
                    followed={followed}
                    likesCount={likesCount}
                    liveRoomInfo={liveRoomInfo}
                    data={topDonators}
                  />
                ) : null}
                {this.state.showPasswordModal && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      zIndex: 999,
                      display: 'grid',
                      placeItems: 'center'
                    }}
                  >
                    <RoomPasswordModal
                      visible
                      onConfirm={this.handlePasswordConfirm}
                      onCancel={this.handlePasswordCancel}
                    />
                  </div>
                )}
                <div
                  className="live_left_list"
                  style={{
                    gridTemplateColumns: `repeat(${cols}, ${widthColumn}`,
                    gridTemplateRows: `repeat(${rows}, ${heightRow})`,
                    position: 'relative'
                  }}
                >
                  {filterParticipants.map((item, i) => {
                    const volumn = getVolumeByUserId(userVolumeList, item.userId);
                    return (
                      <div key={i} className="live_video" id={`remote_${item.userId}`}>
                        <SeatedUserCell
                          userId={String(userInfo?.sysUser.userId)}
                          anchorId={String(liveRoomInfo?.anchorId)}
                          Seat={item}
                          volume={volumn}
                        />
                      </div>
                    );
                  })}
                  {this.state.pkInfo && filterParticipants.length > 1 && (
                    <PkProgress
                      startTime={this.state.pkInfo.startTime || 0}
                      currentTime={this.state.pkInfo.currentTime || 0}
                      duration={this.state.pkInfo.duration || 0}
                      anchorA={this.state.pkInfo.anchorA}
                      anchorB={this.state.pkInfo.anchorB}
                      anchorId={String(liveRoomInfo?.anchorId)}
                      pkKillUserId={this.state.forceQuitUserId}
                      gridStyle={{
                        gridTemplateColumns: `repeat(1, min(2 * ${widthColumn}, 100%))`,
                        gridTemplateRows: `repeat(${rows}, ${heightRow})`,
                        position: 'relative'
                      }}
                    />
                  )}
                </div>

                <div
                  style={{
                    height: 'calc((100vh - 275px)',
                    width: 'calc((100vh - 275px) * 9 / 16)',
                    position: 'absolute',
                    top: 58
                  }}
                >
                  <FullscreenSVGA url={url} trigger={trigger} />
                </div>
                <GifListCell roomId={roomId} />
                {isLoading ? (
                  <Spin style={{ position: 'absolute' }} indicator={<LoadingOutlined spin />} size="large" />
                ) : null}
              </div>
            </Col>
            <Col flex={'420px'}>
              <Flex flex={1} vertical className="w-full" style={{ height: 'calc(100vh - 125px)' }}>
                <Flex style={{ marginBottom: 20 }}>
                  <Container className="w-full">
                    <OnlineUserCell data={members} onlineCount={onlineCount} />
                  </Container>
                </Flex>
                <Flex flex={1} style={{ minHeight: 0 }}>
                  <Container className="w-full">
                    <ChatListCell
                      roomId={roomId}
                      followed={followed}
                      timRef={timRef}
                      anchorName={liveRoomInfo?.anchorName || ''}
                      onChangeTrigger={this.handleChangeTrigger}
                      onChangeData={this.handleChangeData}
                    />
                  </Container>
                </Flex>
              </Flex>
            </Col>
          </Row>
        </Col>
      </Row>
    );
  }
}
export default TUIRoomDetail;
