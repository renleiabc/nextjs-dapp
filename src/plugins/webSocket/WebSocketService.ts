import ReconnectingWebSocket from 'reconnecting-websocket';

import utils from '../utils';

const options = {
  maxRetries: 10, // 最大重试次数
  reconnectInterval: 2000 // 重试间隔（ms）
};
export class WebSocketService {
  private static instance: WebSocketService;
  private ws: ReconnectingWebSocket | null = null;
  private topicListeners = new Map<string, Set<(data: any) => void>>();

  private constructor() {}

  public static getInstance() {
    if (!WebSocketService.instance) {
      WebSocketService.instance = new WebSocketService();
    }
    return WebSocketService.instance;
  }

  connect() {
    if (this.ws) return;
    this.ws = new ReconnectingWebSocket(`${utils.websocketUrl()}/guest`, [], options);
    this.ws.addEventListener('open', () => {
      //console.log('🚀 ~ WebSocketService ~ this.ws.addEventListener ~ e:', e);
      console.log('[WebSocket] 已连接');
    });
    this.ws.addEventListener('message', (e) => {
      console.log('🚀 ~ WebSocketService ~ this.ws.addEventListener ~ e:', e.data);
      //  console.log('🚀 ~ WebSocketService ~ this.ws.addEventListener ~ e:', e.data);
      if (typeof e.data === 'string' && e.data.trim().toLowerCase() === 'ping') {
        // This porject pings once every 45 seconds
        this.send({
          type: 'HEARTBEAT',
          content: 'pong',
          timestamp: Date.now()
        });
        return;
      }

      try {
        const msg = JSON.parse(e.data);
        const topic = msg.topic;
        if (topic && this.topicListeners.has(topic)) {
          this.topicListeners.get(topic)!.forEach((cb) => cb(msg));
        }
      } catch (e: any) {
        console.error('[WebSocket] 消息解析失败:', e.data);
      }
    });

    this.ws.addEventListener('close', () => {
      console.log('[WebSocket] 已断开');
    });
  }

  subscribe(topic: string, callback: (data: any) => void): () => void {
    // console.log('[WebSocket] 订阅 topic:', topic);
    if (!this.topicListeners.has(topic)) {
      this.topicListeners.set(topic, new Set());
    }
    this.topicListeners.get(topic)!.add(callback);
    return () => {
      const set = this.topicListeners.get(topic);
      if (set) {
        set.delete(callback);
        if (set.size === 0) {
          this.topicListeners.delete(topic);
        }
      }
    };
  }

  send(msg: object) {
    this.ws?.send(JSON.stringify(msg));
  }
  disconnect() {
    if (this.ws) {
      console.log('[WebSocket] 主动断开连接');
      this.ws.close();
      this.ws = null;
    }
  }
}
