import { Col, Row } from 'antd';

import FastMarquee from '@/components/common/FastMarquee';
import CarouselPage from '@/components/market/CarouselPage';
import MarketPoint from '@/components/market/MarketPoint';
import TabsList from '@/components/market/TabsList';

export default function Home() {
  return (
    <Row justify={'center'}>
      <Col xs={22} sm={22} md={22} lg={20} xl={20} xxl={16}>
        <CarouselPage></CarouselPage>
        <FastMarquee></FastMarquee>
        <TabsList></TabsList>
      </Col>
      <MarketPoint></MarketPoint>
    </Row>
  );
}
