import { useEffect } from 'react';

import emitter from './eventBus';

/**
 * 监听某个事件，组件卸载时自动清理
 * @param eventName 事件名
 * @param callback 事件回调
 */
export function useEmitter(eventName: string, callback: (data: any) => void) {
  useEffect(() => {
    const subscription = emitter.addListener(eventName, callback);

    return () => {
      subscription.remove();
    };
  }, [eventName, callback]);
}
