
/*
  # Create hero-video storage bucket

  Creates a public storage bucket for the hero background video.
  Anyone can read from it (public), but only authenticated users can upload.
*/

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'hero-video',
  'hero-video',
  true,
  524288000,
  array['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime']
)
on conflict (id) do nothing;

create policy "Public read access for hero video"
  on storage.objects for select
  to public
  using (bucket_id = 'hero-video');

create policy "Authenticated users can upload hero video"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'hero-video');

create policy "Authenticated users can update hero video"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'hero-video');
