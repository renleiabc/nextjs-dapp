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
  return (
    <>
      {screens.md ? (
        <div
          className={`h-screen w-full bg-[length:100%_100%] bg-no-repeat pt-20 ${
            themeMode === 'dark'
              ? 'bg-[url("/images/download/bg-dark.png")]'
              : 'bg-[url("/images/download/bg-light.png")]'
          } bg-center`}
        >
          <Content theme={themeMode}></Content>
        </div>
      ) : (
        <div
          className={`h-screen w-full bg-white bg-[url("/images/download/bg.png")] bg-cover bg-center bg-no-repeat pt-16`}
        >
          <MContent></MContent>
        </div>
      )}
    </>
  );
};

export default DownloadPage;
