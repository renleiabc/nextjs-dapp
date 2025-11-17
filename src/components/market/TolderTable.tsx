'use client';

import { memo, useCallback, useEffect, useState } from 'react';
import { Empty, Flex, Table, Typography } from 'antd';
import Column from 'antd/es/table/Column';
import { useTranslations } from 'next-intl';

import { handlePositionStats } from '@/plugins/request/client/market';
import utils from '@/plugins/utils';
import { HolderInfo } from '@/types';

const { Text } = Typography;
const ListData = ({ tokenAddress }: { tokenAddress: string }) => {
  const t = useTranslations('market');
  const tCommon = useTranslations('common');
  const [holdeInfo, setHolderInfo] = useState<HolderInfo[]>([]);
  const handleGetPositionStats = useCallback(async () => {
    const res = await handlePositionStats(tokenAddress);
    console.log('🚀 ~ handleGetPositionStats ~ res:', res);
    if (res.code === 200) {
      setHolderInfo(res.data);
    }
  }, [tokenAddress]);
  useEffect(() => {
    handleGetPositionStats();
  }, [handleGetPositionStats]);
  return (
    <Table<HolderInfo>
      dataSource={holdeInfo}
      pagination={false}
      rowKey="rank"
      scroll={{ y: 55 * 6, x: 'max-content' }}
      locale={{
        emptyText: (
          <Flex vertical style={{ minHeight: 185 }} justify="center" align="center">
            <Empty description={tCommon('other.noData')} image={Empty.PRESENTED_IMAGE_SIMPLE} />
          </Flex>
        )
      }}
    >
      <Column
        width={200}
        title={'#'}
        dataIndex="tradeTime"
        key="tradeTime"
        render={(value, record, index) => {
          return <span>{index + 1}</span>;
        }}
      />
      <Column
        width={200}
        title={t('tzb')}
        dataIndex="percentageRelativeToTotalSupply"
        key="percentageRelativeToTotalSupply"
        render={(_: any, record: HolderInfo) => (
          <Text>{utils.formatNumber(record.percentageRelativeToTotalSupply)} %</Text>
        )}
      />
      <Column
        width={200}
        title={t('tcc')}
        dataIndex="amount"
        key="amount"
        render={(_: any, record: HolderInfo) => <Text>{utils.formatNumber(record.amount)}</Text>}
      />
      {/*  <Column width={200} title={t('tccbh')} dataIndex="positionChange24h" key="positionChange24h" /> */}
      <Column
        width={200}
        title={t('tdz')}
        dataIndex="holderAddress"
        key="holderAddress"
        render={(_: any, record: HolderInfo) => <Text>{utils.shortAddress(record.holderAddress)}</Text>}
      />
    </Table>
  );
};

export default memo(ListData);
