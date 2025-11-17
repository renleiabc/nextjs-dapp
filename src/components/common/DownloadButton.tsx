'use client';

import { useEffect, useState } from 'react';
import { Flex, Image, Popconfirm, QRCode, Space, Typography } from 'antd';
import branch from 'branch-sdk';

const { Text } = Typography;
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
const DownloadButton = ({ theme }: { theme: string }) => {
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
    <Space direction="horizontal" size={20} className="!mb-20">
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
        <Flex
          style={{
            width: '120px',
            border: 0,
            padding: 0,
            cursor: 'pointer'
          }}
        >
          <Image
            src={theme === 'dark' ? '/images/download/ios-dark.png' : '/images/home/download/light/ios-light.png'}
            alt="ios"
            preview={false}
          ></Image>
        </Flex>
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
        <Flex
          style={{
            width: '120px',
            border: 0,
            padding: 0,
            cursor: 'pointer'
          }}
        >
          <Image
            src={
              theme === 'dark'
                ? '/images/download/googlepay-dark.png'
                : '/images/home/download/light/googlepay-light.png'
            }
            alt="googlepay"
            preview={false}
          ></Image>
        </Flex>
        {/*    <Button
          style={{
            ...btnBg,
            backgroundImage: `url(${
              theme === 'dark' ? '/images/download/googlepay-dark.png' : '/images/download/googlepay-light.png'
            })`
          }}
          type="text"
        ></Button> */}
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
        <Flex
          style={{
            width: '120px',
            border: 0,
            padding: 0,
            cursor: 'pointer'
          }}
        >
          <Image
            src={
              theme === 'dark' ? '/images/download/android-dark.png' : '/images/home/download/light/android-light.png'
            }
            alt="android"
            preview={false}
          ></Image>
        </Flex>
        {/*  <Button
          style={{
            ...btnBg,
            backgroundImage: `url(${
              theme === 'dark' ? '/images/download/android-dark.png' : '/images/download/android-light.png'
            })`
          }}
          type="text"
        ></Button> */}
      </Popconfirm>
    </Space>
  );
};
export default DownloadButton;
