import { useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';
import { Menu } from 'antd';
import { useTranslations } from 'next-intl';

import { useTheme } from '@/theme/ThemeContext';
import { MenuItem } from '@/types';

const MenuNav = () => {
  const t = useTranslations('common');
  const { themeMode } = useTheme();
  const segment = useSelectedLayoutSegment() || 'home';
  console.log('🚀 ~ MenuNav ~ segment:', useSelectedLayoutSegment(), segment);
  const selectKeys = useMemo(() => {
    let selectKeys: string[] = ['0'];
    switch (segment) {
      case 'home':
        selectKeys = ['0'];
        break;
      case 'token':
        selectKeys = ['1'];
        break;
      case 'live':
        selectKeys = ['2'];
        break;
      case 'integral':
        selectKeys = ['3'];
        break;
      case 'community':
        selectKeys = ['4'];
        break;
      default:
        selectKeys = ['0'];
        break;
    }
    return selectKeys;
  }, [segment]);
  const items: MenuItem[] = [
    {
      key: '0',
      label: (
        <Link href="/" prefetch={false}>
          <Image
            priority={true}
            alt="MK3eW3As"
            src={themeMode === 'dark' ? '/images/logo-dark.png' : '/images/home/logo-light.png'}
            width="0"
            height="0"
            sizes="100vw"
            style={{ width: '35px', display: 'block', padding: 0, height: 'auto', marginTop: '11px' }}
          />
        </Link>
      )
    },
    {
      key: '1',
      label: (
        <Link href="/token" prefetch={false}>
          {t('nav.market')}
        </Link>
      )
    },
    {
      key: '2',
      label: (
        <Link href="/live" prefetch={false}>
          {t('nav.live')}
        </Link>
      )
    },
    {
      key: '3',
      label: (
        <Link href="/integral" prefetch={false}>
          {t('nav.integral')}
        </Link>
      )
    },
    {
      key: '4',
      label: (
        <Link href="/community" prefetch={false}>
          {t('nav.community')}
        </Link>
      )
    }
  ];
  return (
    <Menu
      className="custom-menu ml-5"
      mode="horizontal"
      selectedKeys={selectKeys}
      items={items}
      style={{ flex: 1, minWidth: 0, borderBottomColor: 'transparent' }}
    />
  );
};

export default MenuNav;
