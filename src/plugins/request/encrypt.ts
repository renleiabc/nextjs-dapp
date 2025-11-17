import CryptoJS from 'crypto-js';

import utils from '../utils';

type SignParams = {
  method: string;
  path: string;
  body: any;
  timestamp: string;
  nonce: string;
};
class ApiSignClient {
  private secretKey: string;
  constructor(secretKey: string) {
    this.secretKey = utils.decrypt(secretKey);
  }
  /**
   * 排序Query参数
   */
  sortQueryParams(url: string) {
    const [baseUrl, queryString] = url.split('?');
    if (!queryString) return url;
    const params = queryString.split('&');
    const sortedParams = params.sort();
    return `${baseUrl}?${sortedParams.join('&')}`;
  }
  /**
   * 生成API签名
   */
  generateSignature(obj: SignParams) {
    console.log('🚀 ~ ApiSignClient ~ generateSignature ~ obj:', obj);
    // 排序query参数
    const sortedPath = this.sortQueryParams(obj.path);
    console.log('🚀 ~ ApiSignClient ~ generateSignature ~ sortedPath:排序的路径', sortedPath);
    const data = obj.body ? JSON.stringify(obj.body) : '';
    // 计算请求体SHA256哈希
    const bodyHash = CryptoJS.SHA256(data).toString();
    // 构建签名数据
    const canonical = `METHOD:${obj.method}PATH:${sortedPath}BODY_SHA256:${bodyHash}TIME_MS:${obj.timestamp}NONCE:${obj.nonce}`;
    console.log('🚀 ~ ApiSignClient ~ generateSignature ~ canonical:', canonical);
    // 生成HMAC-SHA256签名
    const signature = CryptoJS.HmacSHA256(canonical, this.secretKey).toString(CryptoJS.enc.Base64);
    return signature;
  }
  guid(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = (Math.random() * 16) | 0,
        v = c == 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  /**
   * 发送带签名的请求
   */
  async request(url: string, options = {} as any) {
    const method = options.method || 'POST';
    const body = options.body || '';
    const timestamp = Date.now().toString();
    const obj = {
      method,
      path: url,
      body,
      timestamp,
      nonce: this.guid()
    };
    // 生成签名
    const signature = this.generateSignature(obj);

    // 构建请求头
    const headers = {
      'X-Time': timestamp,
      'X-Sign': signature,
      'User-Agent': 'YourWebApp/1.0.0 (Mozilla/5.0 compatible)',
      'Content-Type': 'application/json',
      ...options.headers
    };

    // 发送请求
    return fetch(url, {
      ...options,
      method,
      body,
      headers
    });
  }
}

export default ApiSignClient;
