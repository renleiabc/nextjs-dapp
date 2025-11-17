'use client';

import { memo, useEffect, useMemo, useState } from 'react';
import { Button, InputNumber, InputNumberProps, Popconfirm, Space, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import { slippageData } from '@/wallet';

const { Text } = Typography;
const Slippage = ({
  setingSlippage,
  maxSlippage
}: {
  setingSlippage: (slippage: number) => void;
  maxSlippage?: number;
}) => {
  const t = useTranslations('market');
  const [selectSlippage, setSelectSlippage] = useState(slippageData[0].value);
  // const [open, setOpen] = useState(false);
  const [customSlippage, setCustomSlippage] = useState<number | null>(null);
  const slippage = useMemo(() => {
    if (selectSlippage) {
      return selectSlippage;
    }
    return customSlippage ? customSlippage : '';
  }, [customSlippage, selectSlippage]);

  const handleSlippageChange: InputNumberProps['onChange'] = (value) => {
    console.log('changed', value);
    if (value) {
      console.log('clear');
      setSelectSlippage(null);
      setCustomSlippage(Number(value));
    } else {
      setCustomSlippage(null);
      setSelectSlippage(slippageData[0].value);
    }
  };
  useEffect(() => {
    if (slippage) {
      setingSlippage(slippage);
    }
  }, [setingSlippage, slippage]);
  const handleOnConfirm = () => {
    if (customSlippage) {
      setingSlippage(customSlippage);
    } else {
      setCustomSlippage(null);
      setSelectSlippage(slippageData[0].value);
    }
    // setOpen(false);
  };

  const handleOnCancel = () => {
    setCustomSlippage(null);
    setSelectSlippage(slippageData[0].value);
    //  setOpen(false);
  };
  const handleOpenCustom = () => {
    setSelectSlippage(null);
    // setOpen(true);
  };
  useEffect(() => {
    if (maxSlippage) {
      setCustomSlippage(maxSlippage);
      setSelectSlippage(null);
    }
  }, [maxSlippage]);
  return (
    <div>
      <div className="mb-2">
        <Space direction="vertical">
          <Text>{t('slippage')}</Text>
          <Space size={15}>
            {slippageData.map((item) => {
              return item.value ? (
                <Button
                  style={{ border: 'none' }}
                  key={item.value}
                  type={selectSlippage === item.value ? 'primary' : 'default'}
                  onClick={() => {
                    setSelectSlippage(() => {
                      return item.value;
                    });
                    setCustomSlippage(null);
                  }}
                  className="!text-xs"
                >
                  {item.label}
                </Button>
              ) : (
                <Popconfirm
                  placement="top"
                  icon={<></>}
                  title={t('setSlippage')}
                  okText={t('confirm')}
                  cancelText=""
                  onCancel={handleOnCancel}
                  onConfirm={handleOnConfirm}
                  description={
                    <InputNumber<number>
                      style={{ width: '100%', border: 'none' }}
                      controls={false}
                      value={customSlippage}
                      min={0}
                      max={100}
                      precision={0}
                      parser={(value: string | undefined): number => {
                        const cleaned = value?.replace(/[^\d]/g, '') || '0'; // 只保留数字字符
                        return parseInt(cleaned, 10);
                      }}
                      formatter={(value) => String(value).replace(/[^\d]/g, '')} // 显示时也去除非数字字符
                      onChange={handleSlippageChange}
                    />
                  }
                >
                  <Button
                    style={{ border: 'none' }}
                    key={item.value}
                    type={selectSlippage === item.value ? 'primary' : 'default'}
                    onClick={handleOpenCustom}
                    className="!text-xs"
                  >
                    {t('custom')}
                    {customSlippage ? `(${customSlippage}%)` : ''}
                  </Button>
                </Popconfirm>
              );
            })}
          </Space>
        </Space>
      </div>
      <div className="mb-5 flex items-center gap-2">
        {Number(slippage) > 5 ? (
          <Text type="danger" className="ml-auto !text-xs">
            {t('slippageDes')}
          </Text>
        ) : (
          ''
        )}
      </div>
    </div>
  );
};

export default memo(Slippage);
