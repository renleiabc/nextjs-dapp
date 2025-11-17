import React from 'react';
import { useTranslations } from 'next-intl';

interface LiveStatusProps {
  hasLive: boolean;
}

const LiveStatus: React.FC<LiveStatusProps> = ({ hasLive }) => {
  const t = useTranslations('live');
  return <div>{hasLive ? t('t3') : t('t2')}</div>;
};

export default LiveStatus;
