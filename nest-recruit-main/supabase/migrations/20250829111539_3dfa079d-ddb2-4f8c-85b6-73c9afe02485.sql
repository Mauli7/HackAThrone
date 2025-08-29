-- Fix security issues by adding missing RLS policies

-- Universities policies
CREATE POLICY "University admins can manage their university" ON public.universities
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE profiles.id = universities.admin_id 
    AND profiles.user_id = auth.uid()
  )
);

-- Departments policies  
CREATE POLICY "University can manage departments" ON public.departments
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles p
    JOIN public.universities u ON p.id = u.admin_id
    WHERE u.id = departments.university_id 
    AND p.user_id = auth.uid()
  )
);

-- Sub-departments policies
CREATE POLICY "University can manage sub-departments" ON public.sub_departments
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles p
    JOIN public.universities u ON p.id = u.admin_id
    JOIN public.departments d ON u.id = d.university_id
    WHERE d.id = sub_departments.department_id 
    AND p.user_id = auth.uid()
  )
);

-- Classes policies
CREATE POLICY "University can manage classes" ON public.classes
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles p
    JOIN public.universities u ON p.id = u.admin_id
    JOIN public.departments d ON u.id = d.university_id
    JOIN public.sub_departments sd ON d.id = sd.department_id
    WHERE sd.id = classes.sub_department_id 
    AND p.user_id = auth.uid()
  )
);

-- Companies policies
CREATE POLICY "Company admins can manage their company" ON public.companies
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE profiles.id = companies.admin_id 
    AND profiles.user_id = auth.uid()
  )
);

-- Drive applications policies
CREATE POLICY "Students can view their applications" ON public.drive_applications
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.profiles p
    JOIN public.students s ON p.id = s.profile_id
    WHERE s.id = drive_applications.student_id 
    AND p.user_id = auth.uid()
  )
);

CREATE POLICY "Companies can manage applications for their drives" ON public.drive_applications
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles p
    JOIN public.companies c ON p.id = c.admin_id
    JOIN public.placement_drives pd ON c.id = pd.company_id
    WHERE pd.id = drive_applications.drive_id 
    AND p.user_id = auth.uid()
  )
);

-- Offers policies
CREATE POLICY "Students can view their offers" ON public.offers
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.profiles p
    JOIN public.students s ON p.id = s.profile_id
    WHERE s.id = offers.student_id 
    AND p.user_id = auth.uid()
  )
);

CREATE POLICY "Companies can manage their offers" ON public.offers
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles p
    JOIN public.companies c ON p.id = c.admin_id
    WHERE c.id = offers.company_id 
    AND p.user_id = auth.uid()
  )
);

-- Profile verifications policies
CREATE POLICY "Students can view their verifications" ON public.profile_verifications
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.profiles p
    JOIN public.students s ON p.id = s.profile_id
    WHERE s.id = profile_verifications.student_id 
    AND p.user_id = auth.uid()
  )
);

CREATE POLICY "Universities can manage verifications" ON public.profile_verifications
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.profiles p
    JOIN public.universities u ON p.id = u.admin_id
    JOIN public.students s ON u.id = s.university_id
    WHERE s.id = profile_verifications.student_id 
    AND p.user_id = auth.uid()
  )
);

-- Fix function search path
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;