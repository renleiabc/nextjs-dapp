import { useTranslations } from 'next-intl';

const NoData = () => {
  const t = useTranslations('common');
  return <div>{t('other.noData')}</div>;
};

export default NoData;
