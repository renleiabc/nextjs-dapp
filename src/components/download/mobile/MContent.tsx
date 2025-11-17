import { useEffect, useState } from 'react';
import { Button, Col, Flex, Image, Row, Typography } from 'antd';

import { getAppNewVersion } from '@/plugins/request/client/api';
import { VersionItem } from '@/types';

const { Title, Text } = Typography;
const btnBg = {
  width: '70%',
  height: '55px',
  border: 0,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  backgroundSize: 'cover',
  padding: 0
};
const MContent = () => {
  const [androidInfo, setAndroidInfo] = useState<VersionItem | null>(null);
  const [iosInfo, setIosInfo] = useState<VersionItem | null>(null);

  useEffect(() => {
    const fetchNewVersion = async () => {
      const res = await getAppNewVersion();
      console.log('🚀 ~ fetch ~ res:', res);
      if (res.code === 200) {
        const android = res.data.find((item) => item.appType === '0');
        const ios = res.data.find((item) => item.appType === '1');
        if (android) {
          setAndroidInfo(android);
        }
        if (ios) {
          setIosInfo(ios);
        }
      }
    };
    fetchNewVersion();
  }, []);
  return (
    <Row justify={'center'}>
      <Col span={22}>
        <Row gutter={20} wrap={true} justify={'center'}>
          <Col span={18}>
            <Flex vertical justify="center" align="center" gap={20} className="!mb-24">
              <Image preview={false} src="/images/download/logo.png" alt="qr" width={'45%'}></Image>
              <Title level={2} style={{ color: '#333', margin: 0 }}>
                CreatorX
              </Title>
              <Text type="secondary" style={{ color: '#666' }} className="text-center !text-lg">
                Web3 Creator Asset Issuance & Trading Tool
              </Text>
            </Flex>
            <Flex vertical justify="space-around" align="center" wrap={true} gap={24}>
              <Button
                style={{
                  ...btnBg,
                  backgroundImage: `url('/images/download/ios-light.png')`
                }}
                href={iosInfo ? iosInfo.downloadUrl : undefined}
                type="text"
              ></Button>
              <Button
                style={{
                  ...btnBg,
                  backgroundImage: `url('/images/download/googlepay-light.png')`
                }}
                href="https://play.google.com/store/apps/details?id=com.creat.crevalue&pli=1"
                type="text"
              ></Button>
              <Button
                href={androidInfo ? androidInfo.downloadUrl : undefined}
                style={{
                  ...btnBg,
                  backgroundImage: `url('/images/download/android-light.png')`
                }}
                type="text"
              ></Button>
            </Flex>
          </Col>
        </Row>
      </Col>
    </Row>
  );
};

export default MContent;
