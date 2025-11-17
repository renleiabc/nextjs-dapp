import { theme } from 'antd';
// theme/themeConfig.ts
import type { ThemeConfig } from 'antd';
import { createStyles } from 'antd-style';

import { ThemeMode } from '@/types';

export const headerHeight = '55px';
export function getThemeConfig(themeMode: ThemeMode): ThemeConfig {
  const boo = themeMode === 'dark';
  const bg = boo ? '#161616' : '#F9F9F9';
  const bgCon = boo ? '#1E1E1E' : '#fff';
  const themeConfig: ThemeConfig = {
    cssVar: true,
    hashed: true,
    algorithm: boo ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: {
      fontFamily: '"PingFang SC Medium", "PingFang SC", Arial, Helvetica, sans-serif',
      //  colorBgBase: bg,
      colorTextBase: boo ? '#fff' : '#333333',
      colorBgLayout: bg,
      colorBgContainer: bgCon,
      colorPrimary: '#3F7FFE', // 修改为主题色
      colorSuccess: '#26C796',
      colorError: '#FE3F3F',
      colorWarning: '#FF9500',
      borderRadius: 4,
      colorText: boo ? '#fff' : '#333333',
      colorTextDescription: '#999',
      colorSuccessText: '#26C796',
      colorTextSecondary: '#26C796',
      colorErrorText: '#FE3F3F',
      colorErrorBg: '#FE3F3F'
      // 其他主题变量...
    },
    components: {
      Layout: {
        headerBg: bg,
        // bodyBg: bg,
        footerBg: bg,
        headerPadding: 0,
        footerPadding: 0
        //    colorBgContainer: '#f0f0f0',
      },
      Menu: {
        // 控制水平菜单项的下边框颜色
        activeBarBorderWidth: 0, // 设置活动指示条边框宽度为0
        itemBorderRadius: 0, // 菜单项圆角
        // 水平菜单特定设置
        horizontalLineHeight: '64px',
        horizontalItemHoverBg: 'transparent',
        horizontalItemSelectedBg: 'transparent',
        horizontalItemSelectedColor: '#3F7FFE',
        // 正确的边框控制方式
        itemHoverBg: 'transparent',
        itemSelectedBg: 'transparent',
        itemActiveBg: 'transparent',
        activeBarWidth: 0,
        activeBarHeight: 0
      },
      Button: {
        boxShadow: 'transparent',
        colorPrimaryBg: '#3F7FFE',
        // colorBgContainer: 'red',
        colorTextLightSolid: '#fff',
        colorPrimary: '#3F7FFE',
        colorBgTextHover: '#fff',
        colorError: '#FE3F3F',
        colorErrorBg: '#FE3F3F',
        // dangerColor: '#FE3F3F',
        defaultBg: boo ? '#252525' : '#f2f2f2',
        defaultHoverBg: boo ? '#161616' : '#EDEDED',
        colorSuccess: '#26C796',
        colorSuccessBg: '#26C796',
        colorWarning: '#FFC107',
        defaultColor: '#999999',
        // defaultHoverColor: '#3F7FFE',
        algorithm: false // 启用算法
      },
      // 其他组件定制...
      Input: {
        colorBgBase: '#1E1E1E',
        colorBgContainer: boo ? '#252525' : '#F9F9F9'
      },
      InputNumber: {
        colorBgBase: '#1E1E1E',
        colorBgContainer: boo ? '#252525' : '#F9F9F9'
      },
      Tabs: {
        itemColor: '#999',
        itemSelectedColor: boo ? '#fff' : '#333333',
        lineWidth: 0,
        lineWidthBold: 0
      },
      Modal: {
        contentBg: bgCon,
        algorithm: false,
        headerBg: 'transparent'
      },
      Card: {
        colorBgContainer: boo ? '#252525' : '#F9F9F9'
      },
      Table: {
        headerColor: '#999',
        headerSplitColor: 'transparent'
      },
      Pagination: {
        itemActiveBg: '#252525'
      }
    }
  };
  return themeConfig;
}
export const useStyle = createStyles(({ css }) => {
  const antCls = 'ant';
  return {
    customTable: css`
      .${antCls}-table-body, .${antCls}-table-content {
        scrollbar-width: thin;
        scrollbar-color: rgba(0, 0, 0, 0.15);
        cursor: pointer;
      }

      .${antCls}-table-body::-webkit-scrollbar, .${antCls}-table-content::-webkit-scrollbar {
        width: 6px;
        height: 6px;
        cursor: pointer;
      }

      .${antCls}-table-body::-webkit-scrollbar-thumb, .${antCls}-table-content::-webkit-scrollbar-thumb {
        background-color: rgba(0, 0, 0, 0.15);
        border-radius: 4px;
        cursor: pointer;
      }
    `
  };
});
