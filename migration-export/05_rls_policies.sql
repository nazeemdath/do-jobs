-- Enable Row Level Security on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.positions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.group_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shifts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.replacements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoice_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.staff_tags ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Managers can view all profiles"
  ON public.profiles FOR SELECT
  USING (has_role(auth.uid(), 'manager'));

CREATE POLICY "Admins can view all profiles"
  ON public.profiles FOR SELECT
  USING (has_role(auth.uid(), 'admin'));

-- User roles policies
CREATE POLICY "Users can view their own roles"
  ON public.user_roles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all roles"
  ON public.user_roles FOR ALL
  USING (has_role(auth.uid(), 'admin'));

-- Locations policies
CREATE POLICY "Everyone can view locations"
  ON public.locations FOR SELECT
  USING (true);

CREATE POLICY "Managers can manage locations"
  ON public.locations FOR ALL
  USING (has_role(auth.uid(), 'manager') OR has_role(auth.uid(), 'admin'));

-- Positions policies
CREATE POLICY "Everyone can view positions"
  ON public.positions FOR SELECT
  USING (true);

CREATE POLICY "Managers can manage positions"
  ON public.positions FOR ALL
  USING (has_role(auth.uid(), 'manager') OR has_role(auth.uid(), 'admin'));

-- Groups policies
CREATE POLICY "Managers can view all groups"
  ON public.groups FOR SELECT
  USING (has_role(auth.uid(), 'manager') OR has_role(auth.uid(), 'admin'));

CREATE POLICY "Managers can create groups"
  ON public.groups FOR INSERT
  WITH CHECK (has_role(auth.uid(), 'manager') OR has_role(auth.uid(), 'admin'));

CREATE POLICY "Creators can update their groups"
  ON public.groups FOR UPDATE
  USING (created_by = auth.uid() OR has_role(auth.uid(), 'admin'));

-- Group members policies
CREATE POLICY "Managers can view group members"
  ON public.group_members FOR SELECT
  USING (has_role(auth.uid(), 'manager') OR has_role(auth.uid(), 'admin'));

CREATE POLICY "Managers can manage group members"
  ON public.group_members FOR ALL
  USING (has_role(auth.uid(), 'manager') OR has_role(auth.uid(), 'admin'));

-- Shifts policies
CREATE POLICY "Doers can view their assigned shifts"
  ON public.shifts FOR SELECT
  USING (auth.uid() = assigned_doer_id OR has_role(auth.uid(), 'manager') OR has_role(auth.uid(), 'admin'));

CREATE POLICY "Managers can create shifts"
  ON public.shifts FOR INSERT
  WITH CHECK (has_role(auth.uid(), 'manager') OR has_role(auth.uid(), 'admin'));

CREATE POLICY "Managers can update their shifts"
  ON public.shifts FOR UPDATE
  USING (manager_id = auth.uid() OR has_role(auth.uid(), 'admin'));

CREATE POLICY "Managers can delete their shifts"
  ON public.shifts FOR DELETE
  USING (manager_id = auth.uid() OR has_role(auth.uid(), 'admin'));

-- Attendance records policies
CREATE POLICY "Doers can view their own attendance"
  ON public.attendance_records FOR SELECT
  USING (auth.uid() = doer_id OR has_role(auth.uid(), 'manager') OR has_role(auth.uid(), 'admin'));

CREATE POLICY "Doers can create their own attendance"
  ON public.attendance_records FOR INSERT
  WITH CHECK (auth.uid() = doer_id);

CREATE POLICY "Managers can manage attendance"
  ON public.attendance_records FOR ALL
  USING (has_role(auth.uid(), 'manager') OR has_role(auth.uid(), 'admin'));

-- Replacements policies
CREATE POLICY "Users can view their replacement history"
  ON public.replacements FOR SELECT
  USING (auth.uid() = original_doer_id OR auth.uid() = replacement_doer_id OR has_role(auth.uid(), 'manager') OR has_role(auth.uid(), 'admin'));

CREATE POLICY "Doers can create replacement requests for their shifts"
  ON public.replacements FOR INSERT
  WITH CHECK (auth.uid() = original_doer_id);

CREATE POLICY "Managers can update replacements"
  ON public.replacements FOR UPDATE
  USING (has_role(auth.uid(), 'manager') OR has_role(auth.uid(), 'admin'));

-- Invoices policies
CREATE POLICY "Managers can view all invoices"
  ON public.invoices FOR SELECT
  USING (has_role(auth.uid(), 'manager') OR has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage invoices"
  ON public.invoices FOR ALL
  USING (has_role(auth.uid(), 'admin'));

-- Invoice items policies
CREATE POLICY "Managers can view invoice items"
  ON public.invoice_items FOR SELECT
  USING (has_role(auth.uid(), 'manager') OR has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage invoice items"
  ON public.invoice_items FOR ALL
  USING (has_role(auth.uid(), 'admin'));

-- Staff tags policies
CREATE POLICY "Managers can view and manage staff tags"
  ON public.staff_tags FOR ALL
  USING (has_role(auth.uid(), 'manager') OR has_role(auth.uid(), 'admin'));
