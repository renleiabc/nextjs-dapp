'use client';

import Link from 'next/link';
import { Button, Flex, Modal, Typography } from 'antd';
import { useTranslations } from 'next-intl';

const { Text, Title } = Typography;
const ModalTip = ({
  isModalOpen,
  redirectDownLoadPage = false,
  cancel,
  options = {
    tipTitle: '',
    tipContent: '',
    btnText: ''
  }
}: {
  isModalOpen: boolean;
  redirectDownLoadPage?: boolean;
  cancel: () => void;
  options?: {
    tipTitle?: string;
    tipContent?: string;
    btnText?: string;
  };
}) => {
  const t = useTranslations('common');
  return (
    <Modal
      centered
      title=""
      open={isModalOpen}
      footer={null}
      onCancel={cancel}
      closable={redirectDownLoadPage ? true : false}
      className={
        'modal-launch w-full rounded-[30px] bg-[url(/images/model/bg-lunch.png)] bg-cover bg-[50%_90%] bg-no-repeat'
      }
      width={370}
      height={370}
      zIndex={1000}
    >
      <Flex justify="space-between" align="center" vertical className="!h-[314px]">
        <Flex align="center" vertical>
          <Title className="!mb-5" level={2} style={{ color: '#3F7FFE', fontSize: 18 }}>
            {options.tipTitle ? options.tipTitle : t('tip.live')}
          </Title>
          <Text className="ml-2" style={{ textAlign: 'left', color: '#666', wordBreak: 'break-all', fontSize: 15 }}>
            {options.tipContent ? options.tipContent : t('tip.liveDes')}
          </Text>
        </Flex>
        {redirectDownLoadPage ? (
          <Link href="/download" prefetch={false} className="flex justify-between" style={{ fontSize: 16 }}>
            <Button
              type="primary"
              style={{
                color: '#fff',
                border: 'none',
                borderRadius: 45,
                width: '150px',
                height: '40px'
                // marginBottom: '10px'
              }}
            >
              {options.btnText ? options.btnText : t('tip.know')}
            </Button>
          </Link>
        ) : (
          <Button
            type="primary"
            style={{
              color: '#fff',
              border: 'none',
              borderRadius: 45,
              width: '150px',
              height: '40px'
              // marginBottom: '10px'
            }}
            onClick={cancel}
          >
            {options.btnText ? options.btnText : t('tip.know')}
          </Button>
        )}
      </Flex>
    </Modal>
  );
};

export default ModalTip;
