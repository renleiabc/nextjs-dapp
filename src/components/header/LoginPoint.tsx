'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

import { handleUserGuideStatusUpdate } from '@/plugins/request/client/integral';
import { fetchGuideStatus, getGuideInfo } from '@/store/common';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import InitPoint from '../common/InitPoint';

const LoginPoint = () => {
  const guideInfo = useAppSelector(getGuideInfo);
  const t = useTranslations('common');
  const dispatch = useAppDispatch();
  const [isOpen, setIsOpen] = useState(true);
  const [isTip, setIsTip] = useState(false); // 标记是否加载完成
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (guideInfo) {
      setIsTip(true);
      setIsOpen(guideInfo.newUser);
    }
  }, [guideInfo]);
  const handleChangeStatus = async () => {
    setLoading(true);
    const res = await handleUserGuideStatusUpdate({ login: false });
    console.log('🚀 ~ handleChangeStatus ~ res:', res);
    if (res.code === 200) {
      setIsOpen(false);
      dispatch(fetchGuideStatus());
    }
    setLoading(false);
  };
  if (!isTip) {
    return null;
  }
  return (
    <>
      {guideInfo ? (
        <InitPoint
          loading={loading}
          isOpen={isOpen}
          title={t('tip.welcome')}
          des={t('tip.first')}
          integral={20}
          changeStatus={handleChangeStatus}
          zIndex={2000}
        />
      ) : null}
    </>
  );
};

export default LoginPoint;
