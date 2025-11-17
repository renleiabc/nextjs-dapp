// hooks/useWebSocket.ts
import { useCallback, useEffect } from 'react';

import { WebSocketService } from './WebSocketService';

export function useWebSocket() {
  const ws = WebSocketService.getInstance();

  useEffect(() => {
    ws.connect();
    /*   return () => {
      ws.disconnect(); // 离开页面断开连接
    }; */
  }, [ws]);

  const send = useCallback(
    (msg: any) => {
      ws.send(msg);
    },
    [ws]
  );

  const subscribe = useCallback(
    (topic: string, cb: (data: any) => void) => {
      return ws.subscribe(topic, cb);
    },
    [ws]
  );

  return {
    send,
    subscribe
  };
}
