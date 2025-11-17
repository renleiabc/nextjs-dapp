'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter, useSearchParams } from 'next/navigation';
import { Col, Empty, Flex, Row } from 'antd';
import { useTranslations } from 'next-intl';

import { getUserInfo } from '@/store/common';
import { useAppSelector } from '@/store/hooks';
import Container from '../common/Container';
import LoginTip from '../common/LoginTip';
import KlineChart from '../market/KlineChart';
import TradeDetails from '../market/TradeDetails';
import TradeExchange from '../market/TradeExchange';
import TradeRecod from '../market/TradeRecod';

const TUIRoomDetail = dynamic(() => import('@/components/live/TUIRoomDetail'), {
  ssr: !!false // ⛔ 关闭服务端渲染，避免 window 报错
});
interface LiveDetailProps {
  id: string;
}

const LiveDetail: React.FC<LiveDetailProps> = ({ id }) => {
  const t = useTranslations('live');
  const router = useRouter();
  const userInfo = useAppSelector(getUserInfo);
  const [anchorTokenId, setAnchorTokenId] = useState<number | null>(null);
  const searchParams = useSearchParams();
  const fromShare = searchParams.get('fromShare');
  const needPassword = searchParams.get('needPassword');
  console.log('🚀 ~ LiveDetail ~ userInfo', userInfo, fromShare);

  if (userInfo) {
    return (
      <Flex vertical>
        <TUIRoomDetail
          onAnchorToken={(id: number) => {
            setAnchorTokenId(id);
          }}
          t={t}
          navigate={router}
          userInfo={userInfo}
          fromShare={Boolean(fromShare) || false}
          needPassword={Boolean(needPassword) || false}
          roomId={id as string}
        />
        {anchorTokenId ? (
          <Row justify={'center'} style={{ marginTop: 30 }}>
            <Col span={23}>
              <Row gutter={20} wrap={false}>
                <Col flex={'auto'}>
                  <Container>
                    <KlineChart id={String(anchorTokenId)}></KlineChart>
                    <TradeRecod id={String(anchorTokenId)}></TradeRecod>
                  </Container>
                </Col>
                <Col flex={'420px'}>
                  <TradeExchange id={String(anchorTokenId)}></TradeExchange>
                  <TradeDetails id={String(anchorTokenId)}></TradeDetails>
                </Col>
              </Row>
            </Col>
          </Row>
        ) : null}
      </Flex>
    );
  } else {
    return (
      <Flex vertical style={{ height: 'calc(100vh - 125px)' }} justify="center" align="center">
        <Empty description={<LoginTip tipText="loginTipLive"></LoginTip>} image={Empty.PRESENTED_IMAGE_SIMPLE} />
      </Flex>
    );
  }
};
export default LiveDetail;
