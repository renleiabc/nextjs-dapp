import { Col, Row } from 'antd';

import RegionList from '@/components/community/RegionList';

export default function Community() {
  return (
    <Row justify={'center'}>
      <Col xs={22} sm={22} md={22} lg={20} xl={20} xxl={16}>
        <RegionList></RegionList>
      </Col>
    </Row>
  );
}
