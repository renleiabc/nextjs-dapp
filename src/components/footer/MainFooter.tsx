'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Col, Collapse, Divider, Flex, Grid, Popconfirm, QRCode, Row, Typography } from 'antd';
import { Footer } from 'antd/es/layout/layout';
import { useLocale, useTranslations } from 'next-intl';

import IconFont from '@/plugins/IconFont';
import { getAppConfDocument } from '@/plugins/request/client/api';
import { LangType, PolicyLink } from '@/types';

const { Text, Title } = Typography;

const { useBreakpoint } = Grid;
const stylesCollapse = { header: { padding: 0, marginBottom: 20 }, body: { padding: '10px' } };
const MainFooter = () => {
  const screens = useBreakpoint();
  const t = useTranslations('common');
  const locale = useLocale() as LangType;
  const [aboutUs, setAboutUs] = useState<PolicyLink[]>([]);
  const [liveStream, setLiveStream] = useState<PolicyLink[]>([]);

  useEffect(() => {
    const fetchGetConf = async () => {
      try {
        const res = await getAppConfDocument();
        console.log('🚀 ~ fetchGetConf ~ res:', res);
        if (res.code === 200 && res.data) {
          if (res.data.aboutUs && Array.isArray(res.data.aboutUs)) {
            setAboutUs(res.data.aboutUs);
          }
          if (res.data.liveStream && Array.isArray(res.data.liveStream)) {
            setLiveStream(res.data.liveStream);
          }
        }
      } catch {}
    };
    fetchGetConf();
  }, []);
  const ProductFooter = () => {
    return (
      <>
        <div className="mb-5">
          <Link href={'/'} prefetch={false}>
            <Text className="hover:text-[#3F7FFE]!" style={{ fontSize: 14 }}>
              {t('nav.home')}
            </Text>
          </Link>
        </div>
        <div className="mb-5">
          <Link href={'/token'} prefetch={false}>
            <Text className="hover:text-[#3F7FFE]!" style={{ fontSize: 14 }}>
              {t('nav.market')}
            </Text>
          </Link>
        </div>
        {screens.md ? (
          <div className="mb-5">
            <Link href={'/live'} prefetch={false}>
              <Text className="hover:text-[#3F7FFE]!" style={{ fontSize: 14 }}>
                {t('nav.live')}
              </Text>
            </Link>
          </div>
        ) : (
          ''
        )}

        <div className="mb-5">
          <Link href={'/integral'} prefetch={false}>
            <Text className="hover:text-[#3F7FFE]!" style={{ fontSize: 14 }}>
              {t('nav.integral')}
            </Text>
          </Link>
        </div>
        <div className="mb-5">
          <Link href={'/community'} prefetch={false}>
            <Text className="hover:text-[#3F7FFE]!" style={{ fontSize: 14 }}>
              {t('nav.community')}
            </Text>
          </Link>
        </div>
      </>
    );
  };
  const AboutUsFooter = () => {
    return (
      <>
        {aboutUs.map((item) => {
          return (
            <div key={item.order} className="mb-5" style={{ fontWeight: 400 }}>
              <Link
                href={`${item.url}?lang=${locale}`}
                target="_blank"
                prefetch={false}
                className="hover:text-[#3F7FFE]!"
              >
                <Text className="hover:text-[#3F7FFE]!" style={{ fontSize: 14 }}>
                  {item.name}
                </Text>
              </Link>
            </div>
          );
        })}
      </>
    );
  };
  const LiveStreamFooter = () => {
    return (
      <>
        {liveStream.map((item) => {
          return (
            <div key={item.order} className="mb-5" style={{ fontWeight: 400 }}>
              <Link
                href={`${item.url}?lang=${locale}`}
                prefetch={false}
                className="hover:text-[#3F7FFE]!"
                target="_blank"
              >
                <Text className="hover:text-[#3F7FFE]!" style={{ fontSize: 14 }}>
                  {item.name}
                </Text>
              </Link>
            </div>
          );
        })}
      </>
    );
  };
  const PopconfirmFooter = () => {
    return (
      <>
        <Popconfirm
          placement="bottom"
          title={''}
          icon={<></>}
          description={
            <div>
              <div className="mb-5 flex justify-center p-2">
                <div className="relative text-center">
                  <div className="absolute top-0 left-0 h-5 w-5 translate-x-[-10px] translate-y-[-10px] rounded-tl-xl border-t-4 border-l-4 border-blue-500"></div>
                  <div className="absolute top-0 right-0 h-5 w-5 translate-x-[10px] translate-y-[-10px] rounded-tr-xl border-t-4 border-r-4 border-blue-500"></div>
                  <div className="absolute bottom-0 left-0 h-5 w-5 translate-x-[-10px] translate-y-[10px] rounded-bl-xl border-b-4 border-l-4 border-blue-500"></div>
                  <div className="absolute right-0 bottom-0 h-5 w-5 translate-x-[10px] translate-y-[10px] rounded-br-xl border-r-4 border-b-4 border-blue-500"></div>
                  <QRCode
                    errorLevel="H"
                    value="https://branch.creatorx.me"
                    icon="/images/logo.png"
                    iconSize={30}
                    bordered={false}
                    size={120}
                  />
                </div>
              </div>
              <Text className="!text-xs" style={{ fontSize: 14 }}>
                {t('footer.qrcode')}
              </Text>
            </div>
          }
          trigger={'hover'}
          okButtonProps={{ style: { display: 'none' } }}
          showCancel={false}
        >
          <Text className="cursor-pointer hover:text-[#3F7FFE]!" style={{ fontSize: 14 }}>
            {t('footer.immediately')}
          </Text>
        </Popconfirm>
      </>
    );
  };
  return (
    <Footer style={{ paddingTop: 10 }}>
      <Row justify={'center'}>
        <Col xs={22} sm={22} md={22} lg={20} xl={20} xxl={16}>
          {screens.md ? (
            <Row>
              <Col xs={23} sm={10} md={2} lg={2}>
                <Title style={{ marginBottom: 20, fontWeight: 500 }} level={5}>
                  {t('footer.community')}
                </Title>
                <Divider />
                <Link
                  href="https://x.com/CreatorX_Labs"
                  target="_blank"
                  prefetch={false}
                  className="mb-5 flex items-center hover:text-[#3F7FFE]"
                >
                  <IconFont type="icon-x" style={{ fontSize: 20 }} className="mr-2" />
                  <Text className="hover:text-[#3F7FFE]!">X</Text>
                </Link>
                <Link
                  href="https://t.me/CreatorX_Official_Group"
                  target="_blank"
                  prefetch={false}
                  className="mb-5 flex items-center"
                >
                  <IconFont type="icon-tg" style={{ fontSize: 20 }} className="mr-2" />
                  <Text className="hover:text-[#3F7FFE]!">Telegram</Text>
                </Link>
                {/*  <Link href="https://discord.gg/GFZc5tp837" prefetch={false} className="mb-5 flex items-center">
                  <IconFont type="icon-dis" style={{ fontSize: 20 }} className="mr-2" />
                  <Text className="hover:text-[#3F7FFE]!">Discord</Text>
                </Link> */}
              </Col>
              <Col xs={23} sm={10} md={2} lg={2} offset={1}>
                <Title style={{ marginBottom: 20, fontWeight: 500 }} level={5}>
                  {t('footer.product')}
                </Title>
                <Divider />
                <ProductFooter />
              </Col>
              <Col xs={23} sm={10} md={8} lg={5} offset={1}>
                <Title style={{ marginBottom: 20, fontWeight: 500 }} level={5}>
                  {t('footer.about')}
                </Title>
                <Divider />
                <AboutUsFooter />
              </Col>
              <Col xs={23} sm={10} md={5} lg={4} offset={1}>
                <Title style={{ marginBottom: 20, fontWeight: 500 }} level={5}>
                  {t('footer.rules')}
                </Title>
                <Divider />
                <LiveStreamFooter />
              </Col>
              <Col xs={23} sm={10} md={3} lg={3} offset={1}>
                <Title style={{ marginBottom: 20, fontWeight: 500 }} level={5}>
                  {t('footer.download')}
                </Title>
                <Divider />
                <div className="mt-5">
                  <PopconfirmFooter />
                </div>
              </Col>
            </Row>
          ) : (
            <>
              <Flex justify="space-between" align="center">
                <Text style={{ marginBottom: 20, fontSize: 18 }}>{t('footer.community')}</Text>
                <Flex gap={20}>
                  <Link
                    href="https://x.com/CreatorX_Labs"
                    target="_blank"
                    prefetch={false}
                    className="mb-5 flex items-center hover:text-[#3F7FFE]"
                  >
                    <IconFont type="icon-x" style={{ fontSize: 20 }} className="mr-2" />
                  </Link>
                  <Link
                    href="https://t.me/CreatorX_Official_Group"
                    target="_blank"
                    prefetch={false}
                    className="mb-5 flex items-center"
                  >
                    <IconFont type="icon-tg" style={{ fontSize: 20 }} className="mr-2" />
                  </Link>
                  {/*  <Link href="https://discord.gg/GFZc5tp837" prefetch={false} className="mb-5 flex items-center">
                    <IconFont type="icon-dis" style={{ fontSize: 20 }} className="mr-2" />
                  </Link> */}
                </Flex>
              </Flex>
              <Collapse
                accordion
                expandIconPosition="end"
                style={{ padding: 0 }}
                ghost
                items={[
                  {
                    styles: stylesCollapse,
                    key: '1',
                    label: <Text style={{ fontSize: 18 }}>{t('footer.product')}</Text>,
                    children: <ProductFooter />
                  },
                  {
                    styles: stylesCollapse,
                    key: '2',
                    label: <Text style={{ fontSize: 18 }}>{t('footer.about')}</Text>,
                    children: <AboutUsFooter />
                  },
                  {
                    styles: stylesCollapse,
                    key: '3',
                    label: <Text style={{ fontSize: 18 }}>{t('footer.rules')}</Text>,
                    children: <LiveStreamFooter />
                  },
                  {
                    styles: stylesCollapse,
                    key: '4',
                    label: <Text style={{ fontSize: 18 }}>{t('footer.download')}</Text>,
                    children: <PopconfirmFooter />
                  }
                ]}
              />
            </>
          )}
        </Col>
      </Row>

      <Divider style={{ margin: '20px 0' }} />
      <div className="mb-5 text-center">
        <Text> CreatorX ©{new Date().getFullYear()}</Text>
      </div>
    </Footer>
  );
};

export default MainFooter;
