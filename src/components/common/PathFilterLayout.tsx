'use client';

import { usePathname } from 'next/navigation';
import { Content } from 'antd/es/layout/layout';

import MainFooter from '../footer/MainFooter';
import MainHeader from '../header/MainHeader';

export default function PathFilterLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const noLayout = ['/download'];

  const isSimple = noLayout.includes(pathname);

  return isSimple ? (
    <>{children}</>
  ) : (
    <>
      <MainHeader></MainHeader>
      <Content
        style={{
          flex: 1,
          padding: '30px 0',
          paddingBottom: '60PX',
          marginTop: '55px'
        }}
      >
        {children}
      </Content>
      <MainFooter></MainFooter>
    </>
  );
}
