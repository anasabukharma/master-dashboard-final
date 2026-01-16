// API Service for Backend Integration
import { fallbackVisitors, fallbackStats } from './fallbackData';

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://72.62.183.244:3000/api';

// Safe fetch wrapper that never throws
const safeFetch = async (url: string, options: RequestInit = {}): Promise<Response | null> => {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      console.warn(`HTTP ${response.status} from ${url}`);
      return null;
    }
    return response;
  } catch (error: any) {
    // Silently handle all errors - never throw
    if (error?.name === 'AbortError') {
      console.warn(`Request timeout: ${url}`);
    } else {
      console.warn(`Fetch failed: ${url}`, error?.message);
    }
    return null;
  }
}

export interface Visitor {
  _id?: string;
  sessionId: string;
  isActive: boolean;
  lastActivity: string;
  currentPage?: string;
  formData?: Record<string, any>;
  history?: Array<{ page: string; timestamp: string }>;
  name?: string;
  phone?: string;
  deviceInfo?: any;
  createdAt?: string;
  lastUpdated?: string;
  badge?: 'new' | 'active' | 'completed';
  status?: 'typing' | 'waiting' | 'idle' | 'active';
  unread?: boolean;
  starred?: boolean;
}

export interface Stats {
  totalVisitors: number;
  activeVisitors: number;
  visitorsByPage?: Array<{ _id: string; count: number }>;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Admin API Endpoints
export const adminApi = {
  // Get all active visitors
  getActiveVisitors: async (): Promise<Visitor[]> => {
    try {
      const response = await safeFetch(`${API_BASE_URL}/admin/visitors/active`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response) {
        console.warn('Failed to fetch active visitors from Backend');
        return [];
      }
      const data = await response.json();
      return data.visitors || [];
    } catch (error) {
      console.error('Error fetching active visitors:', error);
      return [];
    }
  },

  // Get all visitors with pagination
  getAllVisitors: async (page = 1, limit = 50): Promise<{ visitors: Visitor[]; pagination: any }> => {
    try {
      const response = await safeFetch(
        `${API_BASE_URL}/admin/visitors?page=${page}&limit=${limit}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      if (!response) {
        console.warn('Failed to fetch visitors from Backend');
        return { 
          visitors: [], 
          pagination: { page, limit, total: 0 } 
        };
      }
      const data = await response.json();
      return {
        visitors: data.visitors || [],
        pagination: data.pagination || {},
      };
    } catch (error) {
      console.error('Error fetching all visitors:', error);
      return { 
        visitors: [], 
        pagination: { page, limit, total: 0 } 
      };
    }
  },

  // Get visitor details
  getVisitorDetails: async (sessionId: string): Promise<Visitor | null> => {
    try {
      const response = await safeFetch(`${API_BASE_URL}/admin/visitors/${sessionId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response) {
        console.warn('Failed to fetch visitor details from Backend');
        return null;
      }
      const data = await response.json();
      return data.visitor || null;
    } catch (error) {
      console.error('Error fetching visitor details:', error);
      return null;
    }
  },

  // Get statistics
  getStats: async (): Promise<Stats | null> => {
    try {
      const response = await safeFetch(`${API_BASE_URL}/admin/stats`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response) {
        console.warn('Failed to fetch stats from Backend');
        return null;
      }
      const data = await response.json();
      return data.stats || null;
    } catch (error) {
      console.error('Error fetching stats:', error);
      return null;
    }
  },

  // Search visitors
  searchVisitors: async (query: string): Promise<Visitor[]> => {
    try {
      const response = await safeFetch(`${API_BASE_URL}/admin/search?query=${encodeURIComponent(query)}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response) {
        console.warn('Failed to search visitors from Backend');
        return [];
      }
      const data = await response.json();
      return data.visitors || [];
    } catch (error) {
      console.error('Error searching visitors:', error);
      return [];
    }
  },

  // Delete visitor
  deleteVisitor: async (sessionId: string): Promise<boolean> => {
    try {
      const response = await safeFetch(`${API_BASE_URL}/admin/visitors/${sessionId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response) return false;
      const data = await response.json();
      return data.success || false;
    } catch (error) {
      console.error('Error deleting visitor:', error);
      // Return false on error (deletion failed)
      return false;
    }
  },

  // Delete multiple visitors
  deleteMultipleVisitors: async (sessionIds: string[]): Promise<boolean> => {
    try {
      const response = await safeFetch(`${API_BASE_URL}/admin/visitors/delete`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sessionIds }),
      });
      if (!response) return false;
      const data = await response.json();
      return data.success || false;
    } catch (error) {
      console.error('Error deleting multiple visitors:', error);
      // Return false on error (deletion failed)
      return false;
    }
  },
};

// Visitor API Endpoints
export const visitorApi = {
  // Create or update session
  createSession: async (sessionId: string): Promise<Visitor | null> => {
    try {
      const response = await safeFetch(`${API_BASE_URL}/visitor/session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sessionId }),
      });
      if (!response) return null;
      const data = await response.json();
      return data.visitor || null;
    } catch (error) {
      console.error('Error creating session:', error);
      // Return null on error
      return null;
    }
  },

  // Save visitor form data
  saveFormData: async (
    sessionId: string,
    page: string,
    formData: Record<string, any>
  ): Promise<Visitor | null> => {
    try {
      const response = await safeFetch(`${API_BASE_URL}/visitor/save-data`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sessionId, page, formData }),
      });
      if (!response) return null;
      const data = await response.json();
      return data.visitor || null;
    } catch (error) {
      console.error('Error saving form data:', error);
      // Return null on error
      return null;
    }
  },

  // Track page visit
  trackPage: async (sessionId: string, page: string): Promise<Visitor | null> => {
    try {
      const response = await safeFetch(`${API_BASE_URL}/visitor/track-page`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sessionId, page }),
      });
      if (!response) return null;
      const data = await response.json();
      return data.visitor || null;
    } catch (error) {
      console.error('Error tracking page:', error);
      // Return null on error
      return null;
    }
  },

  // Get visitor data
  getVisitorData: async (sessionId: string): Promise<Visitor | null> => {
    try {
      const response = await safeFetch(`${API_BASE_URL}/visitor/${sessionId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response) return null;
      const data = await response.json();
      return data.visitor || null;
    } catch (error) {
      console.error('Error fetching visitor data:', error);
      // Return null on error
      return null;
    }
  },
};

export default {
  adminApi,
  visitorApi,
};
