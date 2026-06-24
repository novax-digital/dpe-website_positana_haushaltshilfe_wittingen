ALTER TABLE public.blog_posts
  ALTER COLUMN author_name SET DEFAULT 'Positana Haushaltshilfe Team';

UPDATE public.blog_posts
SET author_name = 'Positana Haushaltshilfe Team'
WHERE author_name = 'Positana Pflege Team';
