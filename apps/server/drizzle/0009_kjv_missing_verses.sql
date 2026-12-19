-- 0009 — Put back six KJV verses the import dropped (found 2026-12-19).
--
-- The reader numbers verses by position, so one missing verse shifts every
-- verse after it to the wrong number. Each of these sat on a line break in the
-- source text. Wording checked against a public KJV; braces mark the KJV's
-- italic supplied words, matching the rest of the table.
--
-- Hand-written and additive, like every migration since 0006. Each UPDATE is
-- guarded on the chapter's current length, so running this twice (or after a
-- re-import) changes nothing. Run it in one transaction:
--   BEGIN; \i 0009_kjv_missing_verses.sql; -- check 6 rows updated -- COMMIT;

UPDATE bible_chapters SET verses = jsonb_insert(verses, '{15}', to_jsonb('Then Herod, when he saw that he was mocked of the wise men, was exceeding wroth, and sent forth, and slew all the children that were in Bethlehem, and in all the coasts thereof, from two years old and under, according to the time which he had diligently enquired of the wise men.'::text))
WHERE translation = 'KJV' AND book = 'Matthew' AND chapter = 2 AND jsonb_array_length(verses) = 22;

UPDATE bible_chapters SET verses = jsonb_insert(verses, '{0}', to_jsonb('And Jesus answered and spake unto them again by parables, and said,'::text))
WHERE translation = 'KJV' AND book = 'Matthew' AND chapter = 22 AND jsonb_array_length(verses) = 45;

UPDATE bible_chapters SET verses = jsonb_insert(verses, '{37}', to_jsonb('Then saith he unto them, My soul is exceeding sorrowful, even unto death: tarry ye here, and watch with me.'::text))
WHERE translation = 'KJV' AND book = 'Matthew' AND chapter = 26 AND jsonb_array_length(verses) = 74;

UPDATE bible_chapters SET verses = jsonb_insert(verses, '{39}', to_jsonb('And he said unto them, Why are ye so fearful? how is it that ye have no faith?'::text))
WHERE translation = 'KJV' AND book = 'Mark' AND chapter = 4 AND jsonb_array_length(verses) = 40;

UPDATE bible_chapters SET verses = jsonb_insert(verses, '{10}', to_jsonb('But ye say, If a man shall say to his father or mother, {It is} Corban, that is to say, a gift, by whatsoever thou mightest be profited by me; {he shall be free}.'::text))
WHERE translation = 'KJV' AND book = 'Mark' AND chapter = 7 AND jsonb_array_length(verses) = 36;

UPDATE bible_chapters SET verses = jsonb_insert(verses, '{7}', to_jsonb('So they did eat, and were filled: and they took up of the broken {meat} that was left seven baskets.'::text))
WHERE translation = 'KJV' AND book = 'Mark' AND chapter = 8 AND jsonb_array_length(verses) = 37;
