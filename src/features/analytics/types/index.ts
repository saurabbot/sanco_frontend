export type DashboardOverview = {
  total_sessions: number;
  total_leads: number;
  total_events: number;
  active_sessions: number;
  avg_session_duration: number; // in seconds
};

export type DailyActivity = {
  date: string;
  sessions: number;
  leads: number;
  events: number;
};

export type SessionSummary = {
  id: number;
  uuid: string;
  created_at: string;
  last_activity: string;
  event_count: number;
  lead_id?: number;
  lead_email?: string;
};

export type LeadSummary = {
  id: number;
  email: string;
  name?: string;
  phone?: string;
  created_at: string;
  session_count: number;
};


