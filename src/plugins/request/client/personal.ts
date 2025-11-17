import {
  ConcernCountData,
  ConcernPersonalData,
  FollowRequest,
  FollowUserData,
  LiveReservationData,
  PersonalPageParams,
  ResponseData,
  ResponseRow,
  ResponseRowTotal,
  TencentSignUrl,
  UserInfo
} from '@/types';
import http from './http';

export async function addFollows(followRequest: FollowRequest) {
  const res = (await http.post('/system/followings/', followRequest)) as unknown as ResponseData<null>;
  return res;
}

export async function UnFollows(followRequest: FollowRequest) {
  const res = (await http.delete('/system/followings/unfollow', followRequest)) as unknown as ResponseData<null>;
  return res;
}
export async function getUserInfos(userId: string) {
  const res = (await http.get(`/system/home/users/info`, { userId })) as unknown as ResponseData<UserInfo>;
  return res;
}

export async function editUserInfo(userInfo: UserInfo) {
  const res = (await http.put(`/system/home/users/`, userInfo)) as unknown as ResponseData<UserInfo>;
  return res;
}

export async function getConcernList(queryParams: PersonalPageParams) {
  const res = (await http.get(
    `/system/home/users/concernList`,
    queryParams
  )) as unknown as ResponseRowTotal<ConcernPersonalData>;
  return res;
}

export async function getConcernCount(userId: string) {
  const res = (await http.get(`/system/home/users/concern`, { userId })) as unknown as ResponseData<ConcernCountData>;
  return res;
}

export async function uploadSignUrl(folderName: string = '', suffixName: string = '') {
  const res = (await http.get(`/system/tencent/signUrl`, {
    folderName,
    suffixName
  })) as unknown as ResponseData<TencentSignUrl>;
  return res;
}
export async function getFollowUser(sourceUserId: number, targetUserId: number) {
  const res = (await http.get(`/system/home/users/concerned`, {
    sourceUserId,
    targetUserId
  })) as unknown as ResponseData<FollowUserData>;
  return res;
}

export async function getReservationList(anchorId: string) {
  const res = (await http.get(
    `/live/liveReservation/anchor/${anchorId}`
  )) as unknown as ResponseRow<LiveReservationData>;
  return res;
}
export async function subscribe(id: string) {
  const res = (await http.post(`/live/liveReservation/subscribe/${id}`)) as unknown as ResponseRow<LiveReservationData>;
  return res;
}
export async function unsubscribe(id: string) {
  const res = (await http.post(
    `/live/liveReservation/unsubscribe/${id}`
  )) as unknown as ResponseRow<LiveReservationData>;
  return res;
}
