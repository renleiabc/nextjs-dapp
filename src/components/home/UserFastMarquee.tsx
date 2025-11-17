'use client';

import { memo } from 'react';
import { Avatar, Button, Flex, Space, Tooltip, Typography } from 'antd';
import Marquee from 'react-fast-marquee';

import utils from '@/plugins/utils';
import { FanInfo } from '@/types';

const { Text } = Typography;
const UserFastMarquee = ({
  direction,
  speed,
  fanInfos
}: {
  direction: 'left' | 'right' | 'up' | 'down';
  speed: number;
  fanInfos: FanInfo[];
}) => {
  console.log('🚀 ~ UserFastMarquee ~ fanInfos:', fanInfos);
  const handleOpenPersonal = (url: string) => {
    if (url) {
      window.open(url);
    }
  };
  return (
    <div className="mt-5 mb-5">
      {fanInfos.length ? (
        <Marquee pauseOnHover={true} autoFill speed={speed} direction={direction}>
          {fanInfos.map((item: FanInfo) => {
            return (
              <Button
                className="mx-2"
                type="text"
                href={`/personal/${item.id}`}
                style={{ border: '1px solid #3F7FFE', borderRadius: 60, padding: '40px 20px' }}
                key={item.id}
              >
                <Space direction="horizontal" align="center" size={20}>
                  <Avatar src={`${item.avatarUrl}?imageMogr2/format/webp/quality/60`} alt="logo" size={50} />
                  <Space direction="vertical" align="start">
                    <Space size={10}>
                      <Tooltip title={item.nickname}>
                        <Text ellipsis style={{ width: 120, textAlign: 'left' }}>
                          {item.nickname}
                        </Text>
                      </Tooltip>
                      {item.oauthInfos
                        ? item.oauthInfos.map((ele, index) => {
                            return (
                              <Button
                                style={{ padding: 0 }}
                                type="text"
                                key={index}
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleOpenPersonal(ele.url);
                                }}
                              >
                                <Avatar
                                  src={`images/verify/${ele.type === 'twitter' ? 'x' : ele.type}.png`}
                                  alt={`${ele.type}-${index}`}
                                  size={24}
                                  shape="square"
                                />
                              </Button>
                            );
                          })
                        : ''}
                    </Space>
                    <Flex align="center" gap={5}>
                      <Text type="secondary">Fans:</Text>
                      <Text type="secondary">{utils.formatNumber(item.followerCount)}</Text>
                    </Flex>
                  </Space>
                </Space>
              </Button>
            );
          })}
        </Marquee>
      ) : (
        ''
      )}
    </div>
  );
};

export default memo(UserFastMarquee);
