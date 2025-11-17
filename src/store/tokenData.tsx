import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import ApiSignClient from '@/plugins/request/encrypt';
import utils from '@/plugins/utils';
import {
  ResponseData,
  ResponseRow,
  TokenInfo,
  TokenMarket,
  TokenMineTradeParams,
  TokenTradeParams,
  TokenTradeResponse
} from '@/types';

export const tokenDataApi = createApi({
  reducerPath: 'tokenDataApi',
  baseQuery: fetchBaseQuery({ baseUrl: utils.baseUrl() }),
  endpoints: (builder) => ({
    getTokenInfo: builder.query<ResponseData<TokenInfo>, string>({
      query: (id) => {
        const path = `/system/token/${id}`;
        const ciphertext = utils.encrypt();
        const client = new ApiSignClient(ciphertext);
        const timestamp = Date.now().toString();
        const nonce = client.guid();
        const signature = client.generateSignature({
          path,
          method: 'GET',
          body: '',
          timestamp,
          nonce
        });
        return {
          url: path,
          headers: {
            'X-Sign': signature,
            'X-AppId': 'web',
            'X-Time': timestamp,
            'X-Nonce': nonce
          }
        };
      }
    }),
    getTokenMarket: builder.query<ResponseData<TokenMarket>, string>({
      query: (id) => {
        const path = `/system/creator/token/market/${id}`;
        const ciphertext = utils.encrypt();
        const client = new ApiSignClient(ciphertext);
        const timestamp = Date.now().toString();
        const nonce = client.guid();
        const signature = client.generateSignature({
          path,
          method: 'GET',
          body: '',
          timestamp,
          nonce
        });
        return {
          url: path,
          headers: {
            'X-Sign': signature,
            'X-AppId': 'web',
            'X-Time': timestamp,
            'X-Nonce': nonce
          }
        };
      }
    }),
    getTokenTrade: builder.query<ResponseRow<TokenTradeResponse[]>, TokenTradeParams>({
      query: ({ ...params }) => {
        const ciphertext = utils.encrypt();
        const client = new ApiSignClient(ciphertext);
        const path = `/system/token/trade/page?${utils.toQueryString(params)}`;
        const timestamp = Date.now().toString();
        const nonce = client.guid();
        const signature = client.generateSignature({
          path,
          method: 'GET',
          body: '',
          timestamp,
          nonce
        });
        return {
          url: path,
          headers: {
            'X-Sign': signature,
            'X-AppId': 'web',
            'X-Time': timestamp,
            'X-Nonce': nonce
          }
        };
      }
    }),
    getTokenMineTrade: builder.query<ResponseRow<TokenTradeResponse[]>, TokenMineTradeParams>({
      query: ({ token, ...params }) => {
        const ciphertext = utils.encrypt();
        const client = new ApiSignClient(ciphertext);
        const path = `/system/token/trade/page?${utils.toQueryString(params)}`;
        const timestamp = Date.now().toString();
        const nonce = client.guid();
        const signature = client.generateSignature({
          path,
          method: 'GET',
          body: '',
          timestamp,
          nonce
        });
        return {
          url: path,
          headers: {
            Authorization: `Bearer ${token}`,
            'X-Sign': signature,
            'X-AppId': 'web',
            'X-Time': timestamp,
            'X-Nonce': nonce
          }
        };
      }
    })
  })
});

export const { useGetTokenInfoQuery, useGetTokenMarketQuery, useGetTokenTradeQuery, useGetTokenMineTradeQuery } =
  tokenDataApi;
