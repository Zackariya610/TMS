
-- Vehicles table
CREATE TABLE public.vehicles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  plate_number TEXT NOT NULL UNIQUE,
  vehicle_type TEXT NOT NULL DEFAULT 'truck',
  capacity_kg NUMERIC,
  status TEXT NOT NULL DEFAULT 'available',
  make TEXT,
  model TEXT,
  year INTEGER,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.vehicles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Managers and admins can manage vehicles" ON public.vehicles
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'manager') OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Drivers can view vehicles" ON public.vehicles
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'driver'));

-- Routes table
CREATE TABLE public.routes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  origin_city TEXT NOT NULL,
  origin_country TEXT NOT NULL,
  destination_city TEXT NOT NULL,
  destination_country TEXT NOT NULL,
  distance_km NUMERIC,
  estimated_duration_hours NUMERIC,
  border_crossings TEXT[],
  status TEXT NOT NULL DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.routes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view routes" ON public.routes
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Managers and admins can manage routes" ON public.routes
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'manager') OR public.has_role(auth.uid(), 'admin'));

-- Shipments table (the actual shipment, created from requests or by managers)
CREATE TABLE public.shipments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tracking_number TEXT NOT NULL UNIQUE,
  shipment_request_id UUID REFERENCES public.shipment_requests(id),
  client_id UUID NOT NULL,
  driver_id UUID,
  vehicle_id UUID REFERENCES public.vehicles(id),
  route_id UUID REFERENCES public.routes(id),
  status TEXT NOT NULL DEFAULT 'pending',
  origin_address TEXT NOT NULL,
  origin_city TEXT,
  origin_country TEXT,
  destination_address TEXT NOT NULL,
  destination_city TEXT,
  destination_country TEXT,
  cargo_type TEXT NOT NULL,
  cargo_description TEXT,
  weight_kg NUMERIC,
  quantity INTEGER,
  pickup_date DATE,
  estimated_delivery_date DATE,
  actual_delivery_date DATE,
  special_instructions TEXT,
  current_latitude NUMERIC,
  current_longitude NUMERIC,
  current_location_description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.shipments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins and managers can do everything on shipments" ON public.shipments
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'manager') OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Drivers can view their assigned shipments" ON public.shipments
  FOR SELECT TO authenticated
  USING (driver_id = auth.uid());

CREATE POLICY "Drivers can update their assigned shipments" ON public.shipments
  FOR UPDATE TO authenticated
  USING (driver_id = auth.uid());

CREATE POLICY "Clients can view their own shipments" ON public.shipments
  FOR SELECT TO authenticated
  USING (client_id = auth.uid());

CREATE POLICY "Border officials can view all shipments" ON public.shipments
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'border_official'));

-- Tracking number trigger for shipments
CREATE TRIGGER generate_shipment_tracking_number
  BEFORE INSERT ON public.shipments
  FOR EACH ROW
  EXECUTE FUNCTION public.generate_tracking_number();

-- Border clearances table
CREATE TABLE public.border_clearances (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  shipment_id UUID NOT NULL REFERENCES public.shipments(id),
  official_id UUID NOT NULL,
  checkpoint_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  notes TEXT,
  cleared_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.border_clearances ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Border officials can manage clearances" ON public.border_clearances
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'border_official'));

CREATE POLICY "Managers and admins can view clearances" ON public.border_clearances
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'manager') OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Drivers can view clearances for their shipments" ON public.border_clearances
  FOR SELECT TO authenticated
  USING (EXISTS (SELECT 1 FROM public.shipments WHERE shipments.id = shipment_id AND shipments.driver_id = auth.uid()));

-- Inspection reports table
CREATE TABLE public.inspection_reports (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  shipment_id UUID NOT NULL REFERENCES public.shipments(id),
  official_id UUID NOT NULL,
  checkpoint_name TEXT NOT NULL,
  inspection_type TEXT NOT NULL DEFAULT 'standard',
  result TEXT NOT NULL DEFAULT 'pending',
  findings TEXT,
  recommendations TEXT,
  inspected_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.inspection_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Border officials can manage inspections" ON public.inspection_reports
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'border_official'));

CREATE POLICY "Managers and admins can view inspections" ON public.inspection_reports
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'manager') OR public.has_role(auth.uid(), 'admin'));

-- Shipment status updates (tracking history)
CREATE TABLE public.shipment_status_updates (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  shipment_id UUID NOT NULL REFERENCES public.shipments(id),
  updated_by UUID NOT NULL,
  old_status TEXT,
  new_status TEXT NOT NULL,
  location_description TEXT,
  latitude NUMERIC,
  longitude NUMERIC,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.shipment_status_updates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Drivers can create status updates for their shipments" ON public.shipment_status_updates
  FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.shipments WHERE shipments.id = shipment_id AND shipments.driver_id = auth.uid()));

CREATE POLICY "Users can view status updates for relevant shipments" ON public.shipment_status_updates
  FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.shipments s WHERE s.id = shipment_id AND (
        s.client_id = auth.uid() OR s.driver_id = auth.uid()
        OR public.has_role(auth.uid(), 'manager')
        OR public.has_role(auth.uid(), 'admin')
        OR public.has_role(auth.uid(), 'border_official')
      )
    )
  );

-- Managers/admins can also insert status updates
CREATE POLICY "Managers can create status updates" ON public.shipment_status_updates
  FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'manager') OR public.has_role(auth.uid(), 'admin'));

-- Notifications table
CREATE TABLE public.notifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'info',
  read BOOLEAN NOT NULL DEFAULT false,
  link TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own notifications" ON public.notifications
  FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own notifications" ON public.notifications
  FOR UPDATE TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can create notifications" ON public.notifications
  FOR INSERT TO authenticated
  WITH CHECK (true);

-- Issues table
CREATE TABLE public.issues (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  shipment_id UUID REFERENCES public.shipments(id),
  reported_by UUID NOT NULL,
  issue_type TEXT NOT NULL,
  severity TEXT NOT NULL DEFAULT 'medium',
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  resolved_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.issues ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Reporters can manage their issues" ON public.issues
  FOR ALL TO authenticated
  USING (reported_by = auth.uid());

CREATE POLICY "Managers and admins can view all issues" ON public.issues
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'manager') OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Border officials can view all issues" ON public.issues
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'border_official'));

-- System logs for admin
CREATE TABLE public.system_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID,
  action TEXT NOT NULL,
  entity_type TEXT,
  entity_id UUID,
  details JSONB,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.system_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view system logs" ON public.system_logs
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "System can create logs" ON public.system_logs
  FOR INSERT TO authenticated
  WITH CHECK (true);

-- Add updated_at triggers
CREATE TRIGGER update_vehicles_updated_at BEFORE UPDATE ON public.vehicles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_routes_updated_at BEFORE UPDATE ON public.routes FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_shipments_updated_at BEFORE UPDATE ON public.shipments FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_border_clearances_updated_at BEFORE UPDATE ON public.border_clearances FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_inspection_reports_updated_at BEFORE UPDATE ON public.inspection_reports FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_issues_updated_at BEFORE UPDATE ON public.issues FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Enable realtime for key tables
ALTER PUBLICATION supabase_realtime ADD TABLE public.shipments;
ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;
ALTER PUBLICATION supabase_realtime ADD TABLE public.shipment_status_updates;
