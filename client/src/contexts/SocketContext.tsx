import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import io, { Socket } from 'socket.io-client';
import { adminApi } from '@/lib/api';

export interface DeviceInfo {
  ipAddress: string;
  browser: string;
  os: string;
  device: string;
  country: string;
  city: string;
  userAgent: string;
}

export interface VisitorData {
  [key: string]: any;
}

export interface DataCard {
  title: string;
  page: string;
  icon: string;
  timestamp: string;
  data: VisitorData;
}

export interface Visitor {
  sessionId: string;
  name?: string;
  phone?: string;
  deviceInfo: DeviceInfo;
  formData: VisitorData;
  currentPage: string;
  history: Array<{ page: string; timestamp: Date | string }>;
  isActive: boolean;
  lastActivity: Date | string;
  createdAt: Date | string;
  lastUpdated: Date | string;
  unread?: boolean;
  starred?: boolean;
  badge?: 'new' | 'active' | 'completed';
  status?: 'active' | 'typing' | 'waiting' | 'idle';
}

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  visitors: Visitor[];
  selectedVisitor: Visitor | null;
  selectVisitor: (visitor: Visitor | null) => void;
  redirectVisitor: (sessionId: string, targetPage: string) => void;
  deleteVisitor: (sessionId: string) => void;
  getVisitorStats: () => {
    total: number;
    online: number;
    withData: number;
    completed: number;
  };
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [selectedVisitor, setSelectedVisitor] = useState<Visitor | null>(null);

  const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://72.62.183.244:3000';

  useEffect(() => {
    // Load visitors from API
    const loadVisitors = async () => {
      try {
        const data = await adminApi.getAllVisitors(1, 100);
        const sortedVisitors = data.visitors.sort((a, b) => {
          if (a.isActive !== b.isActive) {
            return a.isActive ? -1 : 1;
          }
          return new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime();
        });
        setVisitors(sortedVisitors as any);
      } catch (error) {
        console.error('Error loading visitors:', error);
      }
    };
    loadVisitors();

    const newSocket = io(backendUrl, {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
      transports: ['websocket', 'polling'],
    });

    newSocket.on('connect', () => {
      console.log('✅ متصل بـ Backend');
      setIsConnected(true);
      newSocket.emit('admin:join', { adminId: 'admin-' + Date.now() });
    });

    newSocket.on('error', (error) => {
      console.error('Socket error:', error);
    });

    newSocket.on('disconnect', () => {
      console.log('❌ قطع الاتصال بـ Backend');
      setIsConnected(false);
    });

    newSocket.on('admin:visitors-list', (data: Visitor[]) => {
      const sortedVisitors = data.sort((a, b) => {
        if (a.isActive !== b.isActive) {
          return a.isActive ? -1 : 1;
        }
        return new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime();
      });
      setVisitors(sortedVisitors);
    });

    newSocket.on('admin:new-visitor', (visitor: Visitor) => {
      setVisitors((prev) => {
        const updated = [visitor, ...prev];
        return updated.sort((a, b) => {
          if (a.isActive !== b.isActive) {
            return a.isActive ? -1 : 1;
          }
          return new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime();
        });
      });
    });

    newSocket.on('admin:visitor-updated', (visitor: Visitor) => {
      setVisitors((prev) => {
        const updated = prev.map((v) => (v.sessionId === visitor.sessionId ? visitor : v));
        return updated.sort((a, b) => {
          if (a.isActive !== b.isActive) {
            return a.isActive ? -1 : 1;
          }
          return new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime();
        });
      });
      if (selectedVisitor?.sessionId === visitor.sessionId) {
        setSelectedVisitor(visitor);
      }
    });

    newSocket.on('admin:visitor-left', (sessionId: string) => {
      setVisitors((prev) =>
        prev.map((v) =>
          v.sessionId === sessionId ? { ...v, isActive: false } : v
        )
      );
    });

    newSocket.on('admin:visitor-status-changed', (data: { sessionId: string; status: 'typing' | 'waiting' | 'idle' | 'active' }) => {
      setVisitors((prev) =>
        prev.map((v) =>
          v.sessionId === data.sessionId ? { ...v, status: data.status } : v
        )
      );
      if (selectedVisitor?.sessionId === data.sessionId) {
        setSelectedVisitor((prev) => prev ? { ...prev, status: data.status } : null);
      }
    });



    newSocket.on('admin:visitor-page-changed', (data: { sessionId: string; page: string }) => {
      setVisitors((prev) =>
        prev.map((v) =>
          v.sessionId === data.sessionId
            ? { ...v, currentPage: data.page, lastActivity: new Date().toISOString() }
            : v
        )
      );
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const selectVisitor = useCallback((visitor: Visitor | null) => {
    setSelectedVisitor(visitor);
  }, []);

  const redirectVisitor = useCallback(
    (sessionId: string, targetPage: string) => {
      if (socket) {
        socket.emit('admin:redirect-visitor', { sessionId, targetPage });
      }
    },
    [socket]
  );

  const deleteVisitor = useCallback(
    async (sessionId: string) => {
      try {
        const success = await adminApi.deleteVisitor(sessionId);
        if (success) {
          setVisitors((prev) => prev.filter((v) => v.sessionId !== sessionId));
          if (selectedVisitor?.sessionId === sessionId) {
            setSelectedVisitor(null);
          }
        }
      } catch (error) {
        console.error('Error deleting visitor:', error);
      }
    },
    [selectedVisitor]
  );

  const getVisitorStats = useCallback(() => {
    const total = visitors.length;
    const online = visitors.filter((v) => v.isActive).length;
    const withData = visitors.filter((v) => v.formData && Object.keys(v.formData).length > 0).length;
    const completed = visitors.filter((v) => v.badge === 'completed').length;

    return { total, online, withData, completed };
  }, [visitors]);

  return (
    <SocketContext.Provider
      value={{
        socket,
        isConnected,
        visitors,
        selectedVisitor,
        selectVisitor,
        redirectVisitor,
        deleteVisitor,
        getVisitorStats,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within SocketProvider');
  }
  return context;
};
