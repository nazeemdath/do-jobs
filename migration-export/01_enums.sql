-- Create custom enum types
CREATE TYPE public.app_role AS ENUM ('admin', 'manager', 'doer');
CREATE TYPE public.shift_status AS ENUM ('no-response', 'assigned', 'confirmed', 'completed', 'cancelled');
CREATE TYPE public.shift_type AS ENUM ('Full Day', 'Half Day', 'Evening');
CREATE TYPE public.attendance_status AS ENUM ('Processing', 'Approved', 'Rejected');
CREATE TYPE public.invoice_status AS ENUM ('pending', 'paid', 'overdue');
CREATE TYPE public.replacement_status AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE public.staff_tag AS ENUM ('VIP', 'Blacklist', 'Favorite');
