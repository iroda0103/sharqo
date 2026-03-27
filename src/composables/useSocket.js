import { ref } from 'vue';
import { io } from 'socket.io-client';

let socketInstance = null;
let listenerCount = 0; // track how many components are using the socket

/**
 * Singleton Socket.io composable.
 * Fixed: emit queues events until connected; no duplicate meta-listeners.
 */
export const useSocket = () => {
  const isConnected = ref(false);
  const error = ref(null);

  // Create socket only once
  if (!socketInstance) {
    // Determine socket server URL:
    //   VITE_SOCKET_URL env var takes priority (set this for production/mobile).
    //   Falls back to window.location.origin which works when Vite proxy is active.
    const socketUrl = import.meta.env.VITE_SOCKET_URL || window.location.origin;

    socketInstance = io(socketUrl, {
      // Prefer polling first — more reliable on mobile/firewalls, then upgrade
      transports: ['polling', 'websocket'],
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      timeout: 10000,
    });

    // Attach meta-listeners ONCE on the instance
    socketInstance.on('connect', () => {
      console.log('🔌 Socket connected:', socketInstance.id);
    });

    socketInstance.on('disconnect', (reason) => {
      console.log('🔌 Socket disconnected:', reason);
    });

    socketInstance.on('connect_error', (err) => {
      console.error('Socket connection error:', err.message);
    });
  }

  const socket = socketInstance;

  // Keep reactive isConnected in sync
  const syncConnected = () => { isConnected.value = socket.connected; };
  socket.on('connect', syncConnected);
  socket.on('disconnect', syncConnected);
  syncConnected(); // set initial value

  /**
   * Emit an event. If not yet connected, wait for connection then emit.
   * This prevents the "event lost before connect" bug.
   */
  const emit = (event, data) => {
    if (socket.connected) {
      socket.emit(event, data);
    } else {
      console.warn(`Socket not connected yet. Queuing: ${event}`);
      // Wait for the next connect event, then send
      socket.once('connect', () => {
        console.log(`📤 Sending queued event: ${event}`);
        socket.emit(event, data);
      });
    }
  };

  /** Register an event listener */
  const on = (event, callback) => {
    socket.on(event, callback);
  };

  /** Remove a specific listener */
  const off = (event, callback) => {
    socket.off(event, callback);
    // Also clean up the sync listeners when nothing is using the socket
    socket.off('connect', syncConnected);
    socket.off('disconnect', syncConnected);
  };

  /** Force-reconnect (useful for retry button) */
  const reconnect = () => {
    if (!socket.connected) {
      socket.connect();
    }
  };

  /** Full disconnect — call only on app exit */
  const disconnect = () => {
    if (socketInstance) {
      socketInstance.disconnect();
      socketInstance = null;
    }
  };

  return { socket, isConnected, error, emit, on, off, reconnect, disconnect };
};
