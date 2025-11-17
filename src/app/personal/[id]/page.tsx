import { cookies } from 'next/headers';
import { Col, Flex, Image, Row } from 'antd';

import Container from '@/components/common/Container';
import LoginTip from '@/components/common/LoginTip';
import CancelComponent from '@/components/personal/CancelButton';
import PersonalCenter from '@/components/personal/PersonalCenter';

export default async function PersonalDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  return (
    <Row justify={'center'}>
      <Col xs={22} sm={22} md={22} lg={20} xl={20} xxl={16}>
        {token ? (
          <>
            <CancelComponent id={id} />
            <Container className="mb-5" padding="10px">
              <Flex align={'center'} vertical={false} justify="center" className="aspect-[4/1] w-full">
                <PersonalCenter id={id}></PersonalCenter>
              </Flex>
            </Container>
          </>
        ) : (
          <Container className="mb-5">
            <Flex align={'center'} vertical={false} justify="center" className="aspect-[4/1] w-full">
              <div className="text-center">
                <Image src="/images/integral.png" alt="integral" preview={false} width={80} />
                <LoginTip></LoginTip>
              </div>
            </Flex>
          </Container>
        )}
      </Col>
    </Row>
  );
}
