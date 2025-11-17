'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Spin, Table, Typography } from 'antd';
import Column from 'antd/es/table/Column';
import { useTranslations } from 'next-intl';

import { handleInviteRelationList } from '@/plugins/request/client/integral';
import utils from '@/plugins/utils';
import { useStyle } from '@/theme/themeConfig';
import { InviteItem } from '@/types';

const { Text } = Typography;
const PAGE_SIZE = 5;
const MineInvite = ({ id }: { id: string }) => {
  const { styles } = useStyle();
  const t = useTranslations('integral');
  const [inviteList, setInviteList] = useState<InviteItem[]>([]);
  const pageRef = useRef(1);
  const totalRef = useRef<number>(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const handleLoadMore = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    const res = await handleInviteRelationList({
      pageNum: pageRef.current,
      pageSize: PAGE_SIZE,
      tabId: Number(id)
    });
    if (res.code === 200) {
      setInviteList((prev) => {
        const newData = [...prev, ...res.rows];
        if (newData.length >= res.total) {
          setHasMore(false);
        }
        return newData;
      });
      totalRef.current = res.total;
      pageRef.current += 1;
    }
    setLoading(false);
  }, [hasMore, id, loading]);

  const handleRewardTaskListScroll = useCallback(async () => {
    console.log('handleRewardTaskListScroll');
    const container = containerRef.current;
    if (!container || loading || !hasMore) return;
    const { scrollTop, scrollHeight, clientHeight } = container;
    if (scrollTop + clientHeight >= scrollHeight - 20) {
      handleLoadMore();
    }
  }, [handleLoadMore, hasMore, loading]);
  useEffect(() => {
    const init = async () => {
      setLoading(true);
      const res = await handleInviteRelationList({
        pageNum: 1,
        pageSize: PAGE_SIZE,
        tabId: Number(id)
      });
      setInviteList(res.rows);
      totalRef.current = res.total;
      if (res.rows.length >= res.total) setHasMore(false);
      pageRef.current = 2;
      setLoading(false);
    };
    init();
  }, [id]);
  useEffect(() => {
    const tableBody = document.querySelector('.ant-table-body');
    if (tableBody) {
      containerRef.current = tableBody as HTMLDivElement;
      tableBody.addEventListener('scroll', handleRewardTaskListScroll);
    }
    return () => {
      tableBody?.removeEventListener('scroll', handleRewardTaskListScroll);
    };
  }, [loading, hasMore, handleRewardTaskListScroll]);
  return (
    <div style={{ height: 250 }}>
      <Table<InviteItem>
        dataSource={inviteList}
        pagination={false}
        rowKey="userId"
        scroll={{ y: 200 }}
        className={styles.customTable}
      >
        <Column
          title={t('inviteDes8')}
          dataIndex="walletAddress"
          key="walletAddress"
          render={(_: any, record: any) => <Text>{utils.shortAddress(record.walletAddress, 4, 6)}</Text>}
        />
        <Column title={t('inviteDes9')} dataIndex="inviteTime" key="inviteTime" />
      </Table>
      {loading && (
        <div style={{ textAlign: 'center', padding: 16 }}>
          <Spin />
        </div>
      )}
    </div>
  );
};

export default MineInvite;
