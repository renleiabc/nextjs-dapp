import { Col, Row } from 'antd';

import RedirectClient from '@/components/middle/RedirectClient';

export async function generateMetadata() {
  const title = 'Welcome to CreatorX!';
  const desc =
    'CreatorX is a Web3-based creator asset management platform dedicated to providing innovative financing, brand promotion, and monetization solutions for content creators worldwide through a creator token system. It enables creators to issue their own exclusive tokens based on their personal reputation and influence, transforming their brand value into tradable digital assets.';
  const img = 'https://cos.creatorx.me/app/bg_share_x.png';
  const url = `https://testme.iepose.cn/middle`;
  return {
    title,
    description: desc,
    openGraph: {
      title,
      description: desc,
      url,
      images: [{ url: img, width: 1200, height: 630, alt: title }],
      type: 'website',
      siteName: 'CreatorX'
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: desc,
      images: [img],
      site: '@CreatorXinc' // 可选
    }
  };
}
export default function LandingPage() {
  return (
    <Row justify={'center'}>
      <Col xs={23} sm={22} md={22} lg={12} xl={10} xxl={8} style={{ minWidth: '620px' }}>
        <RedirectClient />
      </Col>
    </Row>
  );
}
