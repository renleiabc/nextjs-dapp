'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Avatar, Flex, Tooltip, Typography } from 'antd';

import utils from '@/plugins/utils';
import { FanInfo } from '@/types';

interface UserFastMarqueeProps {
  fanInfos: FanInfo[];
  speed?: number; // px/s
  direction?: 'left' | 'right';
  height?: number;
}
const { Text } = Typography;
const MobileFastMarquee: React.FC<UserFastMarqueeProps> = ({ fanInfos, speed = 50, direction = 'left' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const [paused, setPaused] = useState(false);

  // 无限循环：重复两遍内容
  const repeatedFanInfos = useMemo(() => [...fanInfos, ...fanInfos], [fanInfos]);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    let frameId: number;
    let lastTime = performance.now();
    const step = (now: number) => {
      const delta = now - lastTime;
      lastTime = now;

      if (!paused) {
        const contentWidth = content.scrollWidth / 2;
        const distance = (speed * delta) / 1000;

        if (direction === 'left') {
          offsetRef.current -= distance;
          if (offsetRef.current <= -contentWidth) {
            offsetRef.current += contentWidth; // 平滑回滚，不重置
          }
        } else {
          offsetRef.current += distance;
          if (offsetRef.current >= contentWidth) {
            offsetRef.current -= contentWidth;
          }
        }

        content.style.transform = `translateX(${offsetRef.current}px)`;
      }

      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [speed, direction, paused]);

  const handleMouseEnter = useCallback(() => setPaused(true), []);
  const handleMouseLeave = useCallback(() => setPaused(false), []);
  const handleOpenPersonal = (url: string) => {
    if (url) {
      window.open(url);
    }
  };
  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        overflow: 'hidden',
        width: '100%',
        whiteSpace: 'nowrap',
        cursor: 'pointer',
        position: 'relative'
      }}
    >
      <div
        ref={contentRef}
        style={{
          display: 'inline-flex',
          willChange: 'transform'
        }}
      >
        {repeatedFanInfos.map((item, idx) => (
          <Link
            href={`/personal/${item.id}`}
            key={idx}
            style={{
              display: 'inline-block',
              marginRight: 20,
              padding: '10px 15px',
              fontWeight: 'bold',
              userSelect: 'none',
              border: '1px solid #3F7FFE',
              borderRadius: 60,
              cursor: 'pointer',
              margin: '10px'
            }}
          >
            <Flex align="center" gap={5}>
              <Avatar src={`${item.avatarUrl}?imageMogr2/format/webp/quality/60`} alt="logo" size={30} />
              <Flex vertical align="start">
                <Flex align="center">
                  <Tooltip title={item.nickname}>
                    <Text ellipsis style={{ width: 120, textAlign: 'left' }}>
                      {item.nickname}
                    </Text>
                  </Tooltip>
                  {item.oauthInfos
                    ? item.oauthInfos.map((ele, index) => {
                        return (
                          <div
                            style={{ padding: 0 }}
                            key={index}
                            onClick={(e) => {
                              e.preventDefault();
                              handleOpenPersonal(ele.url);
                            }}
                          >
                            <Avatar
                              src={`images/verify/${ele.type === 'twitter' ? 'x' : ele.type}.png`}
                              alt={`${ele.type}-${index}`}
                              size={20}
                              shape="square"
                            />
                          </div>
                        );
                      })
                    : ''}
                </Flex>
                <Flex align="center" gap={5}>
                  <Text type="secondary">Fans:</Text>
                  <Text type="secondary">{utils.formatNumber(item.followerCount)}</Text>
                </Flex>
              </Flex>
            </Flex>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default React.memo(MobileFastMarquee);
