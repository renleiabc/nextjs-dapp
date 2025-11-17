'use client';

import { useEffect, useState } from 'react';
import { Col, Grid, Row } from 'antd';

import Container from '../common/Container';
import KlineChart from './KlineChart';
import MKlineChart from './mobile/MKlineChart';
import TradeDetails from './TradeDetails';
import TradeExchange from './TradeExchange';
import TradeRecod from './TradeRecod';

import '@/theme/klinelang';

const { useBreakpoint } = Grid;
const TokenPage = ({ id }: { id: string }) => {
  const screens = useBreakpoint();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) return null;
  return (
    <>
      {screens.md ? (
        <Row gutter={20} wrap={false}>
          <Col flex={'auto'}>
            <Container>
              <KlineChart id={id}></KlineChart>
              <TradeRecod id={id}></TradeRecod>
            </Container>
          </Col>
          <Col flex={'420px'}>
            <TradeExchange id={id}></TradeExchange>
            <TradeDetails id={id}></TradeDetails>
          </Col>
        </Row>
      ) : (
        <Row gutter={20} wrap={true}>
          <Col span={24}>
            <Container className="mb-5">
              <MKlineChart id={id}></MKlineChart>
              <TradeRecod id={id}></TradeRecod>
            </Container>
          </Col>
          <Col span={24}>
            <TradeExchange id={id}></TradeExchange>
            <TradeDetails id={id}></TradeDetails>
          </Col>
        </Row>
      )}
    </>
  );
};

export default TokenPage;
