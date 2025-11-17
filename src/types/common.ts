import type { MenuProps } from 'antd';

export type MenuItem = Required<MenuProps>['items'][number];
export type ENV = 'development' | 'production' | 'test';
export type ThemeMode = 'light' | 'dark';
export type StatusType = 'idle' | 'loading' | 'failed';
export type LangType =
  | 'en'
  | 'zh'
  | 'en-US'
  | 'zh-HK'
  | 'ja-JP'
  | 'ko-KR'
  | 'vi-VN'
  | 'ru-RU'
  | 'de-DE'
  | 'fr-FR'
  | 'es-ES'
  | 'pt-PT';
export type langName =
  | 'English'
  | '中文繁体'
  | '日本語'
  | '한국어'
  | 'Tiếng Việt'
  | 'Русский'
  | 'Deutsch'
  | 'Français'
  | 'Español'
  | 'Português';
export interface LangItem {
  code: LangType;
  name: langName;
}

export interface UseRefLodashParams {
  fn: (_args: any) => void;
  timer: ReturnType<typeof setTimeout> | null;
}
export interface ThemeContextType {
  themeMode: ThemeMode;
  toggleTheme: () => void;
}
export type ResponseType = {
  code: number;
  msg: string;
};
export interface Response {
  code: number;
  msg: string;
}
export interface ResponseData<T> extends Response {
  data: T;
}
export interface ResponseRow<T> extends Response {
  rows: T;
}
export interface ResponseRowTotal<T> extends Response {
  total: number;
  rows: T;
}
export interface ResponseDataTotal<T> extends Response {
  total: number;
  data: T;
}
export interface UseRefParams {
  timer: ReturnType<typeof setTimeout> | null;
}
export type LoginParams = {
  walletAddress: string;
  signature: string;
  parentInviteCode: string | null;
};
export type AuthItem = {
  type: string;
  url: string | null;
};
export type UserInfo = {
  createBy: string;
  createTime: string;
  updateBy: string;
  updateTime: string;
  id: number;
  userId: number;
  nickname: string;
  avatarUrl: string;
  walletAddress: string;
  isVerified: number;
  delFlag: number;
  inviteCode: string;
  liveStreamRoomId: string | null;
  oauthInfos: AuthItem[] | null;
  bio: string | null;
  isPoster?: boolean | null;
  participantOfflineActivity?: boolean | null;
};
export type CurrentUser = {
  /*   token: string;
  userid: number;
  username: string;
  loginTime: number;
  expireTime: number;
  ipaddr: string;
  permissions: null;
  roles: null; */
  sysUser: {
    createBy: string;
    createTime: string;
    updateBy: string;
    updateTime: null;
    remark: null;
    params: {
      '@type': string;
    };
    id: number;
    userId: number;
    nickname: string;
    avatarUrl: string;
    walletAddress: string;
    bio: null;
    isVerified: 0 | 1;
    coolNumber: null;
    delFlag: number;
    inviteCode: 'HBCEPM';
    parentInviteCode: null;
    accessToken: null;
    refreshToken: null;
    twitterUrl: null;
    userSig: string;
    expirationTime: number;
  };
};
export type LoginData = {
  expirationTime: number;
  userSig: number;
  SDKAppID: number;
  accessToken: string;
};
export type TaskItem = {
  taskId: number;
  taskKey: string;
  taskName: string;
  status: boolean;
  score: number;
};
export type GuideStatus = {
  newUser: boolean;
  isCreator: boolean;
  tasks: TaskItem[];
};
export type GuideUpdate = {
  userId: number;
  isCreator: boolean;
  updateTime: string;
  [key: string]: string | number | boolean;
};

export type UseReadContractResult<T> = {
  data: T;
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  refetch: () => void;
  error?: unknown;
};

export type PolicyLink = {
  url: string;
  order: string;
  name_i18n: string;
  name: string;
};

export interface PolicyLinks {
  aboutUs: PolicyLink[];
  register: PolicyLink[];
  liveStream: PolicyLink[];
  depositWithdrawal: PolicyLink[];
  deletion: PolicyLink[];
  liveSplits: PolicyLink[];
}

export type VersionItem = {
  createBy: number;
  createTime: string;
  id: number;
  versionCode: string;
  appType: string;
  forceUpdate: false;
  downloadUrl: string;
  source: string;
};
