import { cookies } from 'next/headers';
import { Col, Flex, Image, Row } from 'antd';
import { getTranslations } from 'next-intl/server';

import Container from '@/components/common/Container';
import LoginTip from '@/components/common/LoginTip';
import InviteBox from '@/components/integral/InviteBox';

const Invite = async () => {
  const t = await getTranslations('integral');
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  return (
    <Row justify={'center'}>
      <Col xs={22} sm={22} md={22} lg={14} xl={10} xxl={8}>
        {token ? (
          <>
            <h6 style={{ fontSize: 18 }} className="mb-2 text-center">
              {t('inviteDes2')}
            </h6>
            <div style={{ color: '#999' }} className="mb-10! flex flex-wrap items-center justify-center text-center">
              <span>{t('inviteDes3')}</span>
              <Image src="/images/integral.png" alt="integral" preview={false} width={14} height={14} />
              <span>10</span>
            </div>
            <InviteBox></InviteBox>
          </>
        ) : (
          <Container className="mb-5">
            <Flex align={'center'} vertical={false} justify="center" className="aspect-[4/1] w-full">
              <div className="text-center">
                <Image src="/images/integral.png" alt="integral" preview={false} />
                <LoginTip></LoginTip>
              </div>
            </Flex>
          </Container>
        )}
      </Col>
    </Row>
  );
};
export default Invite;
