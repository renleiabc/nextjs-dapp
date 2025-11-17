declare module 'fbemitter' {
  export class EventEmitter {
    addListener(eventType: string, listener: (data: any) => void): { remove: () => void };
    emit(eventType: string, data?: any): void;
    removeAllListeners(eventType?: string): void;
  }
}
