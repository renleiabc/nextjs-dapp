let disconnectWallet: (() => void) | null = null;

export function setDisconnectWallet(fn: () => void) {
  disconnectWallet = fn;
}

export function disconnect() {
  if (disconnectWallet) {
    disconnectWallet();
  }
}
