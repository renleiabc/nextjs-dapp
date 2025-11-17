export interface PersonalPageParams {
  userId: number;
  pageNum: number;
  pageSize: number;
  type: number;
}

export interface ConcernPersonalData {
  userId: number;
  nickname: string;
  avatarUrl: string | null;
  lastPrice: string;
  followStatus: string;
  oauthInfos: any;
}

export interface ConcernCountData {
  enshrineCount: number;
  mutualFollowCount: number;
  followingCount: number;
  followerCount: number;
}

export interface FollowUserData {
  relationshipStatus: number;
  relationButtonIsGrey: boolean;
  canSendPrivateMessage: boolean;
  blacklistType: number;
  canViewWork: boolean;
  canSeeMyWork: boolean;
}

export interface LiveReservationData {
  id: number;
  anchorId: number;
  liveMode: number;
  title: string;
  coverUrl: string;
  startTime: string;
  subscriberCount: number;
  subscribe: boolean;
  createTime: string;
  accessCode: string;
}
