import React, { useRef } from 'react';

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

  // 当视频加载完毕后自动播放
  const handleCanPlay = () => {
    const video = videoRef.current;
    if (video) {
      video.play().catch((err) => {
        console.warn('视频自动播放被阻止：', err);
      });
    }
  };
  return (
    <div
      style={{
        width,
        aspectRatio: '250/500',
        overflow: 'hidden',
        borderRadius: borderRadius,
        padding: '6px 10px',
        backgroundImage: `url(${backgroundImage})`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        backgroundSize: '100% 100%'
      }}
    >
      <video
        src={src}
        ref={videoRef}
        /*  autoPlay */
        muted
        playsInline
        loop
        preload="auto"
        x5-playsinline="true"
        onCanPlay={handleCanPlay} // ✅ 关键：资源可播放时触发播放
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          borderRadius: borderRadius,
          objectFit: 'cover', // ✅ 关键属性：让视频铺满容器并裁剪多余部分
          objectPosition: 'center',
          margin: 0,
          padding: 0,
          lineHeight: 0
        }}
      />
      {/*    <div style={{ marginTop: 10 }}>
        <button onClick={togglePlay}>{isPlaying ? '暂停' : '播放'}</button>
        <span style={{ marginLeft: 10 }}>
          视频 {currentIndex + 1} / {videoList.length} - {progress.toFixed(0)}%
        </span>
      </div> */}
    </div>
  );
};

export default VideoPlayer;
