import { cookies } from 'next/headers';
import { Col, Flex, Row } from 'antd';

import Container from '@/components/common/Container';
import LoginTip from '@/components/common/LoginTip';
import SendBox from '@/components/send/SendBox';
import SendTip from '@/components/send/SendTip';

const Send = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  return (
    <Row justify={'center'}>
      <Col xs={23} sm={22} md={22} lg={12} xl={10} xxl={8} style={{ minWidth: '620px' }}>
        <Container className="h-full w-full">
          {token ? (
            <SendBox></SendBox>
          ) : (
            <Flex align={'center'} vertical={false} justify="center" className="aspect-[4/1] w-full">
              <div className="text-center">
                <LoginTip></LoginTip>
              </div>
            </Flex>
          )}
        </Container>
      </Col>
      <SendTip></SendTip>
    </Row>
  );
};

export default Send;
