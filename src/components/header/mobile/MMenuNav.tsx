import { useMemo } from 'react';
import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';
import { RightOutlined } from '@ant-design/icons';
import { Button, Flex, Menu, MenuProps, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import IconFont from '@/plugins/IconFont';
import { useTheme } from '@/theme/ThemeContext';
import { MenuItem } from '@/types';
import MLangSwitch from './MLangSwitch';

const { Text } = Typography;
const MenuNav = ({ openMenu }: { openMenu: () => void }) => {
  const t = useTranslations('common');
  const { themeMode, toggleTheme } = useTheme();
  const segment = useSelectedLayoutSegment() || 'home';
  console.log('🚀 ~ MenuNav ~ segment:', segment);
  const selectKeys = useMemo(() => {
    let selectKeys: string[] = ['1'];
    switch (segment) {
      case 'home':
        selectKeys = ['1'];
        break;
      case 'token':
        selectKeys = ['2'];
        break;
      case 'live':
        selectKeys = ['3'];
        break;
      case 'integral':
        selectKeys = ['4'];
        break;
      case 'community':
        selectKeys = ['5'];
        break;
      default:
        selectKeys = ['1'];
        break;
    }
    return selectKeys;
  }, [segment]);
  const handleMenuClick: MenuProps['onClick'] = () => {
    openMenu();
  };
  const items: MenuItem[] = [
    {
      key: '1',
      label: (
        <Link href="/" prefetch={false} className="flex justify-between" style={{ fontSize: 16 }}>
          {t('nav.home')}
          <RightOutlined style={{ fontSize: 15 }} />
        </Link>
      )
    },
    {
      key: '2',
      label: (
        <Link href="/token" prefetch={false} className="flex justify-between" style={{ fontSize: 16 }}>
          {t('nav.market')}
          <RightOutlined style={{ fontSize: 15 }} />
        </Link>
      )
    },
    /*  {
      key: '3',
      label: (
        <Link href="/live" prefetch={false} className="flex justify-between" style={{ fontSize: 16 }}>
          {t('nav.live')}
          <RightOutlined style={{ fontSize: 15 }} />
        </Link>
      )
    }, */
    {
      key: '4',
      label: (
        <Link href="/integral" prefetch={false} className="flex justify-between" style={{ fontSize: 16 }}>
          {t('nav.integral')}
          <RightOutlined style={{ fontSize: 15 }} />
        </Link>
      )
    },
    {
      key: '5',
      label: (
        <Link href="/community" prefetch={false} className="flex justify-between" style={{ fontSize: 16 }}>
          {t('nav.community')}
          <RightOutlined style={{ fontSize: 15 }} />
        </Link>
      )
    },
    {
      key: '6',
      label: (
        <Link href="/download" prefetch={false} className="flex justify-between" style={{ fontSize: 16 }}>
          {t('nav.download')}
          <RightOutlined style={{ fontSize: 15 }} />
        </Link>
      )
    }
  ];
  return (
    <>
      <Menu
        onClick={handleMenuClick}
        className="m-custom-menu"
        mode="vertical"
        selectedKeys={selectKeys}
        items={items}
        style={{ flex: 1, minWidth: 0, borderBottomColor: 'transparent' }}
      />
      <Flex align="center" justify="space-between" className="!px-1" style={{ height: 40 }}>
        <Text style={{ fontSize: 16 }}>{t('nav.language')}</Text>
        <MLangSwitch></MLangSwitch>
      </Flex>
      <Flex align="center" justify="space-between" className="!px-1" style={{ height: 40 }}>
        <Text style={{ fontSize: 16 }}>{t('nav.theme')}</Text>
        <div className="flex items-center justify-between rounded-lg border-1 px-1" style={{ height: 40 }}>
          <Button
            type={themeMode === 'light' ? 'primary' : 'text'}
            onClick={themeMode === 'dark' ? toggleTheme : () => false}
          >
            <IconFont type="icon-light" style={{ fontSize: 20 }} />
          </Button>
          <Button
            type={themeMode === 'dark' ? 'primary' : 'text'}
            onClick={themeMode === 'light' ? toggleTheme : () => false}
          >
            <IconFont type="icon-dark" style={{ fontSize: 20 }} />
          </Button>
        </div>
      </Flex>
    </>
  );
};

export default MenuNav;
