import { CurrentUser, PolicyLinks, ResponseData, VersionItem } from '@/types';
import http from './http';

export async function getTokenState() {
  const res = (await http.get(`/system/creator/token/tokenStatus`)) as unknown as ResponseData<number>;
  return res;
}
export async function postAuthUser() {
  const res = (await http.post('/auth/currentUser')) as unknown as ResponseData<CurrentUser>;
  return res;
}
export async function getAppConfInfo(key: string) {
  const res = (await http.get(`/system/appConf/info/${key}`)) as unknown as ResponseData<{ [key: string]: any }>;
  return res;
}
export async function getAppConfDocument() {
  const res = (await http.get(`/system/appConf/document`)) as unknown as ResponseData<PolicyLinks>;
  return res;
}
export async function getAppNewVersion() {
  const res = (await http.get(`/admin/app/version/newVersion`)) as unknown as ResponseData<VersionItem[]>;
  return res;
}
