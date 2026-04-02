export type LeadStage =
  | 'identified'
  | 'contacted'
  | 'responded'
  | 'meeting_booked'
  | 'proposal_sent'
  | 'contract_signed';

export interface LeadActivity {
  id: string;
  type: 'note' | 'call' | 'email' | 'meeting';
  content: string;
  created_at: string;
}

export interface EmailSequenceStep {
  day: number;
  subject: string;
  sent_at: string | null;
  opened_at: string | null;
  replied_at: string | null;
  reply_preview: string | null;
}

export interface Lead {
  id: string;
  agency_name: string;
  contact_person: string;
  phone: string;
  email: string;
  country: string;
  specialty: string;
  stage: LeadStage;
  notes: string;
  last_contacted_at: string | null;
  estimated_monthly_value: number;
  activities: LeadActivity[];
  email_sequence?: EmailSequenceStep[];
}
