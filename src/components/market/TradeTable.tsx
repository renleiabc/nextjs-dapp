'use client';

import { Empty, Flex, Table, Typography } from 'antd';
import Column from 'antd/es/table/Column';
import { useTranslations } from 'next-intl';

import utils from '@/plugins/utils';
import { useStyle } from '@/theme/themeConfig';
import { TokenTradeResponse } from '@/types';

const { Text } = Typography;

const TradeTable = ({ tokenTrade }: { tokenTrade: TokenTradeResponse[] }) => {
  const tMarket = useTranslations('market');
  const tCommon = useTranslations('common');
  const { styles } = useStyle();

  return (
    <Table<TokenTradeResponse>
      dataSource={tokenTrade}
      rowKey="id"
      pagination={false}
      className={styles.customTable}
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
        title={tMarket('time')}
        dataIndex="timestamp"
        key="tradeTime"
        align="left"
        render={(_: any, record: TokenTradeResponse) => {
          const { value, key } = utils.formatRelativeTime(record.timestamp);
          console.log('🚀 ~ ListData ~ key:', key);
          return (
            <Text>
              {value}
              {key && tCommon(key)}
            </Text>
          );
        }}
      />
      <Column
        title={`${tMarket('price')}`}
        dataIndex="price"
        key="price"
        render={(_: any, record: TokenTradeResponse) => (
          <Text style={{ color: record.swapType === 1 ? '#FE3F3F' : '#26C796' }}>
            {utils.decimalAbbreviation(record.price)}
          </Text>
        )}
      />
      <Column
        width={120}
        title={tMarket('amount')}
        dataIndex="amountToken"
        key="amountToken"
        render={(_: any, record: TokenTradeResponse) => <Text>{utils.formatNumber(record.amountToken)}</Text>}
      />
      <Column
        title={tMarket('value')}
        dataIndex="quoteVolume"
        key="quoteVolume"
        render={(_: any, record: TokenTradeResponse) => <Text>{utils.decimalAbbreviation(record.quoteVolume)}</Text>}
      />
      <Column
        title={tMarket('user')}
        dataIndex="traderAddress"
        key="traderAddress"
        align="right"
        render={(_: any, record: TokenTradeResponse) => <Text>{utils.shortAddress(record.traderAddress)}</Text>}
      />
    </Table>
  );
};

export default TradeTable;
