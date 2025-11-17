import { useEffect, useState } from 'react';
import { Avatar, Button, Col, Flex, Image, Row, Skeleton, Space, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import { getFansRanking } from '@/plugins/request/client/api';
import { useTheme } from '@/theme/ThemeContext';
import { FanInfo } from '@/types';
import Container from '../common/Container';
import DownloadButton from '../common/DownloadButton';
import HomeCollapse from './HomeCollapse';
import UserFastMarquee from './UserFastMarquee';
import VideoPlayer from './VideoPlayer';

const { Title, Text } = Typography;
const chunkSize = 20;
const Content = ({ theme }: { theme: string }) => {
  //  const screens = useBreakpoint();
  const t = useTranslations('home');
  const { themeMode } = useTheme();
  const [fanInfos, setFanInfos] = useState<FanInfo[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchGetTokenDynamic = async () => {
      try {
        setLoading(true);
        const res = await getFansRanking();
        if (res.code === 200) {
          setFanInfos(res.data);
        }
      } catch (error) {
        console.log('🚀 ~ fetchGetTokenDynamic ~ error:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchGetTokenDynamic();
  }, []);
  return (
    <Flex vertical>
      <Row justify={'center'} className="!my-30">
        <Col xs={22} sm={22} md={22} lg={20} xl={20} xxl={20} className="!mb-20">
          <Row wrap={false} justify="space-between">
            <Col span={11} className="!mt-20">
              <Flex vertical>
                <Space size={20} className="!my-8" align="center">
                  <Avatar src={theme === 'dark' ? '/images/home/logo.png' : '/images/home/logo-light.png'} size={100} />
                  <Title level={1} style={{ margin: 0, fontSize: '60px' }}>
                    CreatorX
                  </Title>
                </Space>
                <Space direction="vertical" size={10} className="!mb-5">
                  <Text style={{ fontSize: '35px' }}>Web3 Creator Economy Platform</Text>
                  <Text type="secondary">Download methods we support</Text>
                </Space>
                <DownloadButton theme={theme}></DownloadButton>
              </Flex>
            </Col>
            <Col span={11}>
              <Flex justify="space-between">
                {/* https://vod.creatorx.me/41663662vodhk1500037485/89b4619f5145403703809116368/QB4gmLwy4TwA.mp4 */}
                <VideoPlayer
                  width="45%"
                  src={'https://vod.creatorx.me/41663662vodhk1500037485/692d63765145403703812722245/u0Uz0IqGCaIA.mp4'}
                  loop={true}
                  borderRadius={20}
                  backgroundImage="/images/home/android.png"
                />
                <VideoPlayer
                  width="45%"
                  src={'https://vod.creatorx.me/41663662vodhk1500037485/717b6d275145403703802258799/pOFcULLORZIA.mp4'}
                  loop={true}
                  borderRadius={36}
                  backgroundImage="/images/home/iPhone.png"
                />
                {/*  <Image
                  preview={false}
                  src="/images/home/iPhone.png"
                  alt="phone"
                  width={'45%'}
                  style={{ width: '45%', aspectRatio: '250/520', overflow: 'hidden' }}
                ></Image> */}
              </Flex>
            </Col>
          </Row>
        </Col>
      </Row>
      <Flex justify="center" style={{ marginBottom: '100px' }}>
        <Button
          type="text"
          size="large"
          className="hover-bright-button"
          style={{ color: themeMode === 'light' ? '#3F7FFE' : '#fff', fontWeight: 'bold', cursor: 'default' }}
        >
          {t('title')}
        </Button>
      </Flex>
      <Flex vertical style={{ marginBottom: '150px' }}>
        {fanInfos.length ? (
          [1, 2, 3].map((item: number) => {
            return (
              <UserFastMarquee
                direction={item === 2 ? 'right' : 'left'}
                speed={item === 1 ? 40 : item === 2 ? 50 : 60}
                fanInfos={fanInfos.slice((item - 1) * chunkSize, item * chunkSize)}
                key={item}
              ></UserFastMarquee>
            );
          })
        ) : (
          <Skeleton active avatar loading={loading} paragraph={{ rows: 4 }} />
        )}
      </Flex>
      <Flex justify="center" style={{ marginBottom: '100px' }}>
        <Button
          className="hover-bright-button"
          type="text"
          style={{ color: themeMode === 'light' ? '#3F7FFE' : '#fff', fontWeight: 'bold', cursor: 'default' }}
        >
          {t('top')}
        </Button>
      </Flex>
      <Row justify={'center'} style={{ marginBottom: '160px' }}>
        <Col xs={22} sm={22} md={22} lg={20} xl={20} xxl={20} className="!mb-20">
          <Flex justify="space-between">
            {[1, 2, 3, 4, 5].map((item) => {
              return (
                <Flex key={item} style={{ width: '19%' }}>
                  <Image src={`/images/home/${themeMode}/${item}.png`} alt="integral" preview={false} />
                </Flex>
              );
            })}
          </Flex>
        </Col>
      </Row>
      <Container padding="60px">
        <Flex justify="center" style={{ marginBottom: '60px' }}>
          <Button
            className="hover-bright-button"
            type="text"
            style={{ color: themeMode === 'light' ? '#3F7FFE' : '#fff', fontWeight: 'bold', cursor: 'default' }}
          >
            {t('highlight')}
          </Button>
        </Flex>
        <Row justify={'center'}>
          <Col xs={22} sm={22} md={22} lg={20} xl={20} xxl={20}>
            <Flex justify="space-between">
              <Flex vertical gap={40} style={{ width: '30%' }}>
                <Image src="/images/home/content.png" alt="integral" preview={false} width={72} />
                <Space direction="vertical" size={20}>
                  <Title level={4} style={{ color: themeMode === 'light' ? '#3F7FFE' : '#fff', margin: 0 }}>
                    {t('content')}
                  </Title>
                  <Text type="secondary">{t('contentDes')}</Text>
                </Space>
              </Flex>
              <Flex vertical gap={40} style={{ width: '30%' }}>
                <Image src="/images/home/social.png" alt="integral" preview={false} width={72} />
                <Space direction="vertical" size={20}>
                  <Title level={4} style={{ color: themeMode === 'light' ? '#3F7FFE' : '#fff', margin: 0 }}>
                    {t('social')}
                  </Title>
                  <Text type="secondary">{t('socialDes')}</Text>
                </Space>
              </Flex>
              <Flex vertical gap={40} style={{ width: '30%' }}>
                <Image src="/images/home/wallet.png" alt="integral" preview={false} width={72} />
                <Space direction="vertical" size={20}>
                  <Title level={4} style={{ color: themeMode === 'light' ? '#3F7FFE' : '#fff', margin: 0 }}>
                    {t('wallet')}
                  </Title>
                  <Flex vertical>
                    <Text type="secondary"> {t('walletDes')}</Text>
                    <Text type="secondary">• {t('walletDes1')} </Text>
                    <Text type="secondary">• {t('walletDes2')}</Text>
                    <Text type="secondary">• {t('walletDes3')}</Text>
                  </Flex>
                </Space>
              </Flex>
            </Flex>
          </Col>
        </Row>
      </Container>
      <Row
        justify={'center'}
        style={{
          padding: '150px 0',
          backgroundImage: `url(/images/home/bg.png)`,
          backgroundSize: '100% 100%',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center' // 居中显示
        }}
      >
        <Col xs={22} sm={22} md={22} lg={16} xl={12} xxl={10}>
          <Flex justify="center" gap={30} align="center" style={{ width: '100%' }}>
            <Image src="/images/home/security.png" alt="integral" preview={false} width={250} />
            <Flex vertical style={{ flex: 1 }}>
              <div className="!mb-2">
                <Text className="!mr-1 !font-bold !text-[rgb(63,127,254)]" style={{ fontSize: '24px' }}>
                  {t('security')}
                </Text>
                <Text className="!font-bold" style={{ fontSize: '24px' }}>
                  {t('securityTitle')}
                </Text>
              </div>
              <Text type="secondary" style={{ flex: 1 }}>
                {t('securityDes')}
              </Text>
            </Flex>
          </Flex>
        </Col>
      </Row>
      <Flex justify="center" style={{ marginBottom: '100px' }}>
        <Button
          className="hover-bright-button"
          type="text"
          style={{ color: themeMode === 'light' ? '#3F7FFE' : '#fff', fontWeight: 'bold', cursor: 'default' }}
        >
          {t('question')}
        </Button>
      </Flex>
      <Row justify={'center'}>
        <Col xs={22} sm={22} md={22} lg={20} xl={20} xxl={20} className="!mb-20">
          <HomeCollapse></HomeCollapse>
        </Col>
      </Row>
    </Flex>
  );
};
export default Content;
