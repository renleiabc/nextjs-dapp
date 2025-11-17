'use client';

import { Button } from 'antd';

import IconFont from '@/plugins/IconFont';
import { useTheme } from '@/theme/ThemeContext';

const ToggleTheme = () => {
  const { themeMode, toggleTheme } = useTheme();
  return (
    <Button onClick={toggleTheme} type="text" className="custom-hover-button">
      {themeMode === 'light' ? (
        <IconFont type="icon-light" style={{ fontSize: 20 }} className="mr-2" />
      ) : (
        <IconFont type="icon-dark" style={{ fontSize: 20 }} className="mr-2" />
      )}
    </Button>
  );
};

export default ToggleTheme;
