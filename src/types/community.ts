export interface Region {
  id: number;
  name: string;
  parentId: number;
  sortOrder: number;
  status: string;
  isSelected: boolean;
  isAll: boolean;
  remark?: string;
}
export interface RegionChildren extends Region {
  children: Region[]; // 递归嵌套
}

export interface PosterParams {
  parentId: number;
  pageNum: number;
  pageSize: number;
  regionId?: number;
}

export interface Poster {
  id: number;
  userId: number;
  realName: string;
  nickname: string;
  avatarUrl: string;
  posterImageUrl: string;
  regionId: number;
  regionName: string;
  sortOrder: number;
  status: string;
  telegramAccount: string;
  xaccount: string;
  flag: string;
}
