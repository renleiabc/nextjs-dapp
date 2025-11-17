import { message } from 'antd';
import type {
  AxiosRequestConfig,
  AxiosResponse,
  AxiosResponseHeaders,
  InternalAxiosRequestConfig,
  RawAxiosResponseHeaders
} from 'axios';
import axios from 'axios';

import utils from '@/plugins/utils';
import { disconnect } from '@/wallet/disconnectWallet';
import ApiSignClient from '../encrypt';

function getGMTOffsetString() {
  const offset = -new Date().getTimezoneOffset(); // 东区为正
  const sign = offset >= 0 ? '+' : '-';
  const absOffset = Math.abs(offset);
  const hours = String(Math.floor(absOffset / 60)).padStart(2, '0');
  const minutes = String(absOffset % 60).padStart(2, '0');
  return `GMT${sign}${hours}:${minutes}`;
}
/**
 * 获取请求的完整 URL（包含域名、path、query）
 * @param config AxiosRequestConfig
 */
export function getFullUrl(config: AxiosRequestConfig): string {
  // axios.getUri 会生成完整 URL（含域名）
  const fullUrl = axios.getUri(config);
  const path = fullUrl.replace(utils.baseUrl(), '');
  console.log('🚀 ~ getFullUrl ~ path:', path);
  return path;
}
export interface HttpResponse<T = any, D = any> {
  status: number;
  msg: string;
  code: number;
  headers: RawAxiosResponseHeaders | AxiosResponseHeaders;
  config: AxiosRequestConfig<D>;
  data: T;
}

const service = axios.create({
  // baseURL: '/api',
  baseURL: utils.baseUrl(),
  timeout: 60000
});
console.log('🚀 ~ utils.baseUrl():', utils.baseUrl(), process.env.NEXT_PUBLIC_ENV);
service.interceptors.request.use(
  async (config: InternalAxiosRequestConfig | any) => {
    const ciphertext = utils.encrypt();
    const client = new ApiSignClient(ciphertext);
    const timestamp = Date.now().toString();
    const path = getFullUrl(config);
    console.log('🚀 ~ path:', path);
    const nonce = client.guid();
    console.log('🚀 ~ nonce:', nonce);
    const signature = client.generateSignature({
      path,
      method: config.method.toUpperCase(),
      body: config.data,
      timestamp,
      nonce
    });
    console.log('🚀 ~ signature:', signature);
    const NEXT_LOCALE = utils.getCookie('NEXT_LOCALE');
    config.headers['Time-Zone'] = getGMTOffsetString(); // "GMT+08:00"
    config.headers['X-Time'] = timestamp;
    config.headers['X-Nonce'] = nonce;
    config.headers['X-Sign'] = signature;
    config.headers['X-AppId'] = 'web';
    config.headers['Accept-Language'] = NEXT_LOCALE || 'en-US';
    const token = utils.getCookie('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    // do something
    return Promise.reject(error);
  }
);
// add response interceptors
service.interceptors.response.use(
  (response: AxiosResponse<HttpResponse>): any => {
    const res = response.data;
    console.log('🚀 ~ res:', res);
    //  console.log('🚀 ~ file: http.ts:50 ~ res:', res);
    //  console.log('🚀 ~ file: http.ts:50 ~ res:', res.code);
    // if the custom code is not 20000, it is judged as an error.
    if (res.code !== 200) {
      console.error('API Error:', res.msg);
      // 50008: Illegal token; 50012: Other clients logged in; 50014: Token expired;
      if ([50008, 50012, 50014].includes(res.code) && response.config.url !== '/api/user/info') {
        console.error(
          'Confirm logout:',
          'You have been logged out, you can cancel to stay on this page, or log in again'
        );
      } else if (res.code === 401) {
        utils.removeCookie('token');
        localStorage.removeItem('account');
        // 断开钱包
        disconnect?.();
        window.location.href = '/';
      }
      console.log(res.msg);
      if (res.msg) {
        message.error(res.msg);
      }
      return Promise.reject(new Error(res.msg || 'Error'));
    }
    return res;
  },
  (error) => {
    console.log('🚀 ~ error:', error);
    console.error('Request Error:', error.msg || 'Request Error');
    if (error.status === 429) {
      message.error(error.response.data.code || 'Request Error');
    }
    return Promise.reject(error);
  }
);
const http = {
  request: service,
  /**
   * methods: request
   * @param url request address
   * @param params request params
   */
  get(url: string, params?: any) {
    params = {
      ...params
    };
    const config = {
      method: 'GET',
      url,
      params,
      headers: {
        'Content-Type': 'application/json; charset=utf-8'
      }
    };
    if (params) {
      config.params = params;
    }
    return service(config);
  },
  // 添加 PUT 请求封装
  put(url: string, data?: any) {
    const config = {
      method: 'PUT',
      url,
      data,
      headers: {
        'Content-Type': 'application/json; charset=utf-8'
      }
    };
    return service(config);
  },
  fetch(url: string, params: any) {
    console.log('🚀 ~ fetch ~ params:', params);
    const formData = new FormData();
    Object.keys(params).forEach((e) => {
      formData.append(e, params[e]);
    });
    const config = {
      method: 'POST',
      url,
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    };
    return service(config);
  },
  post(url: string, params?: any) {
    console.log('🚀 ~ post ~ params:', params);
    const config: any = {
      method: 'POST',
      url,
      headers: {
        'Content-Type': 'application/json; charset=utf-8'
      }
    };
    if (params) config.data = params;
    return service(config);
  },
  delete(url: string, params?: any) {
    console.log('🚀 ~ post ~ params:', params);
    const config: any = {
      method: 'DELETE',
      url,
      headers: {
        'Content-Type': 'application/json; charset=utf-8'
      }
    };
    if (params) config.data = params;
    return service(config);
  }
};
// export
export default http;
