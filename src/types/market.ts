import { UploadFile } from 'antd/es/upload/interface';

// 1：top榜 2：新币榜 3： 市值榜 4:上市榜
export type TopType = 1 | 2 | 3 | 4;
export type BannerItem = {
  id: number;
  title: string;
  imageUrl: string;
  type: string;
  linkUrl: string;
  status: string;
};

export type TopParams = {
  type: TopType;
};
export type TopItem = {
  id: string;
  tokenSymbol: string;
  tokenAddress: string;
  tokenPoolAddress: string;
  iconUrl: string;
  volume: string;
  lastPrice: string;
  schedule: string;
  increaseDecrease: string;
  chainId: number;
  launchSuccess: false;
  liveStreamRoomId: string | null;
  poolEthAmount: string;
  wethNetBuyAmount: string;
};

export type TopList = TopItem[];

export interface HistoryParams {
  interval: string;
  poolAddress: string;
}

export interface NowParams extends HistoryParams {
  timestamp: string; //最后一条数据的时间戳（秒）
}
export type KlineInterval = '1m' | '5m' | '15m' | '30m' | '4h' | '1d' | '1w';
export interface KlinePublic {
  id: number;
  tokenPoolAddress: string;
  interval: KlineInterval;
  chainId: number;
  tradesCount: number;
  // 开盘价，必要字段
  open: number;
  // 收盘价，必要字段
  close: number;
  // 最高价，必要字段
  high: number;
  // 最低价，必要字段
  low: number;
}

export interface KlineRequest extends KlinePublic {
  quoteVolume: number;
  time: number;
  vol: number;
}
export interface KlineItem extends KlinePublic {
  // 时间戳，毫秒级别，必要字段
  timestamp: number;
  // 成交量，非必须字段
  volume: number;
  // 成交额，非必须字段，如果需要展示技术指标'EMV'和'AVP'，则需要为该字段填充数据。
  turnover: number;
}

export interface KlineItems {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  turnover: number;
}

export interface TokenInfo {
  createBy: string;
  createTime: string;
  updateBy: string;
  updateTime: string;
  remark: null;
  id: number;
  userId: number;
  tokenName: string;
  tokenAddress: string;
  tokenSymbol: string;
  decimals: number;
  iconUrl: string;
  chainId: number;
  totalSupply: number;
  searchWeight: number;
  launchTime: string;
  marketCap: number;
  launchSuccess: boolean;
  fundraisingCompleted: boolean;
  tokenPoolAddress: string;
  tradingEnabled: boolean;
  circulationSupply: number;
  holders: number;
  poolEthAmount: number;
  wethNetBuyAmount: number;
  lastPrice: number;
  delFlag: number;
  socialInfo: {
    website: string;
    description: string;
    twitterAccountId: string;
    telegramAccountId: string;
  };
}
export interface TokenMarket extends TokenInfo {
  tokenId: number;
  liquidity: number;
  volume24h: number;
  priceChange24h: number;
  tradeCount24h: number;
  launchProgressRate: number;
  pairAddress: null;
}

export interface TokenTradeRequest {
  tokenPoolAddress: string;
  chainId: string;
  swapType: number;
  walletAddress: string;
}
export interface TokenTradeResponse {
  id: number;
  txHash: string;
  chainId: number;
  tokenPoolAddress: string;
  amountEth: number;
  amountToken: number;
  traderAddress: string;
  swapType: 1 | 2;
  blockNumber: number;
  timestamp: number;
  tradeTime: string;
  price: number;
  quoteVolume: number;
  count: null;
}
export interface HolderInfo {
  holderAddress: string;
  amount: number;
  percentageRelativeToTotalSupply: number;
  positionChange24h: number;
  rank: number;
}

export type TencentSignUrl = {
  path: string;
  host: string;
  startTime: string;
  url: string;
  expiredTime: string;
};
export type TencentGetCredential = {
  tmpSecretId: string;
  code: string;
  tmpSecretKey: string;
  sessionToken: string;
};
export type TencentSign = TencentSignUrl & TencentGetCredential;
export type TokenDeloyType = {
  name: string;
  symbol: string;
  description: string;
  logo: UploadFile[];
};
export type OauthToken = {
  oauth_token: string;
  authorization_URL: string;
};

export type AccessTokenParams = {
  provider: string;
  callback: string;
  code: string;
  state: string;
};

export type TokenBuyForm = {
  amount: string;
};

export interface TokenTradeParams {
  tokenPoolAddress: string;
  chainId: number;
  pageSize: number;
  pageNum: number;
}
export interface TokenMineTradeParams extends TokenTradeParams {
  walletAddress: string;
  token: string;
}
export type tradeType = 'BUY' | 'SELL' | 'LISTED';
export type TokenDynamic = {
  avatarUrl: string;
  handleType: tradeType;
  iconUrl: string;
  id: number;
  tokenAddress: string;
  tokenId: number;
  tokenSymbol: string;
  volume: string;
  walletAddress: string;
};
export type VerifyType = 'youtube' | 'twitter' | 'tiktok' | 'facebook' | 'google' | 'instagram';
export type OauthStatus = {
  youtube: 0 | 1;
  twitter: 0 | 1;
  tiktok: 0 | 1;
  facebook: 0 | 1;
  google: 0 | 1;
  instagram: 0 | 1;
};

export type Authorize = {
  provider: string;
  callback: string;
};
export type VerifyItem = {
  id: number;
  name: string;
  label: VerifyType;
  logo: string;
  isShow: 0 | 1;
  isSelected: boolean;
};
export type OauthInfos = {
  type: string;
  url: string;
};
export type FanInfo = {
  id: number;
  nickname: string;
  avatarUrl: string;
  followerCount: number;
  oauthInfos: OauthInfos[];
  participantOfflineActivity: boolean;
  isPoster: boolean;
};
