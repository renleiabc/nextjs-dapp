'use client';

import { Grid } from 'antd';

import { useTheme } from '@/theme/ThemeContext';
import Content from './Content';
import MContent from './mobile/MContent';

const { useBreakpoint } = Grid;
const DownloadPage = () => {
  const screens = useBreakpoint();
  const { themeMode } = useTheme();
  console.log('🚀 ~ DownloadPage ~ themeMode:', themeMode);
  return <>{screens.md ? <Content theme={themeMode}></Content> : <MContent></MContent>}</>;
};

export default DownloadPage;
