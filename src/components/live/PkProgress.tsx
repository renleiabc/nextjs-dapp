import React, { useEffect, useMemo, useRef, useState } from 'react';

interface PkProgressProps {
  startTime: number;
  currentTime: number;
  duration: number;
  anchorA: {
    name: string;
    avatarId: string;
    score: number;
  };
  anchorB: {
    name: string;
    avatarId: string;
    score: number;
  };
  pkKillUserId: number | null;
  anchorId: string;
  gridStyle?: React.CSSProperties;
}
// 定义PK状态枚举
enum PKEnumStatus {
  START = 'pk_start',
  VICTORY = 'pk_victory',
  DEFEAT = 'pk_defeat',
  DRAW = 'pk_draw'
}

const PkProgress: React.FC<PkProgressProps> = ({
  startTime,
  currentTime,
  duration,
  anchorA,
  anchorB,
  anchorId,
  pkKillUserId,
  gridStyle
}) => {
  const [remaining, setRemaining] = useState(duration);
  const [scoreA, setScoreA] = useState(anchorA.score || 0);
  const [scoreB, setScoreB] = useState(anchorB.score || 0);
  const [pkStatus, setPkStatus] = useState<PKEnumStatus | ''>(PKEnumStatus.START);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const statusTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  useEffect(() => {
    // 清除之前的定时器（双重保险）
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (statusTimeoutRef.current) {
      clearTimeout(statusTimeoutRef.current);
      statusTimeoutRef.current = null;
    }
    // 检查必要参数
    if (startTime === undefined || duration <= 0) return;

    // 计算初始时间差
    const calculateInitialTime = () => {
      const endTime = startTime + duration;
      const timeLeft = endTime - currentTime;
      return timeLeft;
    };

    const initialTimeLeft = calculateInitialTime();
    const initialSeconds = Math.max(0, Math.floor(initialTimeLeft / 1000));
    setRemaining(initialSeconds);

    // 如果时间已结束，不启动定时器
    if (initialTimeLeft <= 0) {
      // console.log('时间已结束，不启动定时器');
      return;
    }

    // 启动定时器
    timerRef.current = setInterval(() => {
      const now = Date.now();
      const endTime = startTime + duration;
      const timeLeft = endTime - now;
      const secondsLeft = Math.max(0, Math.floor(timeLeft / 1000));
      const scoreA = anchorA.score || 0;
      const scoreB = anchorB.score || 0;
      // console.log('定时器计算:', { startTime, duration, endTime, now, timeLeft, secondsLeft });
      setRemaining(secondsLeft);
      // 时间结束时清理
      if (timeLeft <= 0) {
        // 确定PK状态
        if (scoreA > scoreB) {
          setPkStatus(PKEnumStatus.VICTORY);
        } else if (scoreA < scoreB) {
          setPkStatus(PKEnumStatus.DEFEAT);
        } else {
          setPkStatus(PKEnumStatus.DRAW);
        }
        console.log('确定PK状态', { scoreA, scoreB });
        setRemaining(0);
        // 统一使用ref存储timeout，确保能正确清除
        statusTimeoutRef.current = setTimeout(() => {
          setPkStatus('');
          if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
          }
        }, 5000);

        console.log('时间结束，清除定时器');
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
          setPkStatus(PKEnumStatus.START);
        }
      }
    }, 1000);

    //等待5秒后结束PK开始图片
    setTimeout(() => {
      setPkStatus('');
    }, 3000);

    // 组件卸载时清理
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (statusTimeoutRef.current) {
        clearTimeout(statusTimeoutRef.current);
        statusTimeoutRef.current = null;
      }
    };
  }, [startTime, duration, currentTime, anchorA.score, anchorB.score]);

  useEffect(() => {
    setScoreA(anchorA.score);
    setScoreB(anchorB.score);
    console.log('初始计算score:', anchorA.score, anchorB.score);
  }, [anchorA.score, anchorB.score]);

  // 使用 useMemo 计算百分比，避免重复计算
  const percentages = useMemo(() => {
    const minPercent = 30; // 最小显示百分比
    const totalScore = (anchorA.score || 0) + (anchorB.score || 0);
    let percentA = 0;
    let percentB = 0;

    if (totalScore > 0) {
      // 计算原始百分比
      percentA = ((anchorA.score || 0) / totalScore) * 100;
      percentB = 100 - percentA;

      // 确保最小百分比显示
      if (percentA < minPercent) {
        percentA = minPercent;
        percentB = 100 - percentA;
      }
      if (percentB < minPercent) {
        percentB = minPercent;
        percentA = 100 - percentB;
      }
    } else {
      // 总分等于0时，默认各占50%
      percentA = 50;
      percentB = 50;
    }

    console.log('优化后计算percentages:', { percentA, percentB });
    return { percentA, percentB };
  }, [anchorA.score, anchorB.score]);

  // 格式化剩余时间为 "MM:SS" 格式
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    if (!pkKillUserId) {
      setPkStatus(PKEnumStatus.START);
      return;
    }
    console.log('pkKillUserId', pkKillUserId);
    let scoreA = anchorA.score || 0;
    let scoreB = anchorB.score || 0;

    if (String(pkKillUserId) === anchorA.avatarId) {
      console.log('pkKillUserId', pkKillUserId, anchorA.avatarId);
      scoreA = 0;
    }
    if (String(pkKillUserId) === anchorB.avatarId) {
      scoreB = 0;
      console.log('pkKillUserId', pkKillUserId, anchorB.avatarId);
    }
    if (scoreA < scoreB) {
      setPkStatus(PKEnumStatus.DEFEAT);
    } else if (scoreA > scoreB) {
      setPkStatus(PKEnumStatus.VICTORY);
    } else {
      setPkStatus(PKEnumStatus.DRAW);
    }
  }, [pkKillUserId, anchorA, anchorB, anchorId]);

  const { percentA, percentB } = percentages;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 999,
        pointerEvents: 'none',
        aspectRatio: '159/94',
        display: 'grid',
        flex: 3,
        width: '100%',
        height: '100%',
        flexDirection: 'column',
        flexShrink: 0
      }}
    >
      <div
        style={{
          display: 'grid',
          justifyContent: 'center',
          alignContent: 'center',
          gap: 0,
          ...gridStyle
        }}
      >
        {/* 进度条 */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            height: 20,
            flexShrink: 0,
            position: 'relative',
            alignItems: 'center',
            width: '100%'
          }}
        >
          <div
            style={{
              width: `${percentA}%`,
              backgroundColor: '#3F7FFE',
              height: 20,
              borderRight: '1.5px solid rgba(255,255,255,0.5)',
              flexShrink: 0,
              boxSizing: 'border-box'
            }}
          />
          {/* 左侧分数 */}
          <div
            style={{
              fontSize: 14,
              fontFamily: 'DIN Alternate',
              fontWeight: 700,
              color: '#fff',
              whiteSpace: 'nowrap',
              position: 'absolute',
              left: 0,
              minWidth: '30%',
              paddingLeft: 5
            }}
          >
            {scoreA || 0} C
          </div>
          <div
            style={{
              width: `${percentB}%`,
              backgroundColor: '#FE3F3F',
              height: 20,
              borderLeft: '1.5px solid rgba(255,255,255,0.5)',
              flexShrink: 0,
              boxSizing: 'border-box'
            }}
          />
          {/* 右侧分数 */}
          <div
            style={{
              fontSize: 14,
              color: '#fff',
              fontFamily: 'DIN Alternate',
              fontWeight: 700,
              whiteSpace: 'nowrap',
              position: 'absolute',
              right: 0,
              textAlign: 'right',
              minWidth: '30%',
              paddingRight: 5,
              zIndex: 1
            }}
          >
            {scoreB || 0} C
          </div>
        </div>
        <div
          style={{
            display: 'grid',
            justifyContent: 'center',
            alignItems: 'top',
            flexShrink: 0,
            position: 'absolute',
            top: '0%',
            left: '50%',
            transform: 'translate(-50%,0%)',
            zIndex: 1000,
            marginTop: '20px',
            width: '100%',
            height: 'auto'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundImage: 'url(/images/live/battle_bg.svg)',
              backgroundPosition: 'center',
              backgroundSize: 'contain',
              backgroundRepeat: 'no-repeat',
              fill: 'rgba(30, 27, 56, 0.39)',
              width: 118,
              height: 34,
              flexShrink: 0
            }}
          >
            <div
              style={{
                width: '23.997px',
                height: '14.179px',
                backgroundImage: 'url(/images/live/battle_pkfont.svg)',
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                flexShrink: 0
              }}
            />
            <div
              style={{
                color: '#FFF',
                textAlign: 'center',
                fontFamily: 'PingFang SC',
                fontSize: 16,
                paddingLeft: 8,
                fontWeight: 400,
                lineHeight: 26
              }}
            >
              {formatTime(remaining)}
            </div>
          </div>
        </div>
        {pkStatus && (
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              zIndex: 1000,
              width: 280,
              height: 230,
              transform: 'translate(-50%,-50%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <div
              style={{
                backgroundImage: `url(/images/live/${pkStatus}.png)`,
                backgroundPosition: 'center',
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                fill: 'rgba(30, 27, 56, 0.39)',
                width: '100%',
                height: '100%',
                flexShrink: 0,
                transform: 'scale(0.8)',
                transition: 'all 0.3s ease-out'
              }}
              className="pk-result-animation"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default PkProgress;
