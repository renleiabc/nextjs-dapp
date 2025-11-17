export type PageParams = {
  pageNum: number;
  pageSize: number;
};
export type PointParams = PageParams & {
  startTime: string;
  endTime: string;
};
export interface PointRecord {
  id: number;
  userId: number;
  rewardTaskId: number;
  rewardTaskName: string;
  points: number;
  status: number;
  createTime: string;
}
export interface RewardTask {
  id: number;
  rewardTaskName: string;
  rewardPoints: string;
  orderNo: number;
  finishPoints: string;
  maxCompletionCount: number;
  jump: 0 | 1;
  appJump: 0 | 1;
  routing?: string;
  finishStatus: boolean;
  isAnimate: boolean;
}
export interface TaskCount {
  id: number;
  groupName: string;
  type: number;
  status: number;
  orderNo: number;
  taskCount: number;
  completedTaskCount: number;
}
export interface ListWithTaskCount {
  rows: TaskCount[];
  total: number;
}

export type UserLevel =
  | 'Citizen'
  | 'Player'
  | 'Angel'
  | 'Artisan'
  | 'Trailblazer'
  | 'Beacon'
  | 'Ambassador'
  | 'Vanguard'
  | 'Legend';
export type ListAndNum = {
  id: number;
  levelName: UserLevel;
  point: string;
  orderNo: number;
  number: number;
};
export type PointLevelItem = {
  orderNo: string;
  levelName: UserLevel;
  id: string;
};
export type ScoreAndLevel = {
  '@type': string;
  score: string;
  level: string;
  pointLevel: PointLevelItem[];
};
export type InviteItem = {
  userId: number;
  nickname: string;
  avatarUrl: string;
  walletAddress: string;
  inviteTime: string;
};

export type InviteData = {
  inviteNum: number;
  pointNum: string;
  nickname: string;
  avatarUrl: string;
  inviteCode: string;
};

export type listByGroupId = {
  rows: RewardTask[];
  groupName: string;
};

export type completeType = {
  userId: string;
  groupId: string;
  rewardTaskId: string;
};

export type AuthUser = {
  id: number;
  first_name: string;
  username: string;
  photo_url: string;
  auth_date: number;
  hash: string;
};
export type TeleVerifyInvite = {
  inviteLink: string;
};
export type JoinDiscord = {
  code: string;
  state: string;
};

export type RelationParams = {
  tabId: number;
  pageNum: number;
  pageSize: number;
};
