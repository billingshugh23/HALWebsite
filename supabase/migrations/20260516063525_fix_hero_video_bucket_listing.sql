/*
  # Fix hero-video bucket public listing vulnerability

  ## Problem
  The existing SELECT policy on storage.objects for the `hero-video` bucket
  matches any object in the bucket with no path restriction. This allows clients
  to call the storage list API and enumerate every file in the bucket.

  ## Fix
  Drop the broad policy and replace it with one that restricts SELECT access to
  the specific video object path (`HerAmplifiedLife.mp4`). Clients can still
  construct and load the direct object URL, but the storage list endpoint will
  no longer return any results for unauthenticated callers.
*/

-- Remove the broad policy that permits listing all objects
DROP POLICY IF EXISTS "Public read access for hero video" ON storage.objects;

-- Allow unauthenticated read ONLY for the specific video file, not the whole bucket
CREATE POLICY "Public read for hero video file only"
  ON storage.objects
  FOR SELECT
  TO public
  USING (
    bucket_id = 'hero-video'
    AND name = 'HerAmplifiedLife.mp4'
  );
