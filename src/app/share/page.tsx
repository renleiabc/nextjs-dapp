import { cookies } from 'next/headers';
import { Col, Flex, Image, Row } from 'antd';

import Container from '@/components/common/Container';
import LoginTip from '@/components/common/LoginTip';
import ShareControl from '@/components/common/ShareControl';

export default async function ShareInfo({
  searchParams
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const queryParams = await searchParams;
  const shareId = queryParams.reserve as string; // 从查询参数获取
  const roomId = queryParams.live as string;
  console.log('🚀 ~ShareInfo~shareId~roomId', queryParams, shareId, roomId);
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  return (
    <Row justify={'center'}>
      <Col xs={22} sm={22} md={22} lg={20} xl={20} xxl={16}>
        {token ? (
          <>
            <Container className="mb-5">
              <Flex align={'center'} vertical={false} justify="center" className="aspect-[4/1] w-full">
                <ShareControl shareId={shareId} roomId={roomId}></ShareControl>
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
