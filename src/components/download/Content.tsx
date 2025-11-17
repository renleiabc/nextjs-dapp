import { useEffect, useState } from 'react';
import { Button, Col, Flex, Image, Popconfirm, QRCode, Row, Space, Typography } from 'antd';
import branch from 'branch-sdk';

const { Title, Text } = Typography;
const btnBg = {
  width: '160px',
  height: '48px',
  border: 0,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundSize: '100% 100%',
  padding: 0
};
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
const Content = ({ theme }: { theme: string }) => {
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
    <Row justify={'center'}>
      <Col xs={22} sm={22} md={22} lg={20} xl={20} xxl={16}>
        <Row wrap={false} justify="space-between">
          <Col span={12}>
            <Space direction="vertical" size={20} className="!mb-8">
              <Title level={1}>WEB3 CREATOR ASSET TOOL</Title>
              <Text type="secondary">Download methods we support</Text>
            </Space>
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
                        <QRCode
                          errorLevel="H"
                          iconSize={30}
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
                <Button
                  style={{
                    ...btnBg,
                    backgroundImage: `url(${
                      theme === 'dark' ? '/images/download/ios-dark.png' : '/images/download/ios-light.png'
                    })`
                  }}
                  type="text"
                ></Button>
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
                <Button
                  style={{
                    ...btnBg,
                    backgroundImage: `url(${
                      theme === 'dark' ? '/images/download/googlepay-dark.png' : '/images/download/googlepay-light.png'
                    })`
                  }}
                  type="text"
                ></Button>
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
                <Button
                  style={{
                    ...btnBg,
                    backgroundImage: `url(${
                      theme === 'dark' ? '/images/download/android-dark.png' : '/images/download/android-light.png'
                    })`
                  }}
                  type="text"
                ></Button>
              </Popconfirm>
            </Space>
            <Flex>
              <Image
                preview={false}
                src={theme === 'dark' ? '/images/download/trade-dark.png' : '/images/download/trade-light.png'}
                alt="trade"
                width={'100%'}
              ></Image>
            </Flex>
          </Col>
          <Col span={10}>
            <Flex justify="end" className="!mb-20">
              <Image preview={false} src="/images/download/phone.png" alt="phone" width={'80%'}></Image>
            </Flex>
            <Flex justify="space-between" vertical>
              <Title level={2} className="!mb-5">
                View CreatorX on PC
              </Title>
              <Button
                style={{
                  width: '160px',
                  height: '48px',
                  border: 0,
                  fontWeight: 600,
                  color: theme === 'dark' ? '#333' : '#fff',
                  background: theme === 'dark' ? '#fff' : '#333'
                }}
                type="text"
                href="/"
              >
                Open on PC
              </Button>
            </Flex>
          </Col>
        </Row>
      </Col>
    </Row>
  );
};
export default Content;
