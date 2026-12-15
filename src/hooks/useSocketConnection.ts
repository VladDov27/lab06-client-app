import { useEffect } from 'react';
import { socket } from '../services/socket';

export function useSocketConnection() {
  useEffect(() => {
    socket.connect();
    return () => {
      socket.disconnect();
    };
  }, []);
}
