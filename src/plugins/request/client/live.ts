import {
  FollowRequest,
  GiftInfo,
  GiftSendRequest,
  LiveInfo,
  LiveListRequest,
  LiveReservationData,
  LiveRoomInfo,
  RechargeConfig,
  ResponseData,
  ResponseRow,
  UserDetailsRequest,
  UserDetailsResponse,
  UserSig
} from '@/types';
import http from './http';

export async function getUserSig() {
  const res = (await http.get('/live/im/user-sig')) as unknown as ResponseData<UserSig>;
  return res;
}

export async function handleLiveList(liveLiveRequest: LiveListRequest) {
  const res = (await http.get('/live/room/page', liveLiveRequest)) as unknown as ResponseRow<LiveInfo[]>;
  return res;
}
export async function handleLiveDetail(id: string) {
  const res = (await http.get(`/live/room/roomAndToken/${id}`)) as unknown as ResponseData<LiveRoomInfo>;
  return res;
}

//获取目标用户详情及当前用户与目标用户的关注状态
export async function handleUserDetail(userDetailsRequest: UserDetailsRequest) {
  const res = (await http.get(
    '/live/data/userDetails',
    userDetailsRequest
  )) as unknown as ResponseData<UserDetailsResponse>;
  return res;
}

export async function handleGiftList() {
  const res = (await http.get('/live/gift/list', {})) as unknown as ResponseData<GiftInfo[]>;
  return res;
}

export async function handleSendGift(giftSendRequest: GiftSendRequest) {
  const res = (await http.post('/live/gift/send', giftSendRequest)) as unknown as ResponseData<null>;
  return res;
}

export async function handleFollow(followRequest: FollowRequest) {
  const res = (await http.post('/system/followings/', followRequest)) as unknown as ResponseData<null>;
  return res;
}

export async function handleUnFollow(followRequest: FollowRequest) {
  const res = (await http.delete('/system/followings/unfollow', followRequest)) as unknown as ResponseData<null>;
  return res;
}

export async function handleBalanceCoin() {
  const res = (await http.get('/system/internalAsset/balance/coin', {})) as unknown as ResponseData<number>;
  return res;
}
export async function handleRechargeConfig() {
  const res = (await http.get('/system/recharge/config')) as unknown as ResponseData<RechargeConfig>;
  return res;
}

export async function handleBattlePk(roomId: string) {
  const res = (await http.get('/live/battle/ongoing', { roomId })) as unknown as ResponseData<null>;
  return res;
}

export async function getLiveReservations(id: string) {
  const res = (await http.get(`/live/liveReservation/${id}`)) as unknown as ResponseRow<LiveReservationData>;

  return res;
}

export async function getShareInfo(shareId: string) {
  const res = (await http.get(`/live/liveReservation/shareInfo/${shareId}`)) as unknown as ResponseData<LiveInfo>;
  return res;
}

export async function getIsLive(roomId: string) {
  const res = (await http.get(`/live/room/isLive`, { roomId })) as unknown as ResponseData<LiveInfo>;
  return res;
}
