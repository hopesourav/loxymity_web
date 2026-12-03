import type { Tier } from '../../_lib/tiers';

export type AdminProfile = {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  google_avatar_url: string | null;
  subscription_tier: Tier;
  web_tier: Tier;
  is_admin: boolean;
};

/** One account's last report (admin_device_status, 0490): never a position. */
export type DeviceStatus = {
  user_id: string;
  reported_at: string;
  battery_level: number | null;
};

export type SosAlert = {
  id: string;
  sender_id: string;
  circle_id: string;
  message: string | null;
  resolved: boolean;
  created_at: string;
  profiles: { display_name: string | null } | null;
  circles: { name: string } | null;
};

export type DeviceHealthEvent = {
  id: string;
  user_id: string;
  event_type: string;
  manufacturer: string | null;
  device_model: string | null;
  platform: string | null;
  created_at: string;
};

export type RefreshAttempt = {
  id: string;
  user_id: string;
  status: string;
  created_at: string;
  updated_at: string;
  profiles: { display_name: string | null } | null;
};

/** A tag as admin_network_summary (0490) returns it: whether its location is known, never where. */
export type NetworkTag = {
  id: string;
  name: string;
  minor: number;
  last_seen_at: string | null;
  has_location: boolean;
  owner_name: string | null;
};

/** A saved place as admin_network_summary (0490) returns it: no centre. */
export type NetworkPlace = {
  id: string;
  name: string;
  radius_m: number;
  active: boolean;
  owner_id: string;
};

export type AppPrompt = {
  id: string;
  key: string;
  title: string;
  body: string;
  icon: string | null;
  cta_label: string;
  dismiss_label: string | null;
  input_type: 'none' | 'text' | 'phone' | 'choice';
  choices: { label: string; value: string }[] | null;
  style: 'sheet' | 'banner' | 'fullscreen';
  required: boolean;
  priority: number;
  expires_at: string | null;
  target_platform: string | null;
  target_min_version: string | null;
  target_user_ids: string[] | null;
  target_circle_ids: string[] | null;
  created_at: string;
};

export type OverviewStats = {
  totalUsers: number;
  proUsers: number;
  activeDevices: number;
  staleDevices: number;
  offlineDevices: number;
  activeSos: number;
  retryQueue: number;
};
