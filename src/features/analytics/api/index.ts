import { api } from '@/lib/axios';
import type { 
  DashboardOverview, 
  DailyActivity, 
  SessionSummary, 
  LeadSummary 
} from '../types';

const BASE_URL = '/api/v1/analytics';

export const getOverview = async (): Promise<DashboardOverview> => {
  return api.get(`${BASE_URL}/overview`);
};

export const getDailyActivity = async (days = 7): Promise<DailyActivity[]> => {
  return api.get(`${BASE_URL}/daily-activity`, { params: { days } });
};

export const getRecentSessions = async (limit = 10): Promise<SessionSummary[]> => {
  return api.get(`${BASE_URL}/recent-sessions`, { params: { limit } });
};

export const getLeads = async (skip = 0, limit = 50): Promise<LeadSummary[]> => {
  return api.get(`${BASE_URL}/leads`, { params: { skip, limit } });
};


