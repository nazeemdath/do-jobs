-- Create database functions

-- Function to check if user has a specific role
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- Function to check if user is shift manager
CREATE OR REPLACE FUNCTION public.is_shift_manager(_user_id UUID, _shift_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.shifts
    WHERE id = _shift_id AND manager_id = _user_id
  )
$$;

-- Function to check if user is assigned to shift
CREATE OR REPLACE FUNCTION public.is_assigned_to_shift(_user_id UUID, _shift_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.shifts
    WHERE id = _shift_id AND assigned_doer_id = _user_id
  )
$$;

-- Function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email)
  );
  
  -- Assign default 'doer' role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'doer');
  
  RETURN NEW;
END;
$$;

-- Function to update hours worked
CREATE OR REPLACE FUNCTION public.update_hours_worked()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.check_in IS NOT NULL AND NEW.check_out IS NOT NULL THEN
    NEW.hours_worked := EXTRACT(EPOCH FROM (NEW.check_out - NEW.check_in - COALESCE(NEW.break_time, INTERVAL '0')))/3600;
  END IF;
  RETURN NEW;
END;
$$;

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;
