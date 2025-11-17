'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

import { handleUserGuideStatusUpdate } from '@/plugins/request/client/integral';
import { fetchGuideStatus, getGuideInfo } from '@/store/common';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import InitPoint from '../common/InitPoint';

const SendTip = () => {
  const dispatch = useAppDispatch();
  const guideInfo = useAppSelector(getGuideInfo);
  const t = useTranslations('common');
  const [isOpen, setIsOpen] = useState(true);
  const [isTip, setIsTip] = useState(false); // 标记是否加载完成
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (guideInfo) {
      const tasks = guideInfo.tasks.find((item) => item.taskKey === 'tokenLaunch');
      console.log('🚀 ~ useEffect ~ tasks:', tasks);
      setIsTip(true);
      setIsOpen(tasks!.status);
    }
  }, [guideInfo]);
  const handleChangeStatus = async () => {
    setLoading(true);
    const res = await handleUserGuideStatusUpdate({ tokenLaunch: false });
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
          title={t('tip.send')}
          des={t('tip.sendDes')}
          integral={200}
          changeStatus={handleChangeStatus}
        />
      ) : null}
    </>
  );
};

export default SendTip;
