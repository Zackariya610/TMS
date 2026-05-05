CREATE TABLE IF NOT EXISTS public.border_points (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  country text NOT NULL,
  type text NOT NULL DEFAULT 'Main Crossing',
  operating_hours text NOT NULL DEFAULT '24/7',
  status text NOT NULL DEFAULT 'Active',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.border_points ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view border points"
ON public.border_points FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admins and managers can manage border points"
ON public.border_points FOR ALL TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'manager'::app_role));

CREATE TRIGGER update_border_points_updated_at
BEFORE UPDATE ON public.border_points
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();