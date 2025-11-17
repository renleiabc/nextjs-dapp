'use client';

import { useCallback, useEffect, useState } from 'react';
import { Flex, Space, Table, Typography } from 'antd';
import Column from 'antd/es/table/Column';
import { useTranslations } from 'next-intl';

import { handleListAndNum } from '@/plugins/request/client/integral';
import { ListAndNum } from '@/types';
import IconSmall from '../common/IconSmall';

const { Text } = Typography;

const LevelDivision = () => {
  const t = useTranslations('integral');
  const [levelList, setLevelList] = useState<ListAndNum[]>([]);

  const handleCallback = useCallback(async () => {
    const res = await handleListAndNum();
    console.log('🚀 ~ handleCallback ~ res:', res);
    if (res.code === 200) {
      setLevelList(res.rows);
    }
  }, []);
  useEffect(() => {
    handleCallback();
  }, [handleCallback]);

  return (
    <div>
      <Flex align="center" className="mb-5">
        <Space className="rectangle-with-triangle bg-[#3f7ffe] px-2 py-0.5" align="center">
          <IconSmall type="icon-level" size={15} />
          <Text className="text-sm !text-white">{t('level')} </Text>
        </Space>
        <IconSmall type="icon-details1" size={60} className="ml-2" />
      </Flex>
      <Table<ListAndNum> dataSource={levelList} pagination={false} rowKey="id">
        <Column
          title={t('levelDes')}
          dataIndex="id"
          key="id"
          align="left"
          render={(_: any, record: ListAndNum) => <Text type="secondary">{record.id}</Text>}
        />
        <Column
          title={t('mark')}
          dataIndex="levelName"
          key="levelName"
          align="left"
          render={(_: any, record: ListAndNum) => <Text type="secondary">{record.levelName}</Text>}
        />
        <Column
          title={t('point')}
          dataIndex="point"
          key="point"
          align="left"
          render={(_: any, record: ListAndNum) => <Text type="secondary">{record.point}</Text>}
        />
        <Column
          title={t('member')}
          dataIndex="number"
          key="number"
          align="right"
          render={(_: any, record: ListAndNum) => <Text type="secondary">{record.number}</Text>}
        />
      </Table>
    </div>
  );
};

export default LevelDivision;
