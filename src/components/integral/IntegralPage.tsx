'use client';

import { Col, Grid, Row } from 'antd';

import Container from '../common/Container';
import IntegralLevel from './IntegralLevel';
import LevelDivision from './LevelDivision';
import MIntegralLevel from './mobile/MIntegralLevel';
import MTaskCenter from './mobile/MTaskCenter';
import TaskCenter from './TaskCenter';

const { useBreakpoint } = Grid;
const IntegralPage = () => {
  const screens = useBreakpoint();
  return (
    <>
      <Container className="mb-5">
        {screens.md ? <IntegralLevel></IntegralLevel> : <MIntegralLevel></MIntegralLevel>}
      </Container>
      <Row gutter={20} align={'stretch'} wrap={true} justify={'center'}>
        <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
          <Container className="h-full" padding="5px 20px">
            <LevelDivision></LevelDivision>
          </Container>
        </Col>
        <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
          <Container className="h-full" padding="5px 20px">
            {screens.md ? <TaskCenter></TaskCenter> : <MTaskCenter></MTaskCenter>}
          </Container>
        </Col>
      </Row>
    </>
  );
};

export default IntegralPage;
