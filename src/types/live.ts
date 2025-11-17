export interface UserSig {
  SDKAppID: number;
  userSig: string;
  expirationTime: number;
}

//直播列表
export type LiveListRequest = {
  pageSize: number;
  lastId: number | null;
};

export type LiveInfo = {
  id: number;
  anchorId: number;
  anchorName: string;
  anchorAvatar: string;
  roomId: string;
  coverUrl: string;
  title: string;
  status: number;
  currentViewersCount: number;
  likesCount: number;
  totalViewersCount: number;
  streamUrl: string;
  shareUrl: string;
  startedAt: string;
  endedAt: string;
  createdAt: string;
  updatedAt: string;
  isLive?: boolean;
  needPassword?: boolean;
};

//获取目标用户详情及当前用户与目标用户的关注状态
export interface UserDetailsRequest {
  targetUserId: string;
}

export interface UserDetailsResponse {
  userId: number;
  nickname: string;
  avatarUrl: string;
  bio: string | null;
  followingCount: number;
  followerCount: number;
  relationshipStatus: number;
  isVerified: number;
  twitterUrl: string | null;
  isFscg: number;
  creatorTokens: {
    id: number;
    tokenName: string;
    tokenAddress: string;
    tokenSymbol: string;
    decimals: number;
    iconUrl: string;
    totalSupply: number;
    marketCap: number;
    lastPrice: number;
    tokenPoolAddress: string;
    launchSuccess: boolean;
    tradingEnabled: boolean;
  } | null;
}

//消息体//from
//nick
//time
// type
// to

export interface MessageInfo {
  isFollows: boolean;
  isVerified: boolean;
  isCreator: boolean;
  content: string;
  from: string;
  nick: string;
  time: number;
  type: string;
  to: string;
  businessID: string;
  avatar: string;
  gift: {
    animationUrl: string;
    giftId: string;
    giftName: string;
    imageUrl: string;
    giftCount: number;
  };
}

export interface GiftInfo {
  id: number; // 礼物ID
  type: number; // 礼物类型
  giftName: string; // 礼物名称
  coin: number; // 礼物需要的硬币数量
  giftIconMini: string; // 礼物的迷你图标URL
  giftIcon: string; // 礼物的完整图标URL
  orderNo: number; // 礼物的顺序编号
  effectsUrl: string; // 礼物的特效URL (例如SVGA动画)
  effectsDuration: number; // 特效的持续时间（秒）
}

//发送礼物
export interface GiftSendRequest {
  roomId: string; // 房间ID，格式为"数字_数字"
  giftId: number; // 礼物ID
  count: number; // 赠送数量
}

//在线观众
export interface MemberInfo {
  avatarUrl: string; //用户头像URL
  donationAmount: number; //捐赠金额
  isCreator: boolean; //是否是创作者
  isFollower: boolean; //是否是粉丝
  isVerified: boolean; //是否已验证
  joinTime: number; //加入时间（Unix时间戳，毫秒）
  lastActiveTime: number; //最后活跃时间（Unix时间戳，毫秒）
  nickname: string; //用户昵称
  onlineDuration: number; //在线时长（秒）
  roomId: string; //房间ID（格式：数字_数字）
  timestamp: number; //时间戳（Unix时间戳，毫秒）
  userId: string; //用户ID
}

//打赏榜用户
export interface TopDonatorInfo {
  avatarUrl: string; //用户头像URL
  donationAmount: number; //打赏总金额（单位：分/金币等最小货币单位）
  lastActiveTime: number; //最后活跃时间（Unix时间戳，毫秒）
  nickname: string; //用户昵称
  roomId: string; //房间ID（格式：主播ID_房间创建时间戳）
  userId: string; //用户ID
  isCreator: boolean;
  isFollower: boolean;
  isVerified: boolean;
}

