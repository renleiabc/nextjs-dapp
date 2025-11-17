'use client';

import { StyleProvider } from '@ant-design/cssinjs';

import '@ant-design/v5-patch-for-react-19';

import { useEffect, useMemo, type FC, type PropsWithChildren } from 'react';
import { App, ConfigProvider, Grid } from 'antd';
import deDE from 'antd/locale/de_DE';
import enUS from 'antd/locale/en_US';
import esES from 'antd/locale/es_ES';
import frFR from 'antd/locale/fr_FR';
import jaJP from 'antd/locale/ja_JP';
import koKR from 'antd/locale/ko_KR';
import ptPT from 'antd/locale/pt_PT';
import viVN from 'antd/locale/vi_VN';
import zhCN from 'antd/locale/zh_CN';
import zhHK from 'antd/locale/zh_HK';
import dayjs from 'dayjs';
import { useLocale } from 'next-intl';

import 'dayjs/locale/de';
import 'dayjs/locale/en';
import 'dayjs/locale/es';
import 'dayjs/locale/fr';
import 'dayjs/locale/ja';
import 'dayjs/locale/ko';
import 'dayjs/locale/pt';
import 'dayjs/locale/vi';
import 'dayjs/locale/zh-cn';
import 'dayjs/locale/zh-hk';

import utils from '@/plugins/utils';
import { ProvidersRedux } from '@/store/providers';
import { getThemeConfig } from '@/theme/themeConfig';
import { useTheme } from '@/theme/ThemeContext';

const locales = {
  enUS,
  zhCN,
  zhHK,
  jaJP,
  koKR,
  viVN,
  deDE,
  esES,
  frFR,
  ptPT
};
const { useBreakpoint } = Grid;
const AntdProvider: FC<PropsWithChildren> = ({ children }) => {
  const screens = useBreakpoint();
  const { themeMode } = useTheme();
  const locale = useLocale();
  console.log('🚀 ~ themeMode:', themeMode);
  const themeConfig = useMemo(() => {
    console.log('🚀 ~ themeMode:', themeMode);
    return {
      ...getThemeConfig(themeMode),
      token: {
        ...getThemeConfig(themeMode).token,
        fontSize: screens.md ? 14 : 10
      }
    };
  }, [screens.md, themeMode]);
  useEffect(() => {
    dayjs.locale(utils.mapToDayjsLocale(locale));
  }, [locale]);
  const antLang = useMemo(() => {
    const key = utils.formatLocaleKey(locale);
    console.log('🚀 ~ antLang ~ key:', key);
    return locales[key as keyof typeof locales] || enUS;
  }, [locale]);
  return (
    <ProvidersRedux>
      <StyleProvider layer hashPriority="high">
        <ConfigProvider theme={themeConfig} locale={antLang}>
          <App>{children}</App>
        </ConfigProvider>
      </StyleProvider>
    </ProvidersRedux>
  );
};

export default AntdProvider;
