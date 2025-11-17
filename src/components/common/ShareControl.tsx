'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { getIsLive, getShareInfo } from '@/plugins/request/client/api';

export default function ShareControl({ shareId, roomId }: { shareId?: string; roomId?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [targetUrl, setTargetUrl] = useState<string | null>(null);
  const t = useTranslations('personal');
  useEffect(() => {
    const fetchShareInfo = async () => {
      console.log('~ShareControl~fetchShareInfo~shareId~roomId', shareId, roomId);
      try {
        setLoading(true);

        if (shareId) {
          const res = await getShareInfo(shareId);
          if (res.code === 200) {
            if (res.data && (res.data.status === 1 || res.data.status === 3) && res.data?.anchorId) {
              const url = `/personal/${res.data.anchorId}?fromShare=true&status=${res.data.status}`;
              setTargetUrl(url);
              router.push(url);
            }
            if (res.data && res.data.status === 2 && res.data?.roomId) {
              const url = `/live/${res.data.roomId}?fromShare=true&needPassword=${res.data.needPassword}`;
              setTargetUrl(url);
              router.push(url);
            }
          }
        } else if (roomId) {
          const res = await getIsLive(roomId);
          if (res.code === 200) {
            if (res.data && !res.data.isLive && res.data?.anchorId) {
              const url = `/personal/${res.data.anchorId}?fromShare=true`;
              setTargetUrl(url);
              router.push(url);
            } else if (res.data && res.data.isLive) {
              const url = `/live/${roomId}?fromShare=true&needPassword=${res.data.needPassword}`;
              setTargetUrl(url);
              router.push(url);
            }
          }
        } else {
          setError(t('shareFailedTip'));
        }
      } catch (err) {
        setError(t('shareFailedTip'));
        console.error('获取分享信息失败:', err);
      }
    };

    fetchShareInfo();
  }, [shareId, roomId, router, t]);

  useEffect(() => {
    if (!targetUrl) return;

    const current = pathname + (searchParams.toString() ? `?${searchParams.toString()}` : '');
    if (current === targetUrl) {
      console.log('✅ 跳转完成', current);
      setLoading(false);
    }
  }, [pathname, searchParams, targetUrl]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return <div></div>;
}
