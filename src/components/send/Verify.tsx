'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Avatar, Button, Flex, Space, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import {
  getAppConfInfo,
  handleAuthCallback,
  handleAuthorize,
  handleUserOauthStatus
} from '@/plugins/request/client/api';
import { fetchAuthUser, fetchTokenStatus } from '@/store/common';
import { useAppDispatch } from '@/store/hooks';
import { useTheme } from '@/theme/ThemeContext';
import { OauthStatus, VerifyItem, VerifyType } from '@/types';

const { Text } = Typography;
const verify: VerifyItem[] = [
  {
    id: 1,
    name: 'X',
    label: 'twitter',
    logo: '/images/verify/x.png',
    isShow: 0,
    isSelected: true
  },
  {
    id: 2,
    name: 'TikTok',
    label: 'tiktok',
    logo: '/images/verify/tiktok.png',
    isShow: 0,
    isSelected: false
  },
  {
    id: 3,
    name: 'Google',
    label: 'google',
    logo: '/images/verify/google.png',
    isShow: 0,
    isSelected: false
  },
  {
    id: 4,
    name: 'Instagram',
    label: 'instagram',
    logo: '/images/verify/instagram.png',
    isShow: 0,
    isSelected: false
  },
  {
    id: 5,
    name: 'Facebook',
    label: 'facebook',
    logo: '/images/verify/facebook.png',
    isShow: 0,
    isSelected: false
  },
  {
    id: 6,
    name: 'YouTube',
    label: 'youtube',
    logo: '/images/verify/youtube.png',
    isShow: 0,
    isSelected: false
  }
];
const Verify = () => {
  const { themeMode } = useTheme();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const t = useTranslations('market');
  const [isVerified, setIsVerified] = useState(false);
  // const userInfo = useAppSelector(getUserInfo);
  const searchParams = useSearchParams();
  // const code = searchParams.get('code');
  const state = searchParams.get('state');
  const [loading, setLoading] = useState(false);
  const providerType = (searchParams.get('provider') || 'twitter') as VerifyType | null;
  const [authorizationURL, setAuthorizationURL] = useState<string | null>(null);
  const [verifyData, setVerifyData] = useState<VerifyItem[]>(verify);
  const [provider, setProvider] = useState<VerifyType | null>(providerType || 'twitter');
  const [oauthStatus, setOauthStatus] = useState<OauthStatus | null>(null);
  const code = useMemo(() => searchParams.get('code'), [searchParams]);
  useEffect(() => {
    const fetchGetAppConfInfo = async () => {
      const res = await getAppConfInfo('oauth_status');
      console.log('🚀 ~ handleAppConfInfo ~ res:', res);
      if (res.code === 200) {
        setVerifyData((per) => per.map((item) => ({ ...item, isShow: Number(res.data[item.label]) as 0 | 1 })));
      }
    };
    fetchGetAppConfInfo();
  }, []);
  const status = useMemo(() => {
    if (oauthStatus && provider) {
      console.log('这是什么', oauthStatus, oauthStatus[provider]);
      return oauthStatus[provider as VerifyType];
    }
    return 0;
  }, [oauthStatus, provider]);
  console.log('🚀 ~ Verify ~ status:', status);
  const handleGetUserOauthStatus = useCallback(async () => {
    const res = await handleUserOauthStatus();
    console.log('🚀 ~ handleGetUserOauthStatus ~ res:', res);
    if (res.code === 200) {
      setOauthStatus(res.data);
    }
  }, []);
  const handleAuthLogin = useCallback(async () => {
    setLoading(true);
    console.log('🚀 ~ handleAuthTwitterLogin ~ provider:', provider);
    const res = await handleAuthorize({
      provider: provider!,
      callback:
        provider === 'tiktok' ? `${window.location.origin}/send` : `${window.location.origin}/send?provider=${provider}`
    });
    //  console.log('🚀 ~ handleAuthTwitterLogin ~ res:', res);
    if (res.code === 200) {
      setAuthorizationURL(res.data);
    }
    setLoading(false);
  }, [provider]);
  const handleOauthAccessToken = useCallback(async () => {
    try {
      if (code) {
        setLoading(true);
        const res = await handleAuthCallback({
          code: code,
          state: state!,
          provider: provider!,
          callback:
            provider === 'tiktok'
              ? `${window.location.origin}/send`
              : `${window.location.origin}/send?provider=${provider}`
        });
        console.log('🚀 ~ handleOauthAccessToken ~ res:', res);
        setLoading(false);
        if (res.code === 200) {
          setIsVerified(true);
          handleGetUserOauthStatus();
        } else {
          router.replace('/send');
        }
      }
    } catch (error) {
      console.log('🚀 ~ handleOauthAccessToken ~ error:', error);
      setLoading(false);
      router.replace('/send');
    }
  }, [code, state, provider, handleGetUserOauthStatus, router]);
  useEffect(() => {
    handleGetUserOauthStatus();
  }, [handleGetUserOauthStatus]);
  useEffect(() => {
    handleAuthLogin();
  }, [handleAuthLogin]);
  useEffect(() => {
    handleOauthAccessToken();
  }, [handleOauthAccessToken]);
  const handleTokenDeloy = () => {
    dispatch(fetchAuthUser());
    dispatch(fetchTokenStatus());
  };
  useEffect(() => {
    setVerifyData(
      verify.map((item) => ({
        ...item,
        isSelected: item.label === provider
      }))
    );
  }, [provider]);
  const handleVerifySelect = (item: VerifyItem) => {
    setProvider(item.label);
  };
  const handleNext = () => {
    setIsVerified(false);
    router.replace('/send');
  };
  return (
    <div>
      {isVerified ? (
        <Flex justify="center" vertical className="text-center">
          <Space direction="vertical" align="center" className="!p-5">
            <Avatar src="/images/vector.png" alt="metamask" size={40} />
            <Text>{t('success')}</Text>
          </Space>
          <Button type="primary" onClick={handleNext}>
            {t('back')}
          </Button>
        </Flex>
      ) : (
        <div>
          <Flex justify="center" vertical className="text-center">
            <Space direction="vertical" align="center" className="!p-5">
              <Text className="mb-5"> {t('authDes')}</Text>
              <Text className="mb-5 !text-xs" type="secondary">
                {t('authDes2')}
              </Text>
            </Space>
          </Flex>
          <Flex wrap={true} className="!mb-2" gap={20}>
            {verifyData.map((item: VerifyItem) => {
              return (
                item.isShow === 1 && (
                  <Button
                    onClick={() => {
                      handleVerifySelect(item);
                    }}
                    key={item.id}
                    type="default"
                    style={{ height: '100px', boxShadow: 'none', width: '150px', marginBottom: '20px' }}
                    className={`verify-btn ${item.isSelected && (themeMode === 'dark' ? 'selected dark' : 'selected light')}`}
                  >
                    <Space direction="vertical" align="center">
                      <Avatar src={item.logo} alt="metamask" size={30} shape="square" />
                      <Text> {item.name}</Text>
                    </Space>
                  </Button>
                )
              );
            })}
          </Flex>
          {status === 0 ? (
            <Button
              type="primary"
              href={authorizationURL!}
              style={{ width: '100%' }}
              loading={loading}
              disabled={loading}
            >
              {t('immediately')}
            </Button>
          ) : (
            /*    <>
              {authorizationURL ? (
                <Button type="primary" href={authorizationURL} style={{ width: '100%' }}>
                  {t('immediately')}
                </Button>
              ) : (
                <Button type="primary" disabled style={{ width: '100%' }}>
                  {t('immediately')}
                </Button>
              )}
            </> */
            <Button type="primary" style={{ width: '100%' }} onClick={handleTokenDeloy}>
              {t('next')}
            </Button>
          )}
        </div>
      )}
      {/* {userInfo && userInfo.sysUser.isVerified ? (
        <Flex justify="center" vertical className="text-center">
          <Space direction="vertical" align="center" className="!p-5">
            <Avatar src="/images/vector.png" alt="metamask" size={40} />
            <Text> {t('success')}</Text>
          </Space>
          <Button type="primary"> {t('next')}</Button>
        </Flex>
      ) : (
        ''
      )} */}
    </div>
  );
};

export default Verify;
