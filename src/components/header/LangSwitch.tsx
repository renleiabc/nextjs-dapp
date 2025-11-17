'use client';

import { useEffect, useMemo, useState } from 'react';
import type { MenuProps } from 'antd';
import { Dropdown, theme } from 'antd';
import { useLocale } from 'next-intl';

import { setLocale } from '@/i18n';
import IconFont from '@/plugins/IconFont';
import { getMultingual } from '@/store/common';
import { useAppSelector } from '@/store/hooks';
import { LangItem, LangType } from '@/types';

export default function LangSwitch() {
  const locale = useLocale();
  const multingual = useAppSelector(getMultingual);
  const { token } = theme.useToken();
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
            ? 'border-l-[3px] border-[#3f7ffe] !text-[#3f7ffe] bg-white/10 rounded-md pl-3 mx-1 my-1'
            : 'pl-4 mx-1 my-1'
      };
    });
    return arr;
  }, [localeData, multingual]);

  return (
    <Dropdown menu={{ items, onClick }} placement={'bottomRight'} arrow={true}>
      <IconFont
        type="icon-lang"
        style={{ fontSize: 20, color: token.colorText, cursor: 'pointer' }}
        className="custom-hover-button mr-2"
      />
    </Dropdown>
  );
}
