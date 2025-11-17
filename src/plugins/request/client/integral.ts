import {
  completeType,
  GuideStatus,
  GuideUpdate,
  InviteData,
  InviteItem,
  JoinDiscord,
  ListAndNum,
  listByGroupId,
  ListWithTaskCount,
  PointParams,
  PointRecord,
  RelationParams,
  ResponseData,
  ResponseRowTotal,
  ScoreAndLevel,
  TeleVerifyInvite,
  UserInfo
} from '@/types';
import http from './http';

export async function handlePointRecordList(params: PointParams) {
  const res = (await http.get(`/point/pointRecord/list`, params)) as unknown as ResponseRowTotal<PointRecord[]>;
  return res;
}
export async function handleRewardTaskList({ groupId }: { groupId: number }) {
  const res = (await http.get(`/point/rewardTask/listByGroupId`, {
    groupId
  })) as unknown as ResponseData<listByGroupId>;
  return res;
}
export async function getScoreAndLevel() {
  const res = (await http.get(`/system/home/users/scoreAndLevel`)) as unknown as ResponseData<ScoreAndLevel>;
  return res;
}
export async function handleListAndNum() {
  const res = (await http.get(`/point/pointLevel/listAndNum`)) as unknown as ResponseRowTotal<ListAndNum[]>;
  return res;
}
export async function getInvitationStatistics(params: { tabId: number }) {
  const res = (await http.get(
    `/system/inviteRelation/invitationStatistics`,
    params
  )) as unknown as ResponseData<InviteData>;
  return res;
}

export async function handleInviteRelationList(params: RelationParams) {
  const res = (await http.get(`/system/inviteRelation/list`, params)) as unknown as ResponseRowTotal<InviteItem[]>;
  return res;
}
export async function handleListWithTaskCount() {
  const res = (await http.get(
    `/point/rewardTaskGroup/listWithTaskCount`
  )) as unknown as ResponseData<ListWithTaskCount>;
  return res;
}
export async function getUserGuideStatus() {
  const res = (await http.get(`/point/userGuideStatus/info`)) as unknown as ResponseData<GuideStatus>;
  return res;
}
export async function handleUserGuideStatusUpdate(params: { [key: string]: boolean }) {
  const res = (await http.post(`/point/userGuideStatus/update`, params)) as unknown as ResponseData<GuideUpdate>;
  return res;
}
export async function handleRewardTaskComplete(params: completeType) {
  const res = (await http.post(`/point/rewardTask/complete`, params)) as unknown as ResponseData<boolean>;
  return res;
}
export async function getTelegramVerifyInvite(type: 'group' | 'channel') {
  const res = (await http.get(`/point/telegram/verifyInvite/${type}`)) as unknown as ResponseData<TeleVerifyInvite>;
  return res;
}
export async function getTelegramReward(type: 'group' | 'channel') {
  const res = (await http.get(`/point/telegram/reward/${type}`)) as unknown as ResponseData<TeleVerifyInvite>;
  return res;
}
export async function handleDiscordOauthUrl() {
  const res = (await http.get(`/crex-auth/discord/oauth/url`)) as unknown as ResponseData<string>;
  return res;
}
export async function handleOauthJoinDiscord(params: JoinDiscord) {
  const res = (await http.post(`/auth/discord/oauth/joinDiscord`, params)) as unknown as ResponseData<string>;
  return res;
}
export async function handleRewardTaskFinishStatus(params: { taskId: number }) {
  const res = (await http.get(`/point/rewardTask/finishStatus`, params)) as unknown as ResponseData<boolean>;
  return res;
}

export async function getUsersInfo(userId: string) {
  const res = (await http.get(`/system/home/users/info`, { userId })) as unknown as ResponseData<UserInfo>;
  return res;
}
export async function postRewardTaskFinish(taskId: number) {
  const res = (await http.fetch(`/point/rewardTask/finish`, { taskId })) as unknown as ResponseData<UserInfo>;
  return res;
}
