'use client';

import { CheckOutlined, CopyOutlined } from '@ant-design/icons';
import { Flex, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import { useTheme } from '@/theme/ThemeContext';

const { Text, Link } = Typography;

const InviteLink = ({ inviteCode }: { inviteCode: string }) => {
  const t = useTranslations('integral');
  const { themeMode } = useTheme();
  return (
    <Flex justify="center">
      <Text className="mr-5">{t('inviteDes4')}</Text>
      <Link
        copyable={{
          text: inviteCode ? `${window.location.origin}/integral/invite?inviteCode=${inviteCode}` : '',
          icon: [
            <CopyOutlined key="copy-icon" style={{ color: themeMode === 'dark' ? '#fff' : '' }} />,
            <CheckOutlined key="copied-icon" />
          ]
        }}
      >
        {inviteCode ? inviteCode : ''}
      </Link>
    </Flex>
  );
};

export default InviteLink;
