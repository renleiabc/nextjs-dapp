'use client';

import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { DownOutlined, UserOutlined } from '@ant-design/icons';
import { App, Avatar, Button, Divider, Dropdown, Flex, MenuProps, Modal, Space, Typography } from 'antd';
import { useTranslations } from 'next-intl';
import { useAccount, useAccountEffect, useChainId, useDisconnect, useSignMessage, useSwitchChain } from 'wagmi';

import IconFont from '@/plugins/IconFont';
import { handleAuthlogin } from '@/plugins/request/client/api';
import utils from '@/plugins/utils';
import {
  fetchGuideStatus,
  getOpenWallet,
  getToken,
  getUserInfo,
  openCloseWallet,
  removeToken,
  setToken
} from '@/store/common';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { baseChainId, LOGIN_MESSAGE, TARGET_CHAIN_ID } from '@/wallet';
import { useWalletConnect } from '@/wallet/hook';

console.log('🚀 ~ TARGET_CHAIN_ID:', TARGET_CHAIN_ID);

const { Text } = Typography;
const btnWallet = { height: '120px', border: 0, boxShadow: 'none', width: '45%' };
export default function ConnectWallet({ width = 'auto' }: { width?: string }) {
  const tCommon = useTranslations('common');
  const searchParams = useSearchParams();
  const inviteCode = searchParams.get('inviteCode');
  const prevAddressRef = useRef<`0x${string}` | undefined>(undefined);
  const { metaMask, coinBase, walletConnect } = useWalletConnect();
  const { isSuccess: isSwitchSuccess, switchChainAsync } = useSwitchChain();
  const { address, isConnected } = useAccount();
  const isOpenWallet = useAppSelector(getOpenWallet);
  const userInfo = useAppSelector(getUserInfo);
  const token = useAppSelector(getToken);
  const dispatch = useAppDispatch();
  const chainId = useChainId();
  const { disconnect } = useDisconnect();
  const { message } = App.useApp();
  const t = useTranslations('common');
  const {
    data: dataSignature,
    isSuccess: isSignSuccess,
    isError: isSignError,
    signMessage,
    error: signError
  } = useSignMessage();
  useAccountEffect({
    async onConnect(data) {
      if (data.address && !token) {
        prevAddressRef.current = data.address;
        localStorage.setItem('address', data.address);
        console.log('🚀 ~ onConnect ~ chainId:', chainId);
        console.log('🚀 ~ onConnect ~ baseChainId():', baseChainId());
        //  signMessage({ message: LOGIN_MESSAGE });
        if (chainId !== TARGET_CHAIN_ID) {
          try {
            await switchChainAsync({ chainId: baseChainId() });
          } catch (err: any) {
            console.log('🚀 ~ onConnect ~ err:', err);
            message.error('login.switch');
            return;
          }
        } else {
          signMessage({ message: LOGIN_MESSAGE });
        }
      }
    },
    onDisconnect() {
      dispatch(removeToken());
      window.location.href = '/';
    }
  });
  // const provider = useProvider();
  // const [tokenData, setTokenData] = useState('');
  useEffect(() => {
    console.log('isSwitchSuccess', isSwitchSuccess);
    if (isSwitchSuccess) {
      signMessage({ message: LOGIN_MESSAGE });
    }
  }, [isSwitchSuccess, signMessage]);
  const handleShowModal = () => {
    dispatch(removeToken());
    disconnect();
    dispatch(openCloseWallet(true));
  };
  const hideModal = () => {
    dispatch(openCloseWallet(false));
  };
  const handleConnectMetamask = () => {
    try {
      if (!isConnected && !address) {
        //  switchChain({ chainId: chainId });
        metaMask();
        hideModal();
      }
    } catch (error: any) {
      if (error.code === 4001 || error.message.includes('user rejected')) {
        message.warning(tCommon('wallet.break'));
      } else {
        console.error(error);
        message.warning(tCommon('wallet.error'));
      }
    }
  };
  const handleConnectCoinbase = () => {
    try {
      if (!isConnected && !address) {
        // switchChain({ chainId: chainId });
        coinBase();
        hideModal();
      }
    } catch (error: any) {
      if (error.code === 4001 || error.message.includes('user rejected')) {
        message.warning(tCommon('wallet.break'));
      } else {
        console.error(error);
        message.warning(tCommon('wallet.error'));
      }
    }
  };
  const handleWalletConnect = () => {
    try {
      if (!isConnected && !address) {
        // switchChain({ chainId: chainId });
        walletConnect();
        hideModal();
      }
    } catch (error: any) {
      if (error.code === 4001 || error.message.includes('user rejected')) {
        message.warning(t('wallet.break'));
      } else {
        console.error(error);
        message.warning(t('wallet.error'));
      }
    }
  };
  const handleLoginUser = useCallback(async () => {
    try {
      if (!isConnected && !address) return;
      const res = await handleAuthlogin({
        walletAddress: address as `0x${string}`,
        signature: dataSignature as `0x${string}`,
        parentInviteCode: inviteCode || null
      });
      console.log('🚀 ~ handleLoginUser ~ res:', res);
      dispatch(setToken(res.data.accessToken));
      dispatch(openCloseWallet(false));
      window.location.href = '/';
    } catch (error: any) {
      console.error(`${tCommon('wallet.error')}:`, error);
      if (error.code === 4001 || error.message.includes('user rejected')) {
        message.warning(tCommon('wallet.break'));
      } else {
        console.error(error);
        message.warning(tCommon('wallet.error'));
      }
    }
  }, [address, dataSignature, dispatch, inviteCode, isConnected, message, tCommon]);
  const handleMetaMaskBreak = useCallback(
    async (key: string) => {
      console.log('🚀 ~ ConnectWallet ~ key:', key);
      if (key === '1') {
        disconnect();
      } else {
        window.location.href = `/personal/${userInfo?.sysUser.userId}`;
      }
    },
    [disconnect, userInfo?.sysUser.userId]
  );
  useEffect(() => {
    const prev = localStorage.getItem('address');
    if (isConnected && address && address.toLowerCase() !== prev?.toLowerCase()) {
      localStorage.setItem('address', address!);
      const timeout = setTimeout(() => {
        signMessage({ message: LOGIN_MESSAGE });
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [isConnected, address, signMessage, token]);
  useEffect(() => {
    if (isSignSuccess) {
      handleLoginUser();
    }
  }, [isSignSuccess, handleLoginUser, token]);
  useEffect(() => {
    if (isSignError && signError) {
      console.log('🚀 ~ useEffect ~ signError:', signError);
      message.error(tCommon('wallet.signError'));
    }
  }, [isSignError, message, signError, tCommon]);
  const items: MenuProps['items'] = useMemo(() => {
    if (!isConnected || !address) return [];
    const disWallet = {
      label: (
        <Button
          onClick={() => handleMetaMaskBreak('1')}
          type="text"
          icon={<IconFont type="icon-break" className="mr-2 !text-[15px]" />}
          className="!text-[12px] !text-[#FE3F3F]"
        >
          {t('nav.break')}
        </Button>
      ),
      key: '1'
    };
    if (token) {
      return [
        {
          label: (
            <Button
              onClick={() => handleMetaMaskBreak('0')}
              type="text"
              icon={<UserOutlined className="mr-2 !text-[15px]" />}
              className="!w-full !justify-start !text-[12px]"
            >
              {t('nav.personal')}
            </Button>
          ),
          key: '0'
        },
        disWallet
      ];
    }
    return [disWallet];
  }, [address, handleMetaMaskBreak, isConnected, t, token]);
  useEffect(() => {
    if (!token) {
      disconnect();
    } else {
      dispatch(fetchGuideStatus());
    }
  }, [disconnect, dispatch, token]);
  return (
    <Flex style={{ width }}>
      {/* <LoginTip></LoginTip> */}
      {address ? (
        <Dropdown menu={{ items }} trigger={['click']} placement="bottom" arrow={true}>
          <Button type="primary" iconPosition="end" icon={<DownOutlined />} style={{ width: '100%', fontSize: 14 }}>
            <Text className="!text-white" style={{ fontSize: 14 }}>
              {utils.shortAddress(address, 4, 6)}
            </Text>
          </Button>
        </Dropdown>
      ) : (
        <Button onClick={handleShowModal} type="primary" style={{ width: '100%', fontSize: 14 }}>
          {t('nav.connect')}
        </Button>
      )}
      <Modal
        centered
        title={t('login.title')}
        open={isOpenWallet}
        footer={null}
        onCancel={hideModal}
        className={'modal-wallet'}
        width={'90%'}
      >
        <div className="modal-wallet-des !mx-6">
          <Text className="!text-sm" type="secondary">
            {t('login.des')}
          </Text>
        </div>
        <Divider />
        <Flex className="!m-6" justify="space-between" gap={20} wrap>
          <Button type="default" style={btnWallet} onClick={handleConnectMetamask}>
            <Space direction="vertical" align="center">
              <Avatar
                src="/images/model/metamask.png"
                alt="metamask"
                size={50}
                style={{ marginBottom: 10 }}
                shape="square"
              />
              <Text> MetaMask</Text>
            </Space>
          </Button>
          <Button type="default" style={btnWallet} onClick={handleConnectCoinbase}>
            <Space direction="vertical" align="center">
              <Avatar src="/images/model/coinbase.png" alt="coinbase" size={50} style={{ marginBottom: 10 }} />
              <Text>Coinbase</Text>
            </Space>
          </Button>
          <Button type="default" style={btnWallet} onClick={handleWalletConnect}>
            <Space direction="vertical" align="center">
              <Avatar src="/images/model/wallet.png" alt="coinbase" size={50} style={{ marginBottom: 10 }} />
              <Text>WalletConnect</Text>
            </Space>
          </Button>
        </Flex>
      </Modal>
    </Flex>
  );
}
