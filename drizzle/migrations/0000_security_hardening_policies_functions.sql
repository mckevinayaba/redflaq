ALTER FUNCTION public.move_to_dlq(text,text,bigint,jsonb) SET search_path = public, pgmq;
ALTER FUNCTION public.read_email_batch(text,integer,integer) SET search_path = public, pgmq;
ALTER FUNCTION public.enqueue_email(text,jsonb) SET search_path = public, pgmq;
ALTER FUNCTION public.delete_email(text,bigint) SET search_path = public, pgmq;

DROP POLICY IF EXISTS "Allow public read access to wanted persons" ON public.wanted_persons;
CREATE POLICY "Staff can read wanted persons" ON public.wanted_persons FOR SELECT TO authenticated
USING (has_role(auth.uid(),'admin') OR has_role(auth.uid(),'owner') OR has_role(auth.uid(),'support'));

DROP POLICY IF EXISTS "Allow public read saflii_judgments" ON public.saflii_judgments;
CREATE POLICY "Staff can read saflii judgments" ON public.saflii_judgments FOR SELECT TO authenticated
USING (has_role(auth.uid(),'admin') OR has_role(auth.uid(),'owner') OR has_role(auth.uid(),'support'));

DROP POLICY IF EXISTS "Allow public read gazette_records" ON public.gazette_records;
CREATE POLICY "Staff can read gazette records" ON public.gazette_records FOR SELECT TO authenticated
USING (has_role(auth.uid(),'admin') OR has_role(auth.uid(),'owner') OR has_role(auth.uid(),'support'));

DROP POLICY IF EXISTS "Allow public insert disputes" ON public.disputes;
CREATE POLICY "Anyone can submit a valid dispute" ON public.disputes FOR INSERT TO anon, authenticated
WITH CHECK (length(user_email) BETWEEN 3 AND 320 AND length(reason) BETWEEN 1 AND 2000
  AND (details IS NULL OR length(details) <= 10000)
  AND (status IS NULL OR status = 'pending') AND resolved_at IS NULL AND resolution_notes IS NULL);

DROP POLICY IF EXISTS "Allow public insert partners" ON public.partners;
CREATE POLICY "Anyone can apply as partner" ON public.partners FOR INSERT TO anon, authenticated
WITH CHECK (length(org_name) BETWEEN 1 AND 300 AND length(contact_email) BETWEEN 3 AND 320
  AND (status IS NULL OR status = 'pending') AND approved_at IS NULL
  AND COALESCE(checks_referred,0) = 0 AND COALESCE(revenue_referred,0) = 0);

DROP POLICY IF EXISTS "Allow public insert referrals" ON public.referrals;
CREATE POLICY "Anyone can record a signup referral" ON public.referrals FOR INSERT TO anon, authenticated
WITH CHECK (referrer_user_id IS NOT NULL AND (status IS NULL OR status = 'signed_up')
  AND COALESCE(reward_granted,false) = false AND converted_at IS NULL
  AND (referred_user_id IS NULL OR referred_user_id = auth.uid())
  AND (referred_user_id IS NULL OR referred_user_id <> referrer_user_id));

DROP POLICY IF EXISTS "Anyone can log conversion events" ON public.conversion_events;
CREATE POLICY "Anyone can log valid conversion events" ON public.conversion_events FOR INSERT TO anon, authenticated
WITH CHECK (length(event_name) BETWEEN 1 AND 100
  AND (user_id IS NULL OR user_id = auth.uid())
  AND (metadata IS NULL OR length(metadata::text) <= 5000));