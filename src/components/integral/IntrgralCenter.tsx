'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Button, Card, Flex, Image, Skeleton, Space, Typography } from 'antd';
import { useTranslations } from 'next-intl';

import { handleListWithTaskCount } from '@/plugins/request/client/api';
import { useTheme } from '@/theme/ThemeContext';
import { TaskCount } from '@/types';
import IconSmall from '../common/IconSmall';

const { Text } = Typography;
const TaskCenter = () => {
  const { themeMode } = useTheme();
  const t = useTranslations('integral');
  const [taskCountList, setTaskCountList] = useState<TaskCount[]>([]);
  const [total, setTotal] = useState(0);
  const handleCallback = useCallback(async () => {
    const res = await handleListWithTaskCount();
    if (res.code === 200) {
      setTaskCountList(res.data.rows);
      setTotal(res.data.total);
    }
  }, []);
  useEffect(() => {
    handleCallback();
  }, [handleCallback]);
  return (
    <div>
      <Flex align="center" className="mb-5">
        <Space className="rectangle-with-triangle bg-[#3f7ffe] px-2 py-0.5" align="center">
          <IconSmall type="icon-task" size={15} />
          <Text className="text-sm !text-white">
            {t('task')} ({total})
          </Text>
        </Space>
        <IconSmall type="icon-details1" size={60} className="ml-2" />
      </Flex>
      <Flex
        className={`${themeMode === 'dark' ? 'ant-box-scroll-dark' : 'ant-box-scroll-light'}`}
        wrap
        justify="space-between"
      >
        {taskCountList.length ? (
          taskCountList.map((item) => (
            <Card style={{ border: 'none' }} className="task-card mb-5!" key={item.id}>
              <Flex
                style={{ padding: '16px', height: '110px', width: '100%', textAlign: 'left' }}
                align="flex-start"
                vertical
              >
                <Flex justify="space-between" align="center" style={{ width: '100%' }}>
                  <Text className="mb-1!">{item.groupName} </Text>
                  {/*  <Image
                      src={`/images/task/${themeMode}/task-${item.id}.png`}
                      alt="icon"
                      preview={false}
                      width={60}
                      height={60}
                    /> */}
                  <Flex align="center" className="mb-auto!">
                    <Text type={item.completedTaskCount > 0 ? undefined : 'secondary'}>{item.completedTaskCount}</Text>
                    <Text type="secondary">/</Text>
                    <Text type="secondary">{item.taskCount}</Text>
                  </Flex>
                </Flex>
                <Flex align="flex-end" justify="space-between" style={{ width: '100%' }}>
                  <Image
                    src={`/images/task/${themeMode}/task-${item.id}.png`}
                    alt="icon"
                    preview={false}
                    width={60}
                    height={60}
                  />
                  <Link href={`/integral/${item.id}`}>
                    <Button style={{ borderRadius: 18, padding: '2px 10px' }}>
                      <Image src="/images/integral.png" alt="integral" preview={false} width={14} height={14} />
                      <Text type="secondary" className="text-xs!">
                        {t('inviteDes12')}
                      </Text>
                    </Button>
                  </Link>
                </Flex>
              </Flex>
            </Card>
          ))
        ) : (
          <Skeleton active />
        )}
      </Flex>
    </div>
  );
};

export default TaskCenter;
