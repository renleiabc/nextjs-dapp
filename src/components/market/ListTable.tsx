'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Avatar, Button, Table, Typography } from 'antd';
import Column from 'antd/es/table/Column';
import { useTranslations } from 'next-intl';

import utils from '@/plugins/utils';
import { TopItem, TopList } from '@/types';
import Container from '../common/Container';

const { Text } = Typography;

const ListData = ({ rankingTop, loading }: { rankingTop: TopList; loading: boolean }) => {
  const t = useTranslations('market');
  const router = useRouter();
  return (
    <Container padding="10px">
      <Table<TopItem>
        className="ant-table-sort-order"
        dataSource={rankingTop}
        loading={{ spinning: loading }}
        rowKey="id"
        pagination={{
          pageSize: 10,
          position: ['bottomCenter'],
          showSizeChanger: false,
          responsive: true,
          hideOnSinglePage: true
        }}
        /*   onChange={handleChange} */
      >
        <Column
          title={t('name')}
          dataIndex="tokenSymbol"
          key="tokenSymbol"
          render={(_: any, record: TopItem) => (
            <>
              {record.liveStreamRoomId ? (
                <Link href={`/live/${record.liveStreamRoomId}`} prefetch={false} className="relative">
                  <div
                    style={{
                      display: 'inline-block',
                      border: '1px solid #FE3F3F',
                      borderRadius: '50%'
                    }}
                  >
                    <Avatar src={`${record.iconUrl}?imageMogr2/format/webp/quality/60`} alt="sybmol" size={30} />
                  </div>
                  <Text className="ml-2">{record.tokenSymbol}</Text>
                  <Text
                    className="absolute top-4 rounded-sm px-1"
                    style={{
                      background: '#FE3F3F',
                      fontSize: '8px',
                      lineHeight: '12px',
                      height: '12px',
                      color: '#fff',
                      left: 5
                    }}
                  >
                    LIVE
                  </Text>
                </Link>
              ) : (
                <div className="relative">
                  <div
                    style={{
                      display: 'inline-block',
                      borderRadius: '50%'
                    }}
                  >
                    <Avatar src={`${record.iconUrl}?imageMogr2/format/webp/quality/60`} alt="sybmol" size={30} />
                  </div>
                  <Text className="ml-2">{record.tokenSymbol}</Text>
                </div>
              )}
            </>
          )}
        />
        <Column
          title={t('volume')}
          dataIndex="volume"
          key="volume"
          render={(_: any, record: TopItem) => <Text>$ {record.volume} </Text>}
          sorter={(a, b) => Number(a.volume) - Number(b.volume)}
          sortDirections={['descend', 'ascend']}
        />
        <Column
          title={t('price')}
          dataIndex="lastPrice"
          key="lastPrice"
          render={(_: any, record: TopItem) => <Text>{utils.decimalAbbreviation(record.lastPrice)}</Text>}
          sorter={(a, b) => Number(a.lastPrice) - Number(b.lastPrice)}
          sortDirections={['descend', 'ascend']}
        />
        <Column
          title={t('progress')}
          dataIndex="schedule"
          key="schedule"
          render={(_: any, record: TopItem) => <Text>{record.schedule} %</Text>}
          sorter={(a, b) => Number(a.schedule) - Number(b.schedule)}
          sortDirections={['descend', 'ascend']}
        />
        <Column
          title={t('change')}
          dataIndex="increaseDecrease"
          key="increaseDecrease"
          render={(_: any, record: TopItem) => (
            <>
              {Number(record.increaseDecrease) > 0 ? (
                <Text type={'success'}>+{Number(record.increaseDecrease)} %</Text>
              ) : Number(record.increaseDecrease) === 0 ? (
                <Text style={{ color: '#666' }}>{record.increaseDecrease} %</Text>
              ) : (
                <Text type={'danger'}>{Number(record.increaseDecrease)} %</Text>
              )}
            </>
          )}
          sorter={(a, b) => Number(a.increaseDecrease) - Number(b.increaseDecrease)}
          sortDirections={['descend', 'ascend']}
        />
        <Column
          width={200}
          title={t('operate')}
          key="operate"
          align="right"
          render={(_: any, record: TopItem) => (
            <Button
              type="primary"
              onClick={() => {
                router.push(`/token/${record.id}`);
              }}
            >
              {t('trade')}
            </Button>
          )}
        />
      </Table>
    </Container>
  );
};

export default ListData;
