import {
  AccessTokenParams,
  Authorize,
  BannerItem,
  FanInfo,
  HistoryParams,
  HolderInfo,
  KlineRequest,
  LoginData,
  LoginParams,
  NowParams,
  OauthStatus,
  ResponseData,
  ResponseRow,
  ResponseType,
  TencentGetCredential,
  TencentSignUrl,
  TokenDynamic,
  TokenInfo,
  TokenMarket,
  TokenTradeResponse,
  TopList,
  TopParams
} from '@/types';
import http from './http';

export async function getBannerList(type: string) {
  const res = (await http.get('/system/banner/list', { type })) as unknown as ResponseData<BannerItem[]>;
  return res;
}

export async function handleAuthlogin(params: LoginParams) {
  const res = (await http.post('/auth/user/login', params)) as unknown as ResponseData<LoginData>;
  return res;
}

export async function handleRankingTop(topParams: TopParams) {
  const res = (await http.get(`/system/ranking/top`, topParams)) as unknown as ResponseRow<TopList>;
  return res;
}
export async function handleCandlestickHistory(historyParams: HistoryParams) {
  const res = (await http.get(`/system/candlestick/history`, historyParams)) as unknown as ResponseData<KlineRequest[]>;
  return res;
}
export async function handleCandlestickNow(nowParams: NowParams) {
  const res = (await http.get(`/system/candlestick/now`, nowParams)) as unknown as ResponseData<KlineRequest[]>;
  return res;
}
export async function handleTokenInfo(id: string) {
  const res = (await http.get(`/system/token/${id}`)) as unknown as ResponseData<TokenInfo>;
  return res;
}
export async function handleTokenMarket(id: string) {
  const res = (await http.get(`/system/creator/token/market/${id}`)) as unknown as ResponseData<TokenMarket>;
  return res;
}

export async function handleTencentGetSignature() {
  const res = (await http.get(`/system/tencent/getCredential`)) as unknown as ResponseData<TencentGetCredential>;
  return res;
}
export async function handleCreatorTokenSelf() {
  const res = (await http.get(`/system/creator/token/self`)) as unknown as ResponseData<TokenInfo>;
  return res;
}

export async function handleSearchToken(search: string) {
  const res = (await http.get(`/system/ranking/search`, { search: search })) as unknown as ResponseRow<TopList>;
  return res;
}
export async function handleTencentSignUrl() {
  const res = (await http.get(`/system/tencent/signUrl`)) as unknown as ResponseData<TencentSignUrl>;
  return res;
}
export async function handleTokenTrade(params: any) {
  const res = (await http.get(`/system/token/trade/page`, params)) as unknown as ResponseRow<TokenTradeResponse[]>;
  return res;
}

export async function handlePositionStats(tokenAddress: string) {
  const res = (await http.get(`/web3/token/positionStats`, { tokenAddress: tokenAddress })) as unknown as ResponseData<
    HolderInfo[]
  >;
  return res;
}
export async function handleAuthorize(params: Authorize) {
  const res = (await http.get(`/auth/oauth/authorize`, params)) as unknown as ResponseData<string>;
  return res;
}
export async function handleAuthorizationUrl() {
  const res = (await http.get(`/auth/twitter/getAuthorizationUrl`)) as unknown as ResponseData<string>;
  return res;
}
export async function handleUserOauthStatus() {
  const res = (await http.get(`/system/userOauthInfo/getUserOauthStatus`)) as unknown as ResponseData<OauthStatus>;
  return res;
}
export async function handleAuthCallback(accessTokenParams: AccessTokenParams) {
  console.log('🚀 ~ handleAuthCallback ~ accessTokenParams:', accessTokenParams);
  const res = (await http.post(
    `/auth/oauth/callback?provider=${accessTokenParams.provider}&callback=${encodeURIComponent(accessTokenParams.callback)}&code=${accessTokenParams.code}&codeVerifier=${accessTokenParams.state}`
  )) as unknown as ResponseType;
  return res;
}
export async function getTokenDynamic() {
  const res = (await http.get(`/system/token/trade/tokenDynamic`)) as unknown as ResponseData<TokenDynamic[]>;
  return res;
}
export async function getFansRanking() {
  const res = (await http.get(`/system/home/users/getFansRanking`)) as unknown as ResponseData<FanInfo[]>;
  return res;
}
