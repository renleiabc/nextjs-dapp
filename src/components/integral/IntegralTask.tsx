'use client';

import { Grid } from 'antd';

import Container from '../common/Container';
import DailyQuests from './DailyQuests';
import IntegralLevel from './IntegralLevel';
import MDailyQuests from './mobile/MDailyQuests';
import MIntegralLevel from './mobile/MIntegralLevel';

const { useBreakpoint } = Grid;
const IntegralPage = () => {
  const screens = useBreakpoint();
  return (
    <>
      <Container className="mb-5">
        {screens.md ? <IntegralLevel></IntegralLevel> : <MIntegralLevel></MIntegralLevel>}
      </Container>
      <Container padding="5px 20px">
        {screens.md ? <DailyQuests></DailyQuests> : <MDailyQuests></MDailyQuests>}
      </Container>
    </>
  );
};

export default IntegralPage;
