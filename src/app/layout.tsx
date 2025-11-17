import '../assets/css/globals.css';

import { Metadata } from 'next';
import { headers } from 'next/headers';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { Layout } from 'antd';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server';
import { cookieToInitialState } from 'wagmi';

import AntdProvider from '@/components/common/AntdProvider';
import PathFilterLayout from '@/components/common/PathFilterLayout';
import { mateSeo } from '@/plugins/seo';
import { ThemeProvider } from '@/theme/ThemeContext';
import { config } from '@/wallet/config';
import WagmiProvider from '@/wallet/WagmiProvider';

export const metadata: Metadata = {
  ...mateSeo
};
// console.log('🚀 ~ metadata:', metadata);

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  // console.log('🚀 ~ locale:', locale);
  const messages = await getMessages();
  console.log('🚀 ~ messages:', messages);
  const cookie = (await headers()).get('cookie') ?? '';
  const initialState = cookieToInitialState(config, cookie);
  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <AntdRegistry>
            <NextIntlClientProvider messages={JSON.parse(JSON.stringify(messages!))}>
              <AntdProvider>
                <WagmiProvider initialState={initialState}>
                  <Layout
                    style={{
                      minHeight: '100vh',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                  >
                    <PathFilterLayout>{children}</PathFilterLayout>
                  </Layout>
                </WagmiProvider>
              </AntdProvider>
            </NextIntlClientProvider>
          </AntdRegistry>
        </ThemeProvider>
      </body>
    </html>
  );
}
