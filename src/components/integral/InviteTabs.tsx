'use client';

import { useEffect, useState } from 'react';
import { ExclamationCircleOutlined } from '@ant-design/icons';
import { Avatar, Flex, Grid, Image, Space, Tabs, Tooltip, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import { getInvitationStatistics } from '@/plugins/request/client/api';
import { useTheme } from '@/theme/ThemeContext';
import { InviteData } from '@/types';
import IconSmall from '../common/IconSmall';
import InviteTable from './InviteTable';

const handleMtachLang = (key: string) => {
  switch (key) {
    case '1':
      return 'all';
    case '2':
      return 'inviteDes13';
    case '3':
      return 'unauth';
    default:
      return 'unauth';
  }
};
const { Text, Paragraph } = Typography;
const { useBreakpoint } = Grid;
const InviteTabs = ({ change }: { change: (data: InviteData) => void }) => {
  const screens = useBreakpoint();
  const { themeMode } = useTheme();
  const t = useTranslations('integral');
  const [activeKey, setActiveKey] = useState('1');
  const [inviteData, setInviteData] = useState<InviteData | null>(null);
  const handleTabsChange = (key: string) => {
    setActiveKey(key);
  };
  useEffect(() => {
    const fetchInvitationStatistics = async () => {
      const res = await getInvitationStatistics({ tabId: Number(activeKey) });
      console.log('🚀 ~ fetchInvitationStatistics ~ res:', res);
      if (res.code === 200) {
        setInviteData(res.data);
        change(res.data);
      }
    };
    fetchInvitationStatistics();
  }, [activeKey, change]);
  return (
    <>
      <Flex align="center" justify="center">
        <IconSmall type="icon-details2" size={60} />
        <div className="arrow-button">
          <IconSmall type="icon-invite" size={18} />
          <span className="ml-2">{t('inviteDes5')}</span>
        </div>
        <IconSmall type="icon-details1" size={60} />
      </Flex>
      <Tabs
        destroyInactiveTabPane
        onChange={handleTabsChange}
        activeKey={activeKey}
        tabBarStyle={{
          borderBottom: `2px solid ${themeMode === 'dark' ? '#252525' : '#F9F9F9'}`,
          marginBottom: '10px'
        }}
        className="tabs-integral"
        items={Array.from({ length: 3 }, (_, i) => {
          const id = String(i + 1);
          const label =
            id === '2' ? (
              <Flex align="center" gap={5}>
                <span style={{ fontSize: screens.md ? '16px' : '14px' }}>{t('inviteDes13')}</span>
                <Tooltip placement="bottom" title={<Text className="!text-xs !text-white">{t('inviteDes14')}</Text>}>
                  <ExclamationCircleOutlined style={{ fontSize: screens.md ? '16px' : '14px' }} />
                </Tooltip>
              </Flex>
            ) : (
              <span style={{ fontSize: screens.md ? '16px' : '14px' }}>{t(handleMtachLang(id))}</span>
            );
          return {
            label,
            key: id,
            children: (
              <div>
                {inviteData && inviteData.avatarUrl ? (
                  <Flex align="center" justify="center" className="mb-10!">
                    <Avatar src={inviteData.avatarUrl} alt="avatarUrl" size={40} />
                    <Flex align="center">
                      <Paragraph
                        style={{ maxWidth: '80px', marginBottom: 5, fontSize: 18 }}
                        ellipsis={{ tooltip: true }}
                        className="mr-2 ml-4"
                      >
                        {inviteData.nickname}
                      </Paragraph>
                      <Text>{t('inviteDes11')}</Text>
                    </Flex>
                  </Flex>
                ) : (
                  ''
                )}
                <div className="m-auto mb-3! flex w-1/2 justify-around">
                  <Space direction="vertical" size={16}>
                    <Text type="secondary"> {t('inviteDes6')}</Text>
                    <Space direction="horizontal" size={5}>
                      <Text>{!inviteData ? '0' : inviteData.inviteNum ? inviteData.inviteNum : '0'}</Text>
                      <Text>{t('inviteDes10')}</Text>
                    </Space>
                  </Space>
                  <Space direction="vertical" size={16}>
                    <Text type="secondary"> {t('inviteDes7')}</Text>
                    <Flex align="center">
                      <Image src="/images/integral.png" alt="integral" preview={false} width={14} height={14} />
                      <Text className="ml-2">
                        {!inviteData ? '0' : inviteData.pointNum ? inviteData.pointNum : '0'}
                      </Text>
                    </Flex>
                  </Space>
                </div>
                <InviteTable id={id} />
              </div>
            )
          };
        })}
      />
    </>
  );
};

export default InviteTabs;
