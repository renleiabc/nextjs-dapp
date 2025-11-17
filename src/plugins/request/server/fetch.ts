import { cookies } from 'next/headers';

import utils from '@/plugins/utils';

const http = {
  baseURL() {
    return utils.baseUrl();
  },

  async get(url: string, params?: any) {
    const baseURL = this.baseURL();
    console.log('🚀 ~ get ~ baseURL:', baseURL);
    const paramsUrl = params ? `?${new URLSearchParams(params).toString()}` : '';
    try {
      const cookieStore = await cookies();
      const token = cookieStore.get('token')?.value;
      const NEXT_LOCALE = cookieStore.get('NEXT_LOCALE');
      console.log('🚀 ~ get ~ NEXT_LOCALE:', NEXT_LOCALE);
      const headers: any = {
        'Content-Type': 'application/json; charset=utf-8',
        'Accept-Language': NEXT_LOCALE?.value || 'en-US'
        // mode: 'cors'
        // 'Content-Type': 'application/x-www-form-urlencoded',
      };
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      const res = await fetch(`${baseURL}${url}${paramsUrl}`, {
        // credentials: 'include',
        method: 'GET',
        headers: {
          ...headers
        }
        // cache: 'force-cache' //适用于纯静态内容（类似 getStaticProps）
        // cache: 'no-cache' // 适用于实时数据（类似 getServerSideProps）。
        // next: { revalidate: 秒 } → 适用于定期更新的数据（类似 ISR）。
      });
      if (!res.ok) {
        // This will activate the closest `error.js` Error Boundary
        throw new Error('Failed to fetch data');
      }

      return await res.json();
    } catch (error) {
      return Promise.reject(error) || null;
    }
  },
  async post(url: string, data?: any) {
    const baseURL = this.baseURL();
    try {
      const cookieStore = await cookies();
      const token = cookieStore.get('token')?.value;
      const NEXT_LOCALE = cookieStore.get('NEXT_LOCALE');
      const headers: any = {
        method: 'GET',
        credentials: 'include',
        'Content-Type': 'application/json; charset=utf-8',
        'Accept-Language': NEXT_LOCALE!.value || 'en-US'
        // mode: 'cors'
        // 'Content-Type': 'application/x-www-form-urlencoded',
      };
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      const res = await fetch(`${baseURL}/${url}`, {
        headers: {
          ...headers
        },
        //  cache: 'force-cache',SSG: 默认缓存
        // cache: 'no-cache', SSR: 每次请求最新数据
        body: data ? JSON.stringify(data) : ''
      });
      if (!res.ok) {
        // This will activate the closest `error.js` Error Boundary
        throw new Error('Failed to fetch data');
      }
      return await res.json();
    } catch (error) {
      return Promise.reject(error) || null;
    }
  }
};
export default http;
