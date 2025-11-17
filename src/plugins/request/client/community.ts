import { Poster, PosterParams, RegionChildren, ResponseData, ResponseRowTotal } from '@/types';
import http from './http';

export async function getRegionList() {
  const res = (await http.get(`/system/region/list`)) as unknown as ResponseData<RegionChildren[]>;
  return res;
}
export async function getPosterList(params: PosterParams) {
  const res = (await http.get(`/system/poster/list`, params)) as unknown as ResponseRowTotal<Poster[]>;
  return res;
}
