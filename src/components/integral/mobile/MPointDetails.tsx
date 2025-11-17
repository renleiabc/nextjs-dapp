'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { DatePicker, Flex, Modal, Space, Spin, Table, Typography } from 'antd';
import Column from 'antd/es/table/Column';
import { Dayjs } from 'dayjs';
import { useTranslations } from 'next-intl';

import IconSmall from '@/components/common/IconSmall';
import { handlePointRecordList } from '@/plugins/request/client/integral';
import { useStyle } from '@/theme/themeConfig';
import { PointRecord } from '@/types';

const { Text } = Typography;
const { RangePicker } = DatePicker;
const PAGE_SIZE = 7;
const MPointDetails = ({ open, hideOpen }: { open: boolean; hideOpen: () => void }) => {
  const { styles } = useStyle();
  const t = useTranslations('integral');
  const [recordList, setRecordList] = useState<PointRecord[]>([]);
  const pageRef = useRef(1);
  const totalRef = useRef<number>(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [searchTime, setSearchTime] = useState<string[]>([]);
  const handleLoadMore = useCallback(async () => {
    console.log(searchTime);
    if (loading || !hasMore) return;
    setLoading(true);
    const res = await handlePointRecordList({
      pageNum: pageRef.current,
      pageSize: PAGE_SIZE,
      startTime: searchTime[0],
      endTime: searchTime[1]
    });
    if (res.code === 200) {
      setRecordList((prev) => {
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
  }, [hasMore, loading, searchTime]);

  const handleRewardTaskListScroll = useCallback(async () => {
    console.log('handleRewardTaskListScroll');
    const container = containerRef.current;
    if (!container || loading || !hasMore) return;
    const { scrollTop, scrollHeight, clientHeight } = container;
    if (scrollTop + clientHeight >= scrollHeight - 10) {
      handleLoadMore();
    }
  }, [handleLoadMore, hasMore, loading]);
  useEffect(() => {
    if (!open) return;
    const init = async () => {
      console.log(searchTime);
      setLoading(true);
      const res = await handlePointRecordList({
        pageNum: 1,
        pageSize: PAGE_SIZE,
        startTime: searchTime[0],
        endTime: searchTime[1]
      });
      setRecordList(res.rows);
      totalRef.current = res.total;
      if (res.rows.length >= res.total) setHasMore(false);
      pageRef.current = 2;
      setLoading(false);
    };
    init();
  }, [open, searchTime]);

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
  const handleHideModal = () => {
    hideOpen();
  };
  const handleRangeChange = (_dates: [Dayjs | null, Dayjs | null] | null, dateStrings: [string, string]) => {
    console.log('🚀 ~ handleGetDate ~ dateString:', dateStrings);
    setSearchTime(() => {
      return dateStrings;
    });
  };
  return (
    <>
      <Modal
        centered
        footer={null}
        open={open}
        maskClosable={false}
        className="custom-modal-task"
        styles={{
          body: {
            height: 400
          }
        }}
        destroyOnClose
        onCancel={handleHideModal}
        title={
          <Flex align="center" vertical wrap>
            <div className="flex w-full items-center">
              <Space className="rectangle-with-triangle bg-[#3f7ffe] px-2 py-0.5" align="center">
                <IconSmall type="icon-details" size={15} />
                <Text className="text-sm !text-white">{t('detail')} </Text>
              </Space>
              <IconSmall type="icon-details1" size={60} className="ml-2" />
            </div>
            <div className="w-full">
              <RangePicker
                style={{ fontWeight: 400, width: '100%', fontSize: 12, marginBottom: 20, marginRight: 0 }}
                size={'middle'}
                prefix={<IconSmall type="icon-calendar" size={15} />}
                suffixIcon={null}
                onChange={handleRangeChange}
                separator={
                  <Text
                    type="secondary"
                    className="!text-xs"
                    style={{ width: 30, display: 'inline-block', textAlign: 'center' }}
                  >
                    {t('to')}
                  </Text>
                }
              />
            </div>
          </Flex>
        }
      >
        <Table<PointRecord>
          dataSource={recordList}
          pagination={false}
          rowKey="id"
          scroll={{ y: 300 }}
          className={styles.customTable}
        >
          <Column title={t('explain')} dataIndex="rewardTaskName" key="rewardTaskName" />
          <Column title={t('time')} dataIndex="createTime" key="createTime" />
          <Column
            title={t('change')}
            dataIndex="points"
            key="points"
            render={(_: any, record: PointRecord) => <Text>+{record.points}</Text>}
          />
        </Table>
        {loading && (
          <div style={{ textAlign: 'center', padding: 16 }}>
            <Spin />
          </div>
        )}
      </Modal>
    </>
  );
};

export default MPointDetails;
