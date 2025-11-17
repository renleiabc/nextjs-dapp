import React from 'react';
import Link from 'next/link';
import { Flex, Image } from 'antd';
import { useTranslations } from 'next-intl';

interface LinkRoomLiveProps {
  roomId: string | number;
  fromShare?: boolean;
}

const LiveRoomLink: React.FC<LinkRoomLiveProps> = ({ roomId, fromShare = false }) => {
  const t = useTranslations('live');
  console.log('LiveRoomLink', roomId);
  return (
    <Link href={`/live/${roomId}?fromShare=${fromShare}`} prefetch={false} style={{ position: 'absolute' }}>
      <Flex
        justify="center"
        align="center"
        style={{
          height: 68,
          padding: '0 30px',
          borderRadius: 34,
          border: '1px solid #FFF',
          backgroundColor: 'rgba(255, 255, 255, 0.15)'
        }}
      >
        <Image
          src="/images/live/live.gif"
          preview={false}
          alt="live"
          style={{ marginRight: 8, width: 32, height: 32 }}
        />
        <div
          style={{
            fontSize: 20,
            color: '#fff',
            textShadow: '1px 1px 3px #00000080'
          }}
        >
          {t('t4')}
        </div>
      </Flex>
    </Link>
  );
};

export default LiveRoomLink;
