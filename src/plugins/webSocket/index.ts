import { useEffect, useRef } from 'react';
import ReconnectingWebSocket from 'reconnecting-websocket';

import utils from '../utils';

const options = {
  maxRetries: 10, // 最大重试次数
  reconnectInterval: 2000 // 重试间隔（ms）
};
export const useWebSocket = () => {
  const url = utils.websocketUrl();
  const wsRef = useRef<ReconnectingWebSocket | null>(null);
  // const [userId, setUserId] = useState('guest');
  useEffect(() => {
    if (!url || typeof window === 'undefined') return;
    const ws = new ReconnectingWebSocket(`${url}/guest`, [], options);
    wsRef.current = ws as ReconnectingWebSocket;
    ws.addEventListener('open', () => {
      console.log('Connected');
    });
    return () => {
      ws.close();
    };
  }, [url]);
  return wsRef.current;
};
