-- Run this AFTER creating the demo user via Supabase Dashboard:
-- Authentication > Users > Create User
-- Email: demo@capricorn.tours
-- Password: capricorn2024

-- Then replace DEMO_USER_ID below with the actual UUID from the created user.
-- You can find it by running: SELECT id FROM auth.users WHERE email = 'demo@capricorn.tours';

-- Replace this placeholder with the real UUID:
DO $$
DECLARE
  demo_user_id UUID;
BEGIN
  SELECT id INTO demo_user_id FROM auth.users WHERE email = 'demo@capricorn.tours' LIMIT 1;

  IF demo_user_id IS NULL THEN
    RAISE EXCEPTION 'Demo user not found. Create demo@capricorn.tours first via Supabase Dashboard.';
  END IF;

  -- Seed Drivers
  INSERT INTO ct_drivers (user_id, name, phone, vehicle_assigned, status, license_number) VALUES
  (demo_user_id, 'Sipho Dlamini', '072 345 6789', 'Mercedes Sprinter 22-Seater', 'available', 'DL-2021-0045'),
  (demo_user_id, 'Mohammed Adams', '083 456 7890', 'BMW X3 M50 (VIP)', 'on_trip', 'DL-2019-0112'),
  (demo_user_id, 'Thembi Nkosi', '061 234 5678', 'Toyota Quantum 14-Seater', 'available', 'DL-2020-0078');

  -- Seed Clients
  INSERT INTO ct_clients (user_id, name, phone, email, notes, total_spend, booking_count, type) VALUES
  (demo_user_id, 'Sandton Travel Agency', '021 555 0100', 'bookings@sandtontravel.co.za', 'Preferred corporate partner. Regular Winelands bookings.', 84500, 12, 'agency'),
  (demo_user_id, 'Cape Stay Boutique Hotel', '021 555 0200', 'concierge@capestay.co.za', 'Hotel partner — sends guests for airport transfers and day tours.', 36200, 7, 'corporate'),
  (demo_user_id, 'African Safari Co', '021 555 0300', 'ops@africansafari.co.za', 'Inbound group tours from UK. Mostly buses.', 58000, 5, 'agency'),
  (demo_user_id, 'Standard Bank Corporate', '021 555 0400', 'travel@standardbank.co.za', 'Executive transfers for board meetings.', 22300, 9, 'corporate'),
  (demo_user_id, 'Langa Primary School', '021 555 0500', 'admin@langaprimary.org.za', 'Annual school outings. Need large buses.', 8400, 3, 'individual');

  RAISE NOTICE 'Demo data seeded successfully for user: %', demo_user_id;
END $$;
