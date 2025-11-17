export function generateMockKLineData(interval: string) {
  const data = [];
  let timestamp = Date.now();
  let open = 100;
  let intervalMs;

  switch (interval) {
    case '1m':
      intervalMs = 60 * 1000;
      break;
    case '5m':
      intervalMs = 5 * 60 * 1000;
      break;
    case '15m':
      intervalMs = 15 * 60 * 1000;
      break;
    case '1h':
      intervalMs = 60 * 60 * 1000;
      break;
    case '4h':
      intervalMs = 4 * 60 * 60 * 1000;
      break;
    case '1d':
      intervalMs = 24 * 60 * 60 * 1000;
      break;
    case '1w':
      intervalMs = 7 * 24 * 60 * 60 * 1000;
      break;
    default:
      intervalMs = 24 * 60 * 60 * 1000;
  }
  for (let i = 0; i < 200; i++) {
    const close = open + (Math.random() * 10 - 5);
    const high = Math.max(open, close) + Math.random() * 3;
    const low = Math.min(open, close) - Math.random() * 3;
    const volume = Math.floor(Math.random() * 1000) + 500;
    data.push({
      timestamp,
      open,
      high,
      low,
      close,
      volume
    });

    timestamp -= intervalMs; // 向过去时间生成数据
    open = close;
  }

  // 按时间升序排序
  return data.reverse();
}

export function generateMoreMockKLineData(beforeTime: any, interval: any) {
  const data = [];
  let timestamp = beforeTime;
  let open = 100;
  let intervalMs;

  switch (interval) {
    case '1m':
      intervalMs = 60 * 1000;
      break;
    case '5m':
      intervalMs = 5 * 60 * 1000;
      break;
    case '15m':
      intervalMs = 15 * 60 * 1000;
      break;
    case '1h':
      intervalMs = 60 * 60 * 1000;
      break;
    case '4h':
      intervalMs = 4 * 60 * 60 * 1000;
      break;
    case '1d':
      intervalMs = 24 * 60 * 60 * 1000;
      break;
    case '1w':
      intervalMs = 7 * 24 * 60 * 60 * 1000;
      break;
    default:
      intervalMs = 24 * 60 * 60 * 1000;
  }
  for (let i = 0; i < 50; i++) {
    const close = open + (Math.random() * 10 - 5);
    const high = Math.max(open, close) + Math.random() * 3;
    const low = Math.min(open, close) - Math.random() * 3;
    const volume = Math.floor(Math.random() * 1000) + 500;
    data.push({
      timestamp,
      open,
      high,
      low,
      close,
      volume
    });

    timestamp -= intervalMs; // 向过去时间生成数据
    open = close;
  }
  // 按时间升序排序
  return data.reverse();
}
