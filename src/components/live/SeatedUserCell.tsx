'use client';

import { Flex, Image } from 'antd';

interface SeatedUserCardProps {
  anchorId: string;
  userId: string;
  Seat: any;
  volume: number; // 新增声音大小，0~100
}

export default function SeatedUserCell({ Seat, volume, userId, anchorId }: SeatedUserCardProps) {
  // 映射音量到缩放和透明度，数值范围可调
  const scaleOuter1 = 1 + (volume / 100) * 0.2;
  const scaleOuter2 = 1 + (volume / 100) * 0.4;
  const opacityOuter1 = 0.3 + (volume / 100) * 0.5;
  const opacityOuter2 = 0.15 + (volume / 100) * 0.35;
  return (
    <Flex justify="center" align="center" style={{ position: 'absolute', width: '100%', height: '100%', top: 0 }}>
      {Seat.isVideo || anchorId === Seat.userId ? null : (
        <div
          style={{
            height: 80,
            width: 80,
            position: 'absolute',
            borderRadius: '50%',
            border: '1px solid rgba(255, 255, 255, 0.5)',
            padding: 8,
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${scaleOuter2})`,
            opacity: opacityOuter2,
            transition: 'transform 0.15s ease-out, opacity 0.15s ease-out'
          }}
        />
      )}
      {Seat.isVideo || anchorId === Seat.userId ? null : (
        <div
          style={{
            width: 60,
            height: 60,
            position: 'absolute',
            borderRadius: '50%',
            border: '1px solid rgba(255, 255, 255, 0.5)',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${scaleOuter1})`,
            opacity: opacityOuter1,
            transition: 'transform 0.15s ease-out, opacity 0.15s ease-out'
          }}
        />
      )}
      {Seat.isVideo ? null : (
        <Image
          alt="avatar"
          preview={false}
          src={Seat.avatarUrl}
          style={{
            width: 40,
            height: 40,
            objectFit: 'cover',
            borderRadius: '50%'
          }}
        />
      )}
      {userId === Seat.userId || !Seat.userName ? null : (
        <Flex
          align="center"
          justify="center"
          style={{
            position: 'absolute',
            bottom: 20,
            left: 20,
            padding: '0 8px',
            minHeight: 30,
            height: 'auto',
            borderRadius: 15,
            background: 'rgba(22, 22, 22, 0.30)'
          }}
        >
          <p>{Seat.userName}</p>
        </Flex>
      )}
    </Flex>
  );
}
