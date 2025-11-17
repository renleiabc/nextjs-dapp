'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Flex, Image, Space, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import IconSmall from '@/components/common/IconSmall';
import { getAppNewVersion } from '@/plugins/request/client/api';
import { useTheme } from '@/theme/ThemeContext';
import { VersionItem } from '@/types';

const { Text, Title } = Typography;
const MTaskCenter = () => {
  const t = useTranslations('integral');
  const { themeMode } = useTheme();
  const [androidInfo, setAndroidInfo] = useState<VersionItem | null>(null);
  const [iosInfo, setIosInfo] = useState<VersionItem | null>(null);

  useEffect(() => {
    const fetchNewVersion = async () => {
      const res = await getAppNewVersion();
      console.log('🚀 ~ fetch ~ res:', res);
      if (res.code === 200) {
        const android = res.data.find((item) => item.appType === '0');
        const ios = res.data.find((item) => item.appType === '1');
        if (android) {
          setAndroidInfo(android);
        }
        if (ios) {
          setIosInfo(ios);
        }
      }
    };
    fetchNewVersion();
  }, []);
  return (
    <div>
      <Flex align="center" className="mb-5">
        <Space className="rectangle-with-triangle bg-[#3f7ffe] px-2 py-0.5" align="center">
          <IconSmall type="icon-task" size={15} />
          <Text className="text-sm !text-white">{t('task')}</Text>
        </Space>
        <IconSmall type="icon-details1" size={60} className="ml-2" />
      </Flex>
      <Flex vertical align="center" gap={5} className="!my-5">
        <Title level={5}>{t('exchangeusdc')}</Title>
        <Text type="secondary">{t('downloadapp')}</Text>
      </Flex>
      <Flex vertical justify="space-around" align="center" wrap={true} gap={24} className="!mb-10">
        <Link className="cursor-pointer" href={iosInfo ? iosInfo.downloadUrl : '#'} style={{ width: '200px' }}>
          <Image
            src={themeMode === 'dark' ? '/images/download/ios-dark.png' : '/images/download/ios-light.png'}
            alt="android"
            width={'100%'}
            preview={false}
          />
        </Link>
        <Link
          className="cursor-pointer"
          href="https://play.google.com/store/apps/details?id=com.creat.crevalue&pli=1"
          style={{ width: '200px' }}
        >
          <Image
            src={themeMode === 'dark' ? '/images/download/googlepay-dark.png' : '/images/download/googlepay-light.png'}
            alt="android"
            width={'100%'}
            preview={false}
          />
        </Link>
        <Link className="cursor-pointer" href={androidInfo ? androidInfo.downloadUrl : '#'} style={{ width: '200px' }}>
          <Image
            src={themeMode === 'dark' ? '/images/download/android-dark.png' : '/images/download/android-light.png'}
            alt="android"
            width={'100%'}
            preview={false}
          />
        </Link>
      </Flex>
      <Flex justify="center" className="!mb-20">
        <Image preview={false} src="/images/download/phone.png" alt="phone" width={'80%'}></Image>
      </Flex>
    </div>
  );
};

export default MTaskCenter;
