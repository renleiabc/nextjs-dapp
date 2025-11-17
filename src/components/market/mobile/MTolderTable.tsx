'use client';

import { memo, useCallback, useEffect, useState } from 'react';
import { Empty, Flex, Table, Typography } from 'antd';
import Column from 'antd/es/table/Column';
import { useTranslations } from 'next-intl';

import { handlePositionStats } from '@/plugins/request/client/market';
import utils from '@/plugins/utils';
import { HolderInfo } from '@/types';

const { Text } = Typography;
const MTolderTable = ({ tokenAddress }: { tokenAddress: string }) => {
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
      scroll={{ y: 55 * 6 }}
      locale={{
        emptyText: (
          <Flex vertical style={{ minHeight: 185 }} justify="center" align="center">
            <Empty description={tCommon('other.noData')} image={Empty.PRESENTED_IMAGE_SIMPLE} />
          </Flex>
        )
      }}
    >
      <Column
        title={'#'}
        dataIndex="tradeTime"
        key="tradeTime"
        render={(value, record, index) => {
          return <span>{index + 1}</span>;
        }}
      />
      <Column
        title={<Text type="secondary">{`${t('tzb')}/${t('tcc')}`}</Text>}
        dataIndex="percentageRelativeToTotalSupply"
        key="percentageRelativeToTotalSupply"
        render={(_: any, record: HolderInfo) => {
          return (
            <Flex vertical>
              <Text>{utils.formatNumber(record.percentageRelativeToTotalSupply)} %</Text>
              <Text>{utils.formatNumber(record.amount)}</Text>
            </Flex>
          );
        }}
      />
      <Column
        title={t('tdz')}
        align="right"
        dataIndex="holderAddress"
        key="holderAddress"
        render={(_: any, record: HolderInfo) => <Text>{utils.shortenText(record.holderAddress)}</Text>}
      />
    </Table>
  );
};

export default memo(MTolderTable);
