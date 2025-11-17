import React, { useRef, useState } from 'react';
import { PlayCircleOutlined } from '@ant-design/icons';
import { Button } from 'antd';

interface VideoPlayerProps {
  src: string; // 视频 URL 列表
  backgroundImage?: string;
  width?: string;
  height?: number;
  borderRadius?: number;
  loop?: boolean; // 是否循环播放
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src, backgroundImage, width, borderRadius }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  /** 点击视频区域：播放/暂停切换 */
  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(console.warn);
    }
  };

  /** 点击按钮播放（只播放） */
  const handlePlayButton = () => {
    const video = videoRef.current;
    if (video) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(console.warn);
    }
  };
  return (
    <div
      style={{
        width,
        position: 'relative',
        aspectRatio: '250/500',
        overflow: 'hidden',
        borderRadius: borderRadius,
        padding: '10px 10px',
        backgroundImage: `url(${backgroundImage})`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        backgroundSize: '100% 100%'
      }}
    >
      <video
        src={src}
        ref={videoRef}
        onClick={handleTogglePlay}
        muted
        playsInline
        loop
        preload="auto"
        x5-video-player-type="h5"
        x5-video-player-fullscreen=""
        x5-video-orientation="portraint"
        poster="/images/home/mobile/poster.png"
        {...({
          'webkit-playsinline': 'true',
          'x5-playsinline': 'true',
          'x5-video-player-type': 'h5-page',
          'x-webkit-airplay': 'true'
        } as any)} // 👈 类型断言绕过 TS
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          borderRadius: borderRadius,
          objectFit: 'cover', // ✅ 关键属性：让视频铺满容器并裁剪多余部分
          objectPosition: 'center',
          margin: '0 auto',
          padding: 0,
          lineHeight: 0
        }}
      >
        <source src={src} type="video/mp4"></source>
      </video>

      {/* 播放按钮 */}
      {!isPlaying && (
        <Button
          onClick={handlePlayButton}
          type="text"
          icon={<PlayCircleOutlined style={{ fontSize: 50 }} />}
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            border: 'none',
            color: 'white',
            borderRadius: '50%',
            width: 50,
            height: 50,
            fontSize: 20,
            cursor: 'pointer'
          }}
        ></Button>
      )}
    </div>
  );
};

export default VideoPlayer;
