'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { RightOutlined } from '@ant-design/icons';
import { Avatar, Button, Flex, Table, Typography } from 'antd';
import Column from 'antd/es/table/Column';
import { useTranslations } from 'next-intl';

import ModalTip from '@/components/common/ModalTip';
import utils from '@/plugins/utils';
import { TopItem, TopList } from '@/types';

const { Text } = Typography;

const MListData = ({ rankingTop, loading }: { rankingTop: TopList; loading: boolean }) => {
  const t = useTranslations('market');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleCancel = () => setIsModalOpen(false);
  const router = useRouter();
  return (
    <>
      <Table<TopItem>
        className="ant-table-sort-order"
        dataSource={rankingTop}
        loading={{ spinning: loading }}
        rowKey="id"
        pagination={{
          pageSize: 10,
          className: 'custom-pagination',
          position: ['bottomCenter'],
          showSizeChanger: false,
          hideOnSinglePage: true
        }}
        /*   onChange={handleChange} */
      >
        <Column
          title={<Text className="!text-[10px] !font-normal">{`${t('name')}/${t('volume')}`}</Text>}
          dataIndex="tokenSymbol"
          key="tokenSymbol"
          onCell={() => {
            return {
              style: {
                padding: '10px'
              }
            };
          }}
          onHeaderCell={() => {
            return {
              style: {
                padding: '10px'
              }
            };
          }}
          sorter={(a, b) => Number(a.volume) - Number(b.volume)}
          render={(_: any, record: TopItem) => (
            <Flex vertical>
              {record.liveStreamRoomId ? (
                <Flex className="relative" onClick={() => setIsModalOpen(true)}>
                  <Flex align="center">
                    <div
                      style={{
                        display: 'inline-block',
                        border: '1px solid #FE3F3F',
                        borderRadius: '50%'
                      }}
                    >
                      <Avatar src={`${record.iconUrl}?imageMogr2/format/webp/quality/60`} alt="sybmol" size={30} />
                    </div>
                    <Flex vertical className="!ml-2">
                      <Text className="!text-[10px]">{record.tokenSymbol}</Text>
                      <Text className="!text-[10px]" type="secondary">
                        $ {utils.formatNumber(record.volume)}
                      </Text>
                    </Flex>
                  </Flex>
                  <Text
                    className="absolute top-4 rounded-sm px-1 py-0.5"
                    style={{
                      background: '#FE3F3F',
                      fontSize: '8px',
                      lineHeight: '12px',
                      height: '12px',
                      color: '#fff',
                      top: 22,
                      left: 4
                    }}
                  >
                    LIVE
                  </Text>
                </Flex>
              ) : (
                <Flex className="relative" align="center">
                  <div
                    style={{
                      display: 'inline-block',
                      borderRadius: '50%'
                    }}
                  >
                    <Avatar src={`${record.iconUrl}?imageMogr2/format/webp/quality/60`} alt="sybmol" size={30} />
                  </div>
                  <Flex vertical className="!ml-2">
                    <Text className="!text-[10px]">{record.tokenSymbol}</Text>
                    <Text className="!text-[10px]" type="secondary">
                      $ {utils.formatNumber(record.volume)}
                    </Text>
                  </Flex>
                </Flex>
              )}
            </Flex>
          )}
        />
        <Column
          title={<Text className="!text-[10px] !font-normal">{`${t('price')}/${t('progress')}`}</Text>}
          dataIndex="lastPrice"
          key="lastPrice"
          onCell={() => {
            return {
              style: {
                padding: '10px 20px'
              }
            };
          }}
          onHeaderCell={() => {
            return {
              style: {
                padding: '10px'
              }
            };
          }}
          render={(_: any, record: TopItem) => {
            return (
              <Flex vertical>
                <Text className="!text-[10px]">{utils.decimalAbbreviation(record.lastPrice)}</Text>
                <Text type="secondary" className="!text-[10px]">
                  {record.schedule} %
                </Text>
              </Flex>
            );
          }}
          sorter={(a, b) => Number(a.lastPrice) - Number(b.lastPrice)}
          sortDirections={['descend', 'ascend']}
        />
        <Column
          title={<Text className="!text-[10px] !font-normal">{`${t('change')}`}</Text>}
          dataIndex="increaseDecrease"
          key="increaseDecrease"
          onCell={() => {
            return {
              style: {
                padding: '10px'
              }
            };
          }}
          onHeaderCell={() => {
            return {
              style: {
                padding: '10px'
              }
            };
          }}
          render={(_: any, record: TopItem) => (
            <Flex align="center" justify="space-between">
              {Number(record.increaseDecrease) > 0 ? (
                <Text className="!text-[10px]" type={'success'}>
                  +{Number(record.increaseDecrease)} %
                </Text>
              ) : Number(record.increaseDecrease) === 0 ? (
                <Text className="!text-[10px]" style={{ color: '#666' }}>
                  {record.increaseDecrease} %
                </Text>
              ) : (
                <Text className="!text-[10px]" type={'danger'}>
                  {Number(record.increaseDecrease)} %
                </Text>
              )}
              <Button
                type="text"
                icon={<RightOutlined />}
                onClick={() => {
                  router.push(`/token/${record.id}`);
                }}
              ></Button>
            </Flex>
          )}
          sorter={(a, b) => Number(a.increaseDecrease) - Number(b.increaseDecrease)}
          sortDirections={['descend', 'ascend']}
        />
      </Table>
      <ModalTip isModalOpen={isModalOpen} cancel={handleCancel}></ModalTip>
    </>
  );
};

export default MListData;
