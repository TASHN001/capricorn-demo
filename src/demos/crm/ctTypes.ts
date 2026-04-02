export type BookingStatus = 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
export type DriverStatus = 'available' | 'on_trip' | 'off_duty';

export interface CTClient {
  id: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
  total_spend: number;
  booking_count: number;
  type: 'individual' | 'corporate' | 'agency';
  created_at: string;
}

export interface CTDriver {
  id: string;
  name: string;
  phone: string;
  vehicle_assigned: string;
  status: DriverStatus;
  license_number: string;
}

export interface CTBooking {
  id: string;
  client_id: string;
  client_name: string;
  driver_id: string;
  driver_name: string;
  vehicle_type: string;
  vehicle_capacity: number;
  pickup_address: string;
  dropoff_address: string;
  booking_date: string;
  booking_time: string;
  group_size: number;
  status: BookingStatus;
  price_quoted: number;
  price_final: number | null;
  notes: string;
  created_at: string;
  service_type: string;
}

export interface RoutePreset {
  id: string;
  name: string;
  description: string;
  base_price: number;
}
