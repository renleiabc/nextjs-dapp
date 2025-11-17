'use client';

import { theme } from 'antd';

export default function Container({
  children,
  className = '',
  padding = '20px'
}: {
  children: React.ReactNode;
  className?: string;
  padding?: string;
}) {
  const { token } = theme.useToken();
  return (
    <div style={{ backgroundColor: token.colorBgContainer, padding }} className={`rounded-xl ${className}`}>
      {children}
    </div>
  );
}
