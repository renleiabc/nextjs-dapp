'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Avatar, Button, Col, Flex, Image, Row, Skeleton, Space, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import Container from '@/components/common/Container';
import { getAppNewVersion, getFansRanking } from '@/plugins/request/client/api';
import { useTheme } from '@/theme/ThemeContext';
import { FanInfo, VersionItem } from '@/types';
import HomeCollapse from '../HomeCollapse';
import MobileFastMarquee from './MobileFastMarquee';
import MobileVideoPlayer from './MobileVideoPlayer';

const { Title, Text } = Typography;
const chunkSize = 12;
const MContent = () => {
  const t = useTranslations('home');
  const { themeMode } = useTheme();
  const [androidInfo, setAndroidInfo] = useState<VersionItem | null>(null);
  const [iosInfo, setIosInfo] = useState<VersionItem | null>(null);
  const [fanInfos, setFanInfos] = useState<FanInfo[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchNewVersion = async () => {
      try {
        setLoading(true);
        const [res, res1] = await Promise.all([getAppNewVersion(), getFansRanking()]);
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
        if (res1.code === 200 && res1.data) {
          setFanInfos(res1.data);
        }
      } catch (error) {
        console.log('🚀 ~ fetchNewVersion ~ error:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchNewVersion();
  }, []);
  return (
    <Row justify={'center'}>
      <Col span={22}>
        <Flex
          gap={20}
          vertical
          justify="center"
          style={{ width: '100%', marginBottom: '60px', marginTop: '80px' }}
          align="center"
        >
          <Avatar src={themeMode === 'dark' ? '/images/home/logo.png' : '/images/home/logo-light.png'} size={100} />
          <Title level={1} style={{ margin: 0, fontSize: '35px', color: themeMode === 'light' ? '#3F7FFE' : '#fff' }}>
            CreatorX
          </Title>
          <Text style={{ fontSize: '20px' }}>Web3 Creator Economy Platform</Text>
        </Flex>
        <Flex justify="center" style={{ marginBottom: '100px' }}>
          <MobileVideoPlayer
            width="70%"
            src={'https://vod.creatorx.me/41663662vodhk1500037485/717b6d275145403703802258799/pOFcULLORZIA.mp4'}
            loop={true}
            borderRadius={25}
            backgroundImage="/images/home/iPhone.png"
          />
        </Flex>
        <Flex justify="center" style={{ marginBottom: '60px' }}>
          <Button
            type="text"
            size="large"
            className="hover-bright-button"
            style={{
              color: themeMode === 'light' ? '#3F7FFE' : '#fff',
              fontWeight: 'bold',
              fontSize: '20px',
              width: '310px'
            }}
          >
            {t('download')}
          </Button>
        </Flex>
        <Flex justify="space-between" align="center" wrap={true} vertical gap={20} style={{ marginBottom: '100px' }}>
          <Link
            style={{
              width: '60%',
              border: 0,
              padding: 0,
              cursor: 'pointer'
            }}
            href={iosInfo ? iosInfo.downloadUrl : ''}
          >
            <Image
              width={'100%'}
              loading="lazy"
              src={themeMode === 'dark' ? '/images/download/ios-dark.png' : '/images/home/download/light/ios-light.png'}
              alt="ios"
              preview={false}
            ></Image>
          </Link>
          <Link
            style={{
              width: '60%',
              border: 0,
              padding: 0,
              cursor: 'pointer'
            }}
            href="https://play.google.com/store/apps/details?id=com.creat.crevalue&pli=1"
          >
            <Image
              width={'100%'}
              loading="lazy"
              src={
                themeMode === 'dark'
                  ? '/images/download/googlepay-dark.png'
                  : '/images/home/download/light/googlepay-light.png'
              }
              alt="googlepay"
              preview={false}
            ></Image>
          </Link>
          <Link
            href={androidInfo ? androidInfo.downloadUrl : ''}
            style={{
              width: '60%',
              border: 0,
              padding: 0,
              cursor: 'pointer'
            }}
          >
            <Image
              loading="lazy"
              width={'100%'}
              src={
                themeMode === 'dark'
                  ? '/images/download/android-dark.png'
                  : '/images/home/download/light/android-light.png'
              }
              alt="android"
              preview={false}
            ></Image>
          </Link>
        </Flex>
      </Col>
      <Flex justify="center" style={{ marginBottom: '60px' }}>
        <Button
          type="text"
          size="large"
          className="hover-bright-button"
          style={{
            color: themeMode === 'light' ? '#3F7FFE' : '#fff',
            fontWeight: 'bold',
            fontSize: '20px',
            width: '310px'
          }}
        >
          {t('title')}
        </Button>
      </Flex>
      <Flex vertical style={{ marginBottom: '100px' }}>
        {fanInfos.length ? (
          [1, 2, 3, 4, 5].map((item: number) => {
            return (
              <MobileFastMarquee
                direction={item % 2 === 0 ? 'right' : 'left'}
                speed={40}
                fanInfos={fanInfos.slice((item - 1) * chunkSize, item * chunkSize)}
                key={item}
              ></MobileFastMarquee>
            );
          })
        ) : (
          <Skeleton active avatar loading={loading} paragraph={{ rows: 4 }} />
        )}
      </Flex>
      <Col span={20}>
        <Flex justify="center" style={{ marginBottom: '60px' }}>
          <Button
            className="hover-bright-button"
            type="text"
            style={{
              color: themeMode === 'light' ? '#3F7FFE' : '#fff',
              fontWeight: 'bold',
              fontSize: '20px',
              width: '310px'
            }}
          >
            {t('top')}
          </Button>
        </Flex>
        <Flex justify="center" wrap={true} className="!mb-[100px]" vertical align="center">
          {[1, 2].map((item) => {
            return (
              <Flex key={item} style={{ width: '100%' }} className="!mb-5">
                <Image
                  loading="lazy"
                  src={`/images/home/mobile/${themeMode}/${item}.png`}
                  alt="integral"
                  preview={false}
                  width={'100%'}
                />
              </Flex>
            );
          })}
        </Flex>
      </Col>
      <Container>
        <Row justify={'center'} className="!py-6">
          <Col span={20}>
            <Flex justify="center" style={{ marginBottom: '60px' }}>
              <Button
                className="hover-bright-button"
                type="text"
                style={{
                  color: themeMode === 'light' ? '#3F7FFE' : '#fff',
                  fontWeight: 'bold',
                  fontSize: '20px',
                  width: '310px'
                }}
              >
                {t('highlight')}
              </Button>
            </Flex>
            <Flex justify="space-between" wrap={true} gap={40}>
              <Flex vertical gap={20} style={{ width: '100%' }}>
                <Image loading="lazy" src="/images/home/content.png" alt="integral" preview={false} width={72} />
                <Space direction="vertical" size={20}>
                  <Title level={3} style={{ color: themeMode === 'light' ? '#3F7FFE' : '#fff', margin: 0 }}>
                    {t('content')}
                  </Title>
                  <Text type="secondary" style={{ fontSize: '14px' }}>
                    {t('contentDes')}
                  </Text>
                </Space>
              </Flex>
              <Flex vertical gap={20} style={{ width: '100%' }}>
                <Image loading="lazy" src="/images/home/social.png" alt="integral" preview={false} width={72} />
                <Space direction="vertical" size={20}>
                  <Title level={3} style={{ color: themeMode === 'light' ? '#3F7FFE' : '#fff', margin: 0 }}>
                    {t('social')}
                  </Title>
                  <Text type="secondary" style={{ fontSize: '14px' }}>
                    {t('socialDes')}
                  </Text>
                </Space>
              </Flex>
              <Flex vertical gap={20} style={{ width: '100%' }}>
                <Image loading="lazy" src="/images/home/wallet.png" alt="integral" preview={false} width={72} />
                <Space direction="vertical" size={20}>
                  <Title level={3} style={{ color: themeMode === 'light' ? '#3F7FFE' : '#fff', margin: 0 }}>
                    {t('wallet')}
                  </Title>
                  <Flex vertical>
                    <Text type="secondary" style={{ fontSize: '14px' }}>
                      {t('walletDes')}
                    </Text>
                    <Text type="secondary" style={{ fontSize: '14px' }}>
                      • {t('walletDes1')}{' '}
                    </Text>
                    <Text type="secondary" style={{ fontSize: '14px' }}>
                      • {t('walletDes2')}
                    </Text>
                    <Text type="secondary" style={{ fontSize: '14px' }}>
                      • {t('walletDes3')}
                    </Text>
                  </Flex>
                </Space>
              </Flex>
            </Flex>
          </Col>
        </Row>
      </Container>
      <Col span={20}>
        <Flex
          justify="center"
          gap={30}
          align="center"
          style={{
            width: '100%',
            backgroundImage: `url(/images/home/mobile/bg.png)`,
            backgroundSize: '100% 100%',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'buttom buttom' // 居中显示
          }}
          vertical
          className="!pb-[100px]"
        >
          <Image loading="lazy" src="/images/home/security.png" alt="integral" preview={false} width={150} />
          <Flex vertical style={{ flex: 1 }}>
            <div className="!mb-2">
              <Text className="!mr-1 !font-bold !text-[rgb(63,127,254)]" style={{ fontSize: '20px' }}>
                {t('security')}
              </Text>
              <Text className="!font-bold" style={{ fontSize: '20px' }}>
                {t('securityTitle')}
              </Text>
            </div>
            <Text type="secondary" style={{ flex: 1, fontSize: '14px' }}>
              {t('securityDes')}
            </Text>
          </Flex>
        </Flex>
        <Flex justify="center" style={{ marginBottom: '60px' }}>
          <Button
            className="hover-bright-button"
            type="text"
            style={{
              color: themeMode === 'light' ? '#3F7FFE' : '#fff',
              fontWeight: 'bold',
              fontSize: '20px',
              width: '310px'
            }}
          >
            {t('question')}
          </Button>
        </Flex>
        <HomeCollapse></HomeCollapse>
      </Col>
    </Row>
  );
};

export default MContent;
