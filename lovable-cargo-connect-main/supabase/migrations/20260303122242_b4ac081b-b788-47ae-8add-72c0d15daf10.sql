
-- Fix notifications insert policy to require user_id match or manager/admin role
DROP POLICY "System can create notifications" ON public.notifications;
CREATE POLICY "Authenticated users can create notifications" ON public.notifications
  FOR INSERT TO authenticated
  WITH CHECK (
    public.has_role(auth.uid(), 'manager') 
    OR public.has_role(auth.uid(), 'admin') 
    OR public.has_role(auth.uid(), 'border_official')
    OR auth.uid() = user_id
  );

-- Fix system_logs insert policy to require admin/manager
DROP POLICY "System can create logs" ON public.system_logs;
CREATE POLICY "Managers and admins can create logs" ON public.system_logs
  FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'manager') OR public.has_role(auth.uid(), 'admin'));
