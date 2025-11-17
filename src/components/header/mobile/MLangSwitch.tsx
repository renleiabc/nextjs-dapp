'use client';

import { useEffect, useMemo, useState } from 'react';
import { CloseOutlined, RightOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Button, Drawer, Flex, Menu } from 'antd';
import { useLocale } from 'next-intl';

import { setLocale } from '@/i18n';
import { getMultingual } from '@/store/common';
import { useAppSelector } from '@/store/hooks';
import { LangItem, LangType } from '@/types';

export default function MLangSwitch() {
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const multingual = useAppSelector(getMultingual);
  const [localeData, setLocaleData] = useState('en-US');
  useEffect(() => {
    setLocaleData(locale);
  }, [locale]);
  const onClick: MenuProps['onClick'] = ({ key }) => {
    setLocale(key as LangType).then(() => window.location.reload()); // router.refresh());
  };
  const items = useMemo(() => {
    const arr: MenuProps['items'] = multingual.map((item: LangItem) => {
      return {
        key: item.code,
        label: item.name,
        className:
          item.code === localeData
            ? 'border-l-[3px] border-[#3f7ffe] !text-[14px] !text-[#3f7ffe] bg-white/10 rounded-md '
            : '!text-[14px] h-[30px]'
      };
    });
    return arr;
  }, [localeData, multingual]);
  const handleShowDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    console.log('Close');
    setOpen(false);
  };
  return (
    <div>
      <RightOutlined style={{ fontSize: 15 }} onClick={handleShowDrawer} />
      <Drawer
        width={'50%'}
        classNames={{ body: '!p-0' }}
        title={
          <Flex justify="end" style={{ width: '100%' }}>
            <Button onClick={onClose} type="text" className="!p-0">
              <CloseOutlined style={{ fontSize: 15 }} />
            </Button>
          </Flex>
        }
        placement="right"
        closable={false}
        onClose={onClose}
        open={open}
        key="right"
      >
        <Menu onClick={onClick} items={items} />
      </Drawer>
    </div>
  );
}
