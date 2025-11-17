'use client';

import { Button, Flex, Image, Modal, Typography } from 'antd';
import { useTranslations } from 'next-intl';

const { Text } = Typography;
const InitPoint = ({
  loading,
  isOpen,
  title,
  des,
  integral,
  changeStatus,
  zIndex = 1000
}: {
  loading: boolean;
  isOpen: boolean;
  title: string;
  des: string;
  integral: number;
  changeStatus: () => void;
  zIndex?: number;
}) => {
  const t = useTranslations('common');
  return (
    <Modal
      centered
      title=""
      open={isOpen}
      footer={null}
      closable={false}
      className={'modal-tip'}
      width={314}
      zIndex={zIndex}
    >
      <Flex justify="center" align="center" style={{ marginBottom: 16 }}>
        <Image src="/images/model/star.png" alt="integral" preview={false} width={14} height={14} />
        <Text className="ml-2" style={{ color: '#F67A3F', fontSize: 16, fontWeight: 600 }}>
          {title}
        </Text>
      </Flex>
      <Flex justify="center" align="center" vertical>
        <Text className="ml-2" style={{ textAlign: 'center', color: '#666', marginBottom: 20, wordBreak: 'break-all' }}>
          {des}
        </Text>
        <Image
          src="/images/model/point.png"
          alt="integral"
          preview={false}
          width={60}
          height={60}
          style={{ marginBottom: 10 }}
        />
        <Text className="ml-2" style={{ color: '#F67A3F', fontSize: 16, marginBottom: 20 }}>
          {t('tip.integral')} +{integral}
        </Text>
        <Button
          loading={loading}
          disabled={loading}
          style={{
            backgroundColor: '#F67A3F',
            color: '#fff',
            border: 'none',
            borderRadius: 45,
            width: '160px',
            height: '48px'
          }}
          onClick={changeStatus}
        >
          {t('tip.know')}
        </Button>
      </Flex>
    </Modal>
  );
};

export default InitPoint;
