'use client';

import { useEffect, useState } from 'react';
import { Flex, Image, Popconfirm, QRCode, Space, Typography } from 'antd';
import branch from 'branch-sdk';
import { useTranslations } from 'next-intl';

import { useTheme } from '@/theme/ThemeContext';
import IconSmall from '../common/IconSmall';

const { Text, Title } = Typography;
type BranchParams = {
  desktop_url?: string;
  [key: string]: any;
};
async function initBranch(): Promise<BranchParams | null> {
  return new Promise((resolve, reject) => {
    (branch.init as any)('key_live_fAa42eecigm3MdqMQO8RQefdzziNc7Jh', (err: any, data: any) => {
      if (err) {
        console.error('Branch init error:', err);
        return reject(err);
      }
      resolve(data?.data_parsed ?? null);
    });
  });
}
const TaskCenter = () => {
  const t = useTranslations('integral');
  const { themeMode } = useTheme();
  const [branchUrl, setBranchUrl] = useState('');
  useEffect(() => {
    const fetchBranchData = async () => {
      try {
        const data = await initBranch();
        console.log('🚀 ~ fetchBranchData ~ data:', data);
        if (data) {
          console.log(data['~referring_link']);
          if (data['~referring_link']) {
            const baseUrl = data['~referring_link'].split('?')[0];
            console.log('🚀 ~ fetchBranchData ~ baseUrl:0000', baseUrl);
            setBranchUrl(baseUrl);
          } else {
            setBranchUrl('https://branch.creatorx.me');
          }
        }
        // setBranchUrl('https://branch.creatorx.me');
        // router.replace('/');
      } catch (err) {
        console.error(err);
        // router.replace('/');
      } finally {
        // setLoading(false);
      }
    };
    fetchBranchData();
  }, []);
  return (
    <div>
      <Flex align="center" className="mb-5">
        <Space className="rectangle-with-triangle bg-[#3f7ffe] px-2 py-0.5" align="center">
          <IconSmall type="icon-task" size={15} />
          <Text className="text-sm !text-white">{t('task')}</Text>
        </Space>
        <IconSmall type="icon-details1" size={60} className="ml-2" />
      </Flex>
      <Flex vertical align="center" gap={5} className="!my-8">
        <Title level={2}>{t('exchangeusdc')}</Title>
        <Text type="secondary">{t('downloadapp')}</Text>
      </Flex>
      <Flex className="!mb-10" justify="center" gap={30}>
        <Popconfirm
          placement="bottom"
          title={''}
          icon={<></>}
          description={
            <div>
              <div className="mb-1 flex justify-center p-1">
                <div className="relative p-1 text-center">
                  <div className="absolute top-0 left-0 h-5 w-5 translate-x-[-5px] translate-y-[-5px] rounded-tl-xl border-t-4 border-l-4 border-blue-500"></div>
                  <div className="absolute top-0 right-0 h-5 w-5 translate-x-[5px] translate-y-[-5px] rounded-tr-xl border-t-4 border-r-4 border-blue-500"></div>
                  <div className="absolute bottom-0 left-0 h-5 w-5 translate-x-[-5px] translate-y-[5px] rounded-bl-xl border-b-4 border-l-4 border-blue-500"></div>
                  <div className="absolute right-0 bottom-0 h-5 w-5 translate-x-[5px] translate-y-[5px] rounded-br-xl border-r-4 border-b-4 border-blue-500"></div>
                  <QRCode errorLevel="H" iconSize={30} value={branchUrl} icon="/images/logo.png" bordered={false} />
                </div>
              </div>

              <div className="text-center">
                <Text className="!text-xs">Scan to Download</Text>
              </div>
            </div>
          }
          trigger={'hover'}
          okButtonProps={{ style: { display: 'none' } }}
          showCancel={false}
        >
          <div className="cursor-pointer" style={{ width: '100px' }}>
            <Image
              src={themeMode === 'dark' ? '/images/download/ios-dark.png' : '/images/download/ios-light.png'}
              alt="android"
              width={'100%'}
              preview={false}
            />
          </div>
        </Popconfirm>
        <Popconfirm
          placement="bottom"
          title={''}
          icon={<></>}
          description={
            <div>
              <div className="mb-1 flex justify-center p-1">
                <div className="relative p-1 text-center">
                  <div className="absolute top-0 left-0 h-5 w-5 translate-x-[-5px] translate-y-[-5px] rounded-tl-xl border-t-4 border-l-4 border-blue-500"></div>
                  <div className="absolute top-0 right-0 h-5 w-5 translate-x-[5px] translate-y-[-5px] rounded-tr-xl border-t-4 border-r-4 border-blue-500"></div>
                  <div className="absolute bottom-0 left-0 h-5 w-5 translate-x-[-5px] translate-y-[5px] rounded-bl-xl border-b-4 border-l-4 border-blue-500"></div>
                  <div className="absolute right-0 bottom-0 h-5 w-5 translate-x-[5px] translate-y-[5px] rounded-br-xl border-r-4 border-b-4 border-blue-500"></div>
                  <QRCode
                    errorLevel="H"
                    iconSize={30}
                    value={'https://play.google.com/store/apps/details?id=com.creat.crevalue&pli=1'}
                    icon="/images/logo.png"
                    bordered={false}
                  />
                </div>
              </div>

              <div className="text-center">
                <Text className="!text-xs">Scan to Download</Text>
              </div>
            </div>
          }
          trigger={'hover'}
          okButtonProps={{ style: { display: 'none' } }}
          showCancel={false}
        >
          <div className="cursor-pointer" style={{ width: '100px' }}>
            <Image
              src={
                themeMode === 'dark' ? '/images/download/googlepay-dark.png' : '/images/download/googlepay-light.png'
              }
              alt="android"
              width={'100%'}
              preview={false}
            />
          </div>
        </Popconfirm>
        <Popconfirm
          placement="bottom"
          title={''}
          icon={<></>}
          description={
            <div>
              <div className="mb-1 flex justify-center p-1">
                <div className="relative p-1 text-center">
                  <div className="absolute top-0 left-0 h-5 w-5 translate-x-[-5px] translate-y-[-5px] rounded-tl-xl border-t-4 border-l-4 border-blue-500"></div>
                  <div className="absolute top-0 right-0 h-5 w-5 translate-x-[5px] translate-y-[-5px] rounded-tr-xl border-t-4 border-r-4 border-blue-500"></div>
                  <div className="absolute bottom-0 left-0 h-5 w-5 translate-x-[-5px] translate-y-[5px] rounded-bl-xl border-b-4 border-l-4 border-blue-500"></div>
                  <div className="absolute right-0 bottom-0 h-5 w-5 translate-x-[5px] translate-y-[5px] rounded-br-xl border-r-4 border-b-4 border-blue-500"></div>
                  <QRCode
                    errorLevel="H"
                    iconSize={30}
                    /*  value={'https://cos.creatorx.me/app/CreatorX_v1.4.0.1962_07031841.apk'} */
                    value={branchUrl}
                    icon="/images/logo.png"
                    bordered={false}
                  />
                </div>
              </div>

              <div className="text-center">
                <Text className="!text-xs">Scan to Download</Text>
              </div>
            </div>
          }
          trigger={'hover'}
          okButtonProps={{ style: { display: 'none' } }}
          showCancel={false}
        >
          <div className="cursor-pointer" style={{ width: '100px' }}>
            <Image
              src={themeMode === 'dark' ? '/images/download/android-dark.png' : '/images/download/android-light.png'}
              alt="android"
              width={'100%'}
              preview={false}
            />
          </div>
        </Popconfirm>
      </Flex>
      <Flex justify="center" className="!mb-20">
        <Image preview={false} src="/images/download/phone.png" alt="phone" width={'70%'}></Image>
      </Flex>
    </div>
  );
};

export default TaskCenter;
