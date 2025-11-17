import React, { useMemo } from 'react';
import { Collapse, CollapseProps, Flex, Grid, theme, Typography } from 'antd';
import { useTranslations } from 'next-intl';

const { Text } = Typography;
const { useBreakpoint } = Grid;
const HomeCollapse: React.FC = () => {
  const t = useTranslations('home');
  const screens = useBreakpoint();
  const { token } = theme.useToken();
  const [activeKey, setActiveKey] = React.useState(['']);
  const items = useMemo(() => {
    const arrItem: CollapseProps['items'] = [
      {
        key: '1',
        label: t('questions.one'),
        children: (
          <Flex className="!px-[4px]">
            <Text type="secondary" style={{ fontSize: '14px' }}>
              {t('questions.oneDes')}
            </Text>
          </Flex>
        ),
        classNames: {
          header: `${screens.md ? '!h-[70px]' : '!h-[auto]'} !flex !items-center !text-lg !px-[20px]`
        },
        style: {
          borderRadius: 12,
          marginBottom: 20,
          border: 'none',
          background: token.colorBgContainer
        }
      },
      {
        key: '2',
        label: t('questions.two'),
        children: (
          <Flex className="!px-[4px]">
            <Text type="secondary" style={{ fontSize: '14px' }}>
              {t('questions.mechanism')}
            </Text>
          </Flex>
        ),
        classNames: {
          header: `${screens.md ? '!h-[70px]' : '!h-[auto]'} !flex !items-center !text-lg !px-[20px]`
        },
        style: {
          borderRadius: 12,
          marginBottom: 20,
          border: 'none',
          background: token.colorBgContainer
        }
      },
      {
        key: '3',
        label: t('questions.three'),
        children: (
          <Flex vertical gap={10} className="!px-[4px]">
            <Text type="secondary" style={{ fontSize: '14px' }}>
              {t('questions.account')}
            </Text>
            <Flex vertical gap={5}>
              <Text type="secondary" style={{ fontSize: '14px' }}>
                {t('questions.accountDes')}
              </Text>
              <Text type="secondary" style={{ fontSize: '14px' }}>
                {t('questions.accountDes1')}
              </Text>
              <Text type="secondary" style={{ fontSize: '14px' }}>
                {t('questions.accountDes2')}
              </Text>
            </Flex>
          </Flex>
        ),
        classNames: {
          header: `${screens.md ? '!h-[70px]' : '!h-[auto]'} !flex !items-center !text-lg  !px-[20px]`
        },
        style: {
          borderRadius: 12,
          marginBottom: 20,
          border: 'none',
          background: token.colorBgContainer
        }
      },
      {
        key: '4',
        label: t('questions.four'),
        children: (
          <Flex className="!px-[4px]">
            <Text type="secondary" style={{ fontSize: '14px' }}>
              {t('questions.fourDes')}
            </Text>
          </Flex>
        ),
        classNames: {
          header: `${screens.md ? '!h-[70px]' : '!h-[auto]'} !flex !items-center !text-lg !px-[20px]`
        },
        style: {
          borderRadius: 12,
          marginBottom: 20,
          border: 'none',
          background: token.colorBgContainer
        }
      },
      {
        key: '5',
        label: t('questions.five'),
        children: (
          <Flex className="!px-[4px]">
            <Text type="secondary" style={{ fontSize: '14px' }}>
              {t('questions.fiveDes')}
            </Text>
          </Flex>
        ),
        classNames: {
          header: `${screens.md ? '!h-[70px]' : '!h-[auto]'} !flex !items-center !text-lg !px-[20px]`
        },
        style: {
          borderRadius: 12,
          marginBottom: 20,
          border: 'none',
          background: token.colorBgContainer
        }
      },
      {
        key: '6',
        label: t('questions.six'),
        children: (
          <Flex className="!px-[4px]">
            <Text type="secondary" style={{ fontSize: '14px' }}>
              {t('questions.sixDes')}
            </Text>
          </Flex>
        ),
        classNames: {
          header: `${screens.md ? '!h-[70px]' : '!h-[auto]'} !flex !items-center !text-lg !px-[20px]`
        },
        style: {
          borderRadius: 12,
          marginBottom: 20,
          border: 'none',
          background: token.colorBgContainer
        }
      },
      {
        key: '7',
        label: t('questions.seven'),
        children: (
          <Flex className="!px-[4px]" vertical gap={10}>
            <Text type="secondary" style={{ fontSize: '14px' }}>
              {t('questions.sevenDes')}
            </Text>
            <Flex vertical gap={5}>
              <Text type="secondary" style={{ fontSize: '14px' }}>
                {t('questions.sevenDes1')}
              </Text>
              <Text type="secondary" style={{ fontSize: '14px' }}>
                {t('questions.sevenDes2')}
              </Text>
              <Text type="secondary" style={{ fontSize: '14px' }}>
                {t('questions.sevenDes3')}
              </Text>
              <Text type="secondary" style={{ fontSize: '14px' }}>
                {t('questions.sevenDes4')}
              </Text>
            </Flex>
          </Flex>
        ),
        classNames: {
          header: `${screens.md ? '!h-[70px]' : '!h-[auto]'} !flex !items-center !text-lg !px-[20px]`
        },
        style: {
          borderRadius: 12,
          marginBottom: 20,
          border: 'none',
          background: token.colorBgContainer
        }
      },
      {
        key: '8',
        label: t('questions.eight'),
        children: (
          <Flex className="!px-[4px]">
            <Text type="secondary" style={{ fontSize: '14px' }}>
              {t('questions.eightDes')}
            </Text>
          </Flex>
        ),
        classNames: {
          header: `${screens.md ? '!h-[70px]' : '!h-[auto]'} !flex !items-center !text-lg !px-[20px]`
        },
        style: {
          borderRadius: 12,
          marginBottom: 20,
          border: 'none',
          background: token.colorBgContainer
        }
      },
      {
        key: '9',
        label: t('questions.nine'),
        children: (
          <Flex className="!px-[4px]">
            <Text type="secondary" style={{ fontSize: '14px' }}>
              {t('questions.nineDes')}
            </Text>
          </Flex>
        ),
        classNames: {
          header: `${screens.md ? '!h-[70px]' : '!h-[auto]'} !flex !items-center !text-lg !px-[20px]`
        },
        style: {
          borderRadius: 12,
          marginBottom: 20,
          border: 'none',
          background: token.colorBgContainer
        }
      },
      {
        key: '10',
        label: t('questions.ten'),
        children: (
          <Flex className="!px-[4px]" vertical gap={10}>
            <Text type="secondary" style={{ fontSize: '14px' }}>
              {t('questions.tenDes')}
            </Text>
            <Flex vertical gap={5}>
              <Text type="secondary" style={{ fontSize: '14px' }}>
                {t('questions.tenDes1')}
              </Text>
              <Text type="secondary" style={{ fontSize: '14px' }}>
                {t('questions.tenDes2')}
              </Text>
              <Text type="secondary" style={{ fontSize: '14px' }}>
                {t('questions.tenDes3')}
              </Text>
              <Text type="secondary" style={{ fontSize: '14px' }}>
                {t('questions.tenDes4')}
              </Text>
            </Flex>
          </Flex>
        ),
        classNames: {
          header: `${screens.md ? '!h-[70px]' : '!h-[auto]'} !flex !items-center !text-lg !px-[20px]`
        },
        style: {
          borderRadius: 12,
          marginBottom: 20,
          border: 'none',
          background: token.colorBgContainer
        }
      },
      {
        key: '11',
        label: t('questions.eleven'),
        children: (
          <Flex className="!px-[4px]" vertical gap={10}>
            <Text type="secondary" style={{ fontSize: '14px' }}>
              {t('questions.elevenDes')}
            </Text>
            <Flex vertical gap={5}>
              <Text type="secondary" style={{ fontSize: '14px' }}>
                {t('questions.elevenDes1')}
              </Text>
              <Text type="secondary" style={{ fontSize: '14px' }}>
                {t('questions.elevenDes2')}
              </Text>
              <Text type="secondary" style={{ fontSize: '14px' }}>
                {t('questions.elevenDes3')}
              </Text>
              <Text type="secondary" style={{ fontSize: '14px' }}>
                {t('questions.elevenDes4')}
              </Text>
            </Flex>
          </Flex>
        ),
        classNames: {
          header: `${screens.md ? '!h-[70px]' : '!h-[auto]'} !flex !items-center !text-lg !px-[20px]`
        },
        style: {
          borderRadius: 12,
          marginBottom: 20,
          border: 'none',
          background: token.colorBgContainer
        }
      }
    ];
    return arrItem;
  }, [screens.md, t, token.colorBgContainer]);
  const handleCollapseChange = (key: string | string[]) => {
    console.log(key);
    setActiveKey(key as string[]);
  };
  return (
    <Collapse
      bordered={false}
      accordion
      onChange={handleCollapseChange}
      defaultActiveKey={activeKey}
      expandIconPosition="end"
      style={{ background: token.colorBgLayout }}
      items={items}
    />
  );
};

export default HomeCollapse;
