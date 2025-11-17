'use client';

import { useState } from 'react';
import { CloseOutlined } from '@ant-design/icons';
import { Button, Flex } from 'antd';

import Container from '@/components/common/Container';
import IconSmall from '@/components/common/IconSmall';
import MConnectWallet from './MConnectWallet';
import MMenuNav from './MMenuNav';
import MSendToken from './MSendToken';

const MobileNavBar = () => {
  const [visible, setVisible] = useState(false);
  const handleOpenMenu = () => {
    console.log('handleOpenMenu');
    setVisible(!visible);
  };
  return (
    <div className="align-center flex">
      <Button type="text" style={{ padding: 0 }} onClick={handleOpenMenu}>
        <IconSmall type="icon-nav" size={20} />
      </Button>
      <div
        className={`fixed inset-0 top-0 left-0 z-[1000] h-screen w-screen transition-all duration-300 ease-in-out ${visible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}
      >
        <Container className="h-full">
          <Flex justify="space-between" className="!mb-4">
            <Button type="text" onClick={() => setVisible(false)} style={{ padding: 0, marginLeft: 'auto' }}>
              <CloseOutlined style={{ fontSize: 20 }} />
            </Button>
          </Flex>
          <Flex align="center" justify="space-between" className="!mb-3">
            <MSendToken width="46%"></MSendToken>
            <MConnectWallet width="46%"></MConnectWallet>
          </Flex>
          <MMenuNav openMenu={handleOpenMenu}></MMenuNav>
        </Container>
      </div>
    </div>
  );
};

export default MobileNavBar;