const basePath = '/emoji/';
const emojiMap: Record<string, string> = {
  '[TUIEmoji_Smile]': 'barrage_emoji_0',
  '[TUIEmoji_Expect]': 'barrage_emoji_1',
  '[TUIEmoji_Blink]': 'barrage_emoji_2',
  '[TUIEmoji_Guffaw]': 'barrage_emoji_3',
  '[TUIEmoji_KindSmile]': 'barrage_emoji_4',
  '[TUIEmoji_Haha]': 'barrage_emoji_5',
  '[TUIEmoji_Cheerful]': 'barrage_emoji_6',
  '[TUIEmoji_Speechless]': 'barrage_emoji_7',
  '[TUIEmoji_Amazed]': 'barrage_emoji_8',
  '[TUIEmoji_Sorrow]': 'barrage_emoji_9',
  '[TUIEmoji_Complacent]': 'barrage_emoji_10',
  '[TUIEmoji_Silly]': 'barrage_emoji_11',
  '[TUIEmoji_Lustful]': 'barrage_emoji_12',
  '[TUIEmoji_Giggle]': 'barrage_emoji_13',
  '[TUIEmoji_Kiss]': 'barrage_emoji_14',
  '[TUIEmoji_Wail]': 'barrage_emoji_15',
  '[TUIEmoji_TearsLaugh]': 'barrage_emoji_16',
  '[TUIEmoji_Trapped]': 'barrage_emoji_17',
  '[TUIEmoji_Mask]': 'barrage_emoji_18',
  '[TUIEmoji_Fear]': 'barrage_emoji_19',
  '[TUIEmoji_BareTeeth]': 'barrage_emoji_20',
  '[TUIEmoji_FlareUp]': 'barrage_emoji_21',
  '[TUIEmoji_Yawn]': 'barrage_emoji_22',
  '[TUIEmoji_Tact]': 'barrage_emoji_23',
  '[TUIEmoji_Stareyes]': 'barrage_emoji_24',
  '[TUIEmoji_ShutUp]': 'barrage_emoji_25',
  '[TUIEmoji_Sigh]': 'barrage_emoji_26',
  '[TUIEmoji_Hehe]': 'barrage_emoji_27',
  '[TUIEmoji_Silent]': 'barrage_emoji_28',
  '[TUIEmoji_Surprised]': 'barrage_emoji_29',
  '[TUIEmoji_Askance]': 'barrage_emoji_30',
  '[TUIEmoji_Ok]': 'barrage_emoji_31',
  '[TUIEmoji_Shit]': 'barrage_emoji_32',
  '[TUIEmoji_Monster]': 'barrage_emoji_33',
  '[TUIEmoji_Daemon]': 'barrage_emoji_34',
  '[TUIEmoji_Rage]': 'barrage_emoji_35',
  '[TUIEmoji_Fool]': 'barrage_emoji_36',
  '[TUIEmoji_Pig]': 'barrage_emoji_37',
  '[TUIEmoji_Cow]': 'barrage_emoji_38',
  '[TUIEmoji_Ai]': 'barrage_emoji_39',
  '[TUIEmoji_Skull]': 'barrage_emoji_40',
  '[TUIEmoji_Bombs]': 'barrage_emoji_41',
  '[TUIEmoji_Coffee]': 'barrage_emoji_42',
  '[TUIEmoji_Cake]': 'barrage_emoji_43',
  '[TUIEmoji_Beer]': 'barrage_emoji_44',
  '[TUIEmoji_Flower]': 'barrage_emoji_45',
  '[TUIEmoji_Watermelon]': 'barrage_emoji_46',
  '[TUIEmoji_Rich]': 'barrage_emoji_47',
  '[TUIEmoji_Heart]': 'barrage_emoji_48',
  '[TUIEmoji_Moon]': 'barrage_emoji_49',
  '[TUIEmoji_Sun]': 'barrage_emoji_50',
  '[TUIEmoji_Star]': 'barrage_emoji_51',
  '[TUIEmoji_RedPacket]': 'barrage_emoji_52',
  '[TUIEmoji_Celebrate]': 'barrage_emoji_53',
  '[TUIEmoji_Bless]': 'barrage_emoji_54',
  '[TUIEmoji_Fortune]': 'barrage_emoji_55',
  '[TUIEmoji_Convinced]': 'barrage_emoji_56',
  '[TUIEmoji_Prohibit]': 'barrage_emoji_57',
  '[TUIEmoji_666]': 'barrage_emoji_58',
  '[TUIEmoji_857]': 'barrage_emoji_59',
  '[TUIEmoji_Knife]': 'barrage_emoji_60',
  '[TUIEmoji_Like]': 'barrage_emoji_61'
};
export function getEmojiImagePath(key: string): string | undefined {
  const imageKey = emojiMap[key];
  return imageKey ? `${basePath}${imageKey}.png` : undefined;
}

export interface LiveRoomInfo {
  id: number;
  anchorId: number;
  anchorName: string;
  anchorAvatar: string;
  roomId: string;
  coverUrl: string;
  title: string;
  status: number;
  currentViewersCount: number;
  likesCount: number;
  totalViewersCount: number;
  streamUrl: string | null;
  shareUrl: string;
  startedAt: string;
  endedAt: string | null;
  recordInfo: Record<string, any>;
  createTime: string;
  updateTime: string;
  anchorToken: {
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
  };
  password: string;
  isFollowed: boolean;
}

export interface FollowRequest {
  followerId: number;
  followedId: number;
  roomId: string;
}

export type RechargeConfig = {
  usdtAddress: string;
  rechargeAddress: string;
  rechargeRate: number;
  defaultAmounts: number[];
  usdDecimal: number;
};

export interface Seat {
  userId: string;
  userName: string;
  avatarUrl: string;
  isAudio: boolean;
  isVideo: boolean;
}

export interface PKInfo {
  // type: 'pk_start';
  startTime: number; // 单位：开始时间
  duration: number; // 倒计时总时长（秒）
  currentTime?: number;
  anchorA: {
    name: string;
    avatarId: string;
    score: number;
  };
  anchorB: {
    name: string;
    avatarId: string;
    score: number;
  };
}
