'use client';

import { useEffect } from 'react';
import { Button, Col, Flex, Grid, Image, Row } from 'antd';
import { Header } from 'antd/es/layout/layout';
import { useDisconnect } from 'wagmi';

import { fetchAuthUser, fetchLanguageList, getToken } from '@/store/common';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { headerHeight } from '@/theme/themeConfig';
import { useTheme } from '@/theme/ThemeContext';
import ConnectWallet from './ConnectWallet';
import LangSwitch from './LangSwitch';
import MenuNav from './MenuNav';
import MobileNavBar from './mobile/MobileNavBar';
import MSearchToken from './mobile/MSearchToken';
import QRCodeDownload from './QRCodeDownload';
import SearchToken from './SearchToken';
import SendToken from './SendToken';
import ToggleTheme from './ToggleTheme';

const { useBreakpoint } = Grid;
const MainHeader = () => {
  const screens = useBreakpoint();
  const { disconnect } = useDisconnect();
  const dispatch = useAppDispatch();
  const token = useAppSelector(getToken);
  const { themeMode } = useTheme();
  useEffect(() => {
    dispatch(fetchLanguageList());
    if (token) {
      dispatch(fetchAuthUser()).then((res: any) => {
        if (res.payload) {
          if (res.payload.code !== 200) {
            disconnect();
          }
        } else {
          disconnect();
        }
      });
    } else {
      disconnect();
    }
  }, [disconnect, dispatch, token]);
  const renderDesktopBar = () => {
    return (
      <Row justify={'center'}>
        <Col span={22}>
          <Flex justify="space-between">
            <MenuNav></MenuNav>
            <Flex vertical={false} align="center">
              <SearchToken></SearchToken>
              <SendToken></SendToken>
              <QRCodeDownload></QRCodeDownload>
              <LangSwitch></LangSwitch>
              <ToggleTheme></ToggleTheme>
              <ConnectWallet></ConnectWallet>
            </Flex>
          </Flex>
        </Col>
      </Row>
    );
  };
  const renderMobileBar = () => {
    return (
      <Row justify={'center'}>
        <Col span={22}>
          <Flex justify="space-between" align="center">
            <Button
              style={{ width: '35px', display: 'block', padding: 0 }}
              variant="link"
              href="/"
              color="default"
              className="!mr-5"
            >
              <Image
                alt="MK3eW3As"
                preview={false}
                src={themeMode === 'dark' ? '/images/logo-dark.png' : '/images/home/logo-light.png'}
                width={'100%'}
              />
            </Button>
            <Flex vertical={false} align="center" flex={1}>
              <MSearchToken></MSearchToken>
              <MobileNavBar></MobileNavBar>
            </Flex>
          </Flex>
        </Col>
      </Row>
    );
  };
  return (
    <Header
      style={{
        borderBottom: `1px solid ${themeMode === 'dark' ? '#252525' : '#f0f0f0'}`,
        borderRadius: '0',
        position: 'fixed',
        left: 0,
        right: 0, // ✅ 替代 width: 100%
        top: 0,
        zIndex: 100,
        height: headerHeight,
        lineHeight: headerHeight,
        overflow: 'hidden'
        // background: '#252525'
      }}
    >
      {screens.md ? renderDesktopBar() : renderMobileBar()}
    </Header>
  );
};

export default MainHeader;
