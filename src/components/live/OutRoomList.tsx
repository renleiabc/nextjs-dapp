'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LoadingOutlined } from '@ant-design/icons';
import { Col, Empty, Flex, Image, Row, Spin } from 'antd';
import { useTranslations } from 'next-intl';
import InfiniteScroll from 'react-infinite-scroll-component';

import livee from '@/assets/images/live/livee.svg';
import { handleLiveList } from '@/plugins/request/client/live';
import utils from '@/plugins/utils';
import { getToken } from '@/store/common';
import { useAppSelector } from '@/store/hooks';
import { LiveInfo } from '@/types';
import LoginTip from '../common/LoginTip';

const OutRoomList = () => {
  const token = useAppSelector(getToken);
  const [first, setFirst] = useState<boolean>(true);
  const [tokenData, setTokenData] = useState<string | null>(null);
  const router = useRouter();
  const lastIdRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [liveList, setLiveList] = useState<LiveInfo[]>([]);
  const [hasMore, setHasMore] = useState<boolean>(false);
  const t = useTranslations('live');
  const tCommon = useTranslations('common');
  const fetchLiveList = async (isRefresh = false) => {
    try {
      const res = await handleLiveList({ pageSize: 10, lastId: isRefresh ? null : lastIdRef.current });
      if (res.code === 200 && res.rows && res.rows.length > 0) {
        setLiveList((prev) => [...(isRefresh ? [] : prev), ...res.rows]);
        lastIdRef.current = res.rows[res.rows.length - 1].id;
        console.log('---OutRoomList---', JSON.stringify(res.rows));
        if (res.rows.length < 10) {
          setHasMore(false);
        } else {
          setHasMore(true);
        }
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!hasMore) return;
    const container = containerRef.current;
    if (!container) return;
    if (container.scrollHeight <= container.clientHeight) {
      fetchLiveList();
    }
  }, [liveList, hasMore]);

  useEffect(() => {
    if (token) {
      setTokenData(token);
      fetchLiveList(true);
    }
    setFirst(false);
  }, [token]);

  if (first) {
    return null;
  }

  if (!tokenData) {
    return (
      <Flex vertical style={{ height: 'calc(100vh - 125px)' }} justify="center" align="center">
        <Empty description={<LoginTip tipText="loginTipLive"></LoginTip>} image={Empty.PRESENTED_IMAGE_SIMPLE} />
      </Flex>
    );
  }

  if (!liveList || liveList.length <= 0) {
    return (
      <Flex
        justify="center"
        align="center"
        style={{ height: 'calc(100vh - 125px)' }}
        onClick={() => {
          // fetchLiveList(true);
        }}
      >
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={tCommon('other.noData')} />
      </Flex>
    );
  }

  return (
    <Row justify={'center'}>
      <Col span={23}>
        <div
          id="scrollableList"
          ref={containerRef}
          style={{
            userSelect: 'none',
            height: 'calc(100vh - 125px)',
            overflow: 'auto'
          }}
        >
          <InfiniteScroll
            dataLength={liveList.length}
            next={() => {
              fetchLiveList();
            }}
            hasMore={hasMore}
            loader={
              <Flex justify="center" align="center" style={{ height: 50 }}>
                <Spin indicator={<LoadingOutlined spin />} size="large" />
              </Flex>
            }
            endMessage={
              <Flex justify="center" align="center" style={{ height: 50 }}>
                <b>{t('t23')}</b>
              </Flex>
            }
            scrollableTarget="scrollableList"
            pullDownToRefresh={false}
            // refreshFunction={() => fetchLiveList(true)}
            // pullDownToRefreshThreshold={50}
            // pullDownToRefreshContent={<h3 style={{ textAlign: 'center' }}>&#8595; Pull down to refresh</h3>}
            // releaseToRefreshContent={<h3 style={{ textAlign: 'center' }}>&#8593; Release to refresh</h3>}
          >
            <div className="grid grid-cols-2 gap-x-5 gap-y-[30px] lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
              {liveList.map((item: LiveInfo, i) => {
                return (
                  <Flex
                    key={i}
                    vertical
                    onClick={() => {
                      router.push(`/live/${item.roomId}`);
                    }}
                    style={{
                      cursor: 'pointer'
                    }}
                  >
                    <Image
                      src={`${utils.heicToJpeg(item.coverUrl)}?imageMogr2/format/webp`}
                      alt=""
                      preview={false}
                      className="aspect-[344/210] rounded-[8px] object-cover"
                      placeholder={
                        <Flex
                          align="center"
                          justify="center"
                          style={{ backgroundColor: '#1e1e1e' }}
                          className="aspect-[344/210] rounded-[8px] object-cover"
                        >
                          <Image alt="." src={livee.src} width={40} height={40}></Image>
                        </Flex>
                      }
                    />
                    <div
                      style={{
                        wordBreak: 'break-all',
                        fontSize: 16,
                        fontWeight: 500,
                        marginTop: 16,
                        lineHeight: 'normal'
                      }}
                    >
                      {item.title}
                    </div>
                    <Flex align="center" style={{ marginTop: 14 }}>
                      <Image
                        alt=""
                        style={{ borderRadius: 15, objectFit: 'cover' }}
                        preview={false}
                        width={30}
                        height={30}
                        src={item.anchorAvatar}
                      />
                      <div className="ml-[10px]" style={{ fontSize: 12, lineHeight: 'normal' }}>
                        {item.anchorName}
                      </div>
                    </Flex>
                  </Flex>
                );
              })}
            </div>
          </InfiniteScroll>
        </div>
      </Col>
    </Row>
  );
};
export default OutRoomList;
