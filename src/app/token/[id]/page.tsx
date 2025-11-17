import { Col, Row } from 'antd';

import TokenPage from '@/components/market/TokenPage';

export default async function TokenAddress({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <Row justify={'center'}>
      <Col span={22}>
        <TokenPage id={id}></TokenPage>
      </Col>
    </Row>
  );
}
