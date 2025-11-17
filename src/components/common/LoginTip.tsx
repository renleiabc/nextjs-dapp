'use client';

import { useCallback, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { App, Button } from 'antd';
import { useTranslations } from 'next-intl';
import { useAccount, useDisconnect, useSignMessage } from 'wagmi';

import { handleAuthlogin } from '@/plugins/request/client/api';
import { getToken, openCloseWallet, removeToken, setToken } from '@/store/common';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { LOGIN_MESSAGE } from '@/wallet';

const LoginTip = ({ tipText }: { tipText?: string }) => {
  const router = useRouter();
  const token = useAppSelector(getToken);
  const searchParams = useSearchParams();
  const inviteCode = searchParams.get('inviteCode');
  const { address, isConnected } = useAccount();
  const { data: dataSignature, isSuccess: isSignSuccess, signMessage } = useSignMessage();
  const dispatch = useAppDispatch();
  const t = useTranslations('integral');
  const tCommon = useTranslations('common');

  const { message } = App.useApp();
  const { disconnect } = useDisconnect();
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
      // dispatch(openCloseWallet(false));
      router.refresh(); // window.location.reload();
    } catch (error: any) {
      console.error(`${tCommon('wallet.error')}:`, error);
      if (error.code === 4001 || error.message.includes('user rejected')) {
        message.warning(tCommon('wallet.break'));
      } else {
        console.error(error);
        message.warning(tCommon('wallet.error'));
      }
    }
  }, [address, dataSignature, dispatch, inviteCode, isConnected, message, router, tCommon]);
  const handleShowModal = () => {
    console.log(isConnected, address);
    if (isConnected && address) {
      signMessage({ message: LOGIN_MESSAGE });
    } else {
      dispatch(removeToken());
      disconnect();
      dispatch(openCloseWallet(true));
    }
  };
  useEffect(() => {
    if (isSignSuccess && !token) {
      handleLoginUser();
    }
  }, [isSignSuccess, handleLoginUser, token]);
  return (
    <div>
      {t.rich(tipText ? tipText : 'loginTip', {
        button: (chunks) => (
          <Button color="primary" variant="link" style={{ padding: 0 }} onClick={handleShowModal}>
            {chunks}
          </Button>
        )
      })}
    </div>
  );
};

export default LoginTip;
