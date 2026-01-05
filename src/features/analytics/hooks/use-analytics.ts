import { useQuery } from '@tanstack/react-query';
import * as api from '../api';

export const useOverview = () => {
  return useQuery({
    queryKey: ['analytics', 'overview'],
    queryFn: () => api.getOverview(),
  });
};

export const useDailyActivity = (days = 7) => {
  return useQuery({
    queryKey: ['analytics', 'daily-activity', days],
    queryFn: () => api.getDailyActivity(days),
  });
};

export const useRecentSessions = (limit = 10) => {
  return useQuery({
    queryKey: ['analytics', 'recent-sessions', limit],
    queryFn: () => api.getRecentSessions(limit),
  });
};

export const useLeads = (skip = 0, limit = 50) => {
  return useQuery({
    queryKey: ['analytics', 'leads', skip, limit],
    queryFn: () => api.getLeads(skip, limit),
  });
};


