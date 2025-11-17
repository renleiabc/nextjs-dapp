'use client';

import { useCallback, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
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
import { setDisconnectWallet } from '@/wallet/disconnectWallet';
import { useWalletConnect } from '@/wallet/hook';

const { Text } = Typography;
const btnWallet = { height: '140px', border: 0, boxShadow: 'none', width: '180px' };
// wallet
export default function ConnectWallet() {
  const t = useTranslations('common');
  const searchParams = useSearchParams();
  const inviteCode = searchParams.get('inviteCode');
  const prevAddressRef = useRef<`0x${string}` | undefined>(undefined);
  const { metaMask, coinBase, walletConnect } = useWalletConnect();
  const { isSuccess: isSwitchSuccess, switchChainAsync } = useSwitchChain();
  const { address, isConnected } = useAccount();
  const isOpenWallet = useAppSelector(getOpenWallet);
  const token = useAppSelector(getToken);
  const userInfo = useAppSelector(getUserInfo);
  const dispatch = useAppDispatch();
  const chainId = useChainId();
  const { disconnect } = useDisconnect();
  const { message } = App.useApp();
  const {
    data: dataSignature,
    isSuccess: isSignSuccess,
    isError: isSignError,
    signMessage,
    error: signError,
    reset: resetSignMessage
  } = useSignMessage();
  useAccountEffect({
    async onConnect(data) {
      if (data.address && !token) {
        prevAddressRef.current = data.address;
        localStorage.setItem('address', data.address);
        console.log('🚀 ~ onConnect ~ chainId:', chainId);
        console.log('🚀 ~ onConnect ~ TARGET_CHAIN_ID:', TARGET_CHAIN_ID, '这是链的ID');
        console.log('🚀 ~ onConnect ~ baseChainId():', baseChainId());
        setDisconnectWallet(disconnect);
        //  signMessage({ message: LOGIN_MESSAGE });
        if (chainId !== TARGET_CHAIN_ID) {
          try {
            await switchChainAsync({ chainId: baseChainId() });
            //  switchChain({ chainId: baseChainId() });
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
      console.log('onDisconnect');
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
        message.warning(t('wallet.break'));
      } else {
        console.error(error);
        message.warning(t('wallet.error'));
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
        message.warning(t('wallet.break'));
      } else {
        console.error(error);
        message.warning(t('wallet.error'));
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
      console.error(`${t('wallet.error')}:`, error);
      if (error.code === 4001 || error.message.includes('user rejected')) {
        message.warning(t('wallet.break'));
      } else {
        console.error(error);
        message.warning(t('wallet.error'));
      }
    }
  }, [address, dataSignature, dispatch, inviteCode, isConnected, message, t]);
  const handleMetaMaskBreak = useCallback(async () => {
    disconnect();
  }, [disconnect]);
  useEffect(() => {
    const prev = localStorage.getItem('address');
    console.log('🚀 ~ useEffect ~ prev:', prev);
    if (isConnected && address && address.toLowerCase() !== prev?.toLowerCase()) {
      localStorage.setItem('address', address!);
      const timeout = setTimeout(() => {
        signMessage({ message: LOGIN_MESSAGE });
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [isConnected, address, signMessage, dispatch]);
  useEffect(() => {
    console.log('🚀 ~ useEffect ~ isSignSuccess:', isSignSuccess, token);
    if (isSignSuccess) {
      console.log('🚀 ~ useEffect ~ isSignSuccess:', isSignSuccess);
      handleLoginUser();
      resetSignMessage();
    }
  }, [isSignSuccess, handleLoginUser, token, resetSignMessage]);
  useEffect(() => {
    if (isSignError && signError) {
      console.log('🚀 ~ useEffect ~ signError:', signError);
      message.error(t('wallet.signError'));
      resetSignMessage();
    }
  }, [isSignError, message, resetSignMessage, signError, t]);
  const items: MenuProps['items'] = useMemo(() => {
    if (!isConnected || !address) return [];
    const disWallet = {
      // label: (
      //   <Button
      //     onClick={handleMetaMaskBreak}
      //     type="text"
      //     icon={<IconFont type="icon-break" className="mr-2 text-[15px]" />}
      //     className="!text-[#FE3F3F]"
      //   >
      //     {t('nav.break')}
      //   </Button>
      // ),
      // key: '0'
      label: (
        <Flex
          align="center"
          style={{ width: '100%', padding: '8px 16px', cursor: 'pointer', color: '#FE3F3F' }}
          onClick={handleMetaMaskBreak}
        >
          <IconFont type="icon-break" className="mr-2 text-[15px]" />
          <span>{t('nav.break')}</span>
        </Flex>
      ),
      key: '0'
    };
    if (token) {
      return [
        // {
        //   label: (
        //     <Button type="text" icon={<UserOutlined size={15} className="mr-2" />} className="!w-full !justify-start">
        //       <Link href={`/personal/${userInfo?.sysUser.userId}`}> {t('nav.personal')}</Link>
        //     </Button>
        //   ),
        //   key: '1'
        // },
        {
          label: (
            <Link href={`/personal/${userInfo?.sysUser.userId}`} style={{ width: '100%', display: 'block' }}>
              <Flex align="center" style={{ width: '100%', padding: '8px 16px' }}>
                <UserOutlined size={15} className="mr-2" />
                <span>{t('nav.personal')}</span>
              </Flex>
            </Link>
          ),
          key: '1'
        },
        disWallet
      ];
    }
    return [disWallet];
  }, [address, handleMetaMaskBreak, isConnected, t, token, userInfo?.sysUser.userId]);

  useEffect(() => {
    if (!token) {
      disconnect();
    } else {
      dispatch(fetchGuideStatus());
    }
  }, [disconnect, dispatch, token]);
  return (
    <>
      {/*  <LoginPoint></LoginPoint> */}
      {address ? (
        <Dropdown menu={{ items }} trigger={['click']} placement="bottom" arrow={true}>
          <a onClick={(e) => e.preventDefault()}>
            <Space>
              <Button type="primary" iconPosition="end" icon={<DownOutlined />}>
                <Text className="!text-white">{utils.shortenText(address)}</Text>
              </Button>
            </Space>
          </a>
        </Dropdown>
      ) : (
        <Button onClick={handleShowModal} type="primary" style={{ fontSize: '14px' }}>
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
        width={450}
        style={{ height: '360px' }}
      >
        <div className="modal-wallet-des !mx-6">
          <Text className="!text-sm" type="secondary">
            {t('login.des')}
          </Text>
        </div>
        <Divider />
        <Flex className="!m-6" gap={40} wrap={true}>
          <Button type="default" style={btnWallet} onClick={handleConnectMetamask}>
            <Space direction="vertical" align="center">
              <Avatar
                src="/images/model/metamask.png"
                alt="metamask"
                size={40}
                style={{ marginBottom: 10 }}
                shape="square"
              />
              <Text>MetaMask</Text>
            </Space>
          </Button>
          <Button type="default" style={btnWallet} onClick={handleConnectCoinbase}>
            <Space direction="vertical" align="center">
              <Avatar src="/images/model/coinbase.png" alt="coinbase" size={40} style={{ marginBottom: 10 }} />
              <Text>Coinbase</Text>
            </Space>
          </Button>
          <Button type="default" style={btnWallet} onClick={handleWalletConnect}>
            <Space direction="vertical" align="center">
              <Avatar src="/images/model/wallet.png" alt="coinbase" size={40} style={{ marginBottom: 10 }} />
              <Text>WalletConnect</Text>
            </Space>
          </Button>
        </Flex>
      </Modal>
    </>
  );
}
