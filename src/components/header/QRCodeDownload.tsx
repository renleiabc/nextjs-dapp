'use client';

import { Button, Popconfirm, QRCode, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import IconFont from '@/plugins/IconFont';

const { Text } = Typography;
const QRCodeDownload = () => {
  const t = useTranslations('common');
  return (
    <Popconfirm
      placement="bottom"
      title={''}
      icon={<></>}
      description={
        <div>
          <div className="mb-2 flex justify-center p-2">
            <div className="relative text-center">
              <div className="absolute top-0 left-0 h-5 w-5 translate-x-[-10px] translate-y-[-10px] rounded-tl-xl border-t-4 border-l-4 border-blue-500"></div>
              <div className="absolute top-0 right-0 h-5 w-5 translate-x-[10px] translate-y-[-10px] rounded-tr-xl border-t-4 border-r-4 border-blue-500"></div>
              <div className="absolute bottom-0 left-0 h-5 w-5 translate-x-[-10px] translate-y-[10px] rounded-bl-xl border-b-4 border-l-4 border-blue-500"></div>
              <div className="absolute right-0 bottom-0 h-5 w-5 translate-x-[10px] translate-y-[10px] rounded-br-xl border-r-4 border-b-4 border-blue-500"></div>
              <QRCode
                errorLevel="H"
                value="https://branch.creatorx.me"
                icon="/images/logo.png"
                size={120}
                iconSize={30}
                bordered={false}
              />
            </div>
          </div>
          <div className="text-center">
            <Text className="!text-xs">{t('footer.qrcode')}</Text>
          </div>
        </div>
      }
      trigger={'hover'}
      okButtonProps={{ style: { display: 'none' } }}
      showCancel={false}
    >
      <Button type="text" className="custom-hover-button hover:text-[#3b82f6]">
        <IconFont type="icon-dwonload" style={{ fontSize: 20 }} className="!hover:text-[#3b82f6] mr-2" />
      </Button>
    </Popconfirm>
  );
};

export default QRCodeDownload;
