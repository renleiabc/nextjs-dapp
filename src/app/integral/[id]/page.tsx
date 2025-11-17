import { cookies } from 'next/headers';
import { Col, Flex, Image, Row } from 'antd';

import Container from '@/components/common/Container';
import LoginTip from '@/components/common/LoginTip';
import IntegralTask from '@/components/integral/IntegralTask';

export default async function Details({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  console.log('🚀 ~ Details ~ id:', id);
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  return (
    <Row justify={'center'}>
      <Col xs={22} sm={22} md={22} lg={20} xl={20} xxl={16}>
        {token ? (
          <IntegralTask></IntegralTask>
        ) : (
          <Container className="mb-5">
            <Flex align={'center'} vertical={false} justify="center" className="aspect-[4/1] w-full">
              <div className="text-center">
                <Image src="/images/integral.png" alt="integral" preview={false} />
                <LoginTip></LoginTip>
              </div>
            </Flex>
          </Container>
        )}
      </Col>
    </Row>
  );
}
