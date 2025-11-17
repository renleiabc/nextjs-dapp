'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import SVGA from 'svgaplayerweb';

interface FullscreenSVGAProps {
  url: string;
  trigger: any; // 用于触发播放（可以是时间戳或唯一标识）
}

export default function FullscreenSVGA({ url, trigger }: FullscreenSVGAProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<SVGA.Player | null>(null);
  const parserRef = useRef<SVGA.Parser | null>(null);
  const queueRef = useRef<string[]>([]);
  const [visible, setVisible] = useState(false);
  const isPlayingRef = useRef(false);

  // 初始化播放器和 parser
  useEffect(() => {
    if (!containerRef.current) return;

    playerRef.current = new SVGA.Player(containerRef.current);
    parserRef.current = new SVGA.Parser();
  }, []);
  // 加入队列并尝试播放
  const tryPlayNext = useCallback(() => {
    if (isPlayingRef.current || queueRef.current.length === 0) return;

    const nextUrl = queueRef.current.shift();
    if (!nextUrl || !playerRef.current || !parserRef.current) return;

    isPlayingRef.current = true;
    setVisible(true);

    parserRef.current.load(
      nextUrl,
      (videoItem) => {
        const player = playerRef.current!;
        player.loops = 1;
        player.setVideoItem(videoItem);
        player.startAnimation();
        player.setContentMode('AspectFill');
        player.onFinished(() => {
          isPlayingRef.current = false;
          setVisible(false);
          tryPlayNext(); // 播下一个
        });
      },
      () => {
        console.error('SVGA load failed:', nextUrl);
        isPlayingRef.current = false;
        setVisible(false);
        tryPlayNext(); // 跳过错误继续
      }
    );
  }, []);

  // 加入队列并尝试播放
  useEffect(() => {
    if (url) {
      queueRef.current.push(url);
      tryPlayNext();
    }
  }, [trigger, url, tryPlayNext]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        display: visible ? 'block' : 'none',
        pointerEvents: 'none',
        zIndex: 9999
      }}
    />
  );
}
