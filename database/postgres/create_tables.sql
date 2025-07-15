CREATE EXTENSION IF NOT EXISTS "uuid-ossp";


create table if not exists music_location(
    id uuid PRIMARY KEY, 
    name_of_song text NOT NULL,
    artist text NOT NULL,
    url_link_to_file_server text NOT NULL);


-- insert into music_location values(
--     uuid_generate_v4(),
--     'Marc',
--     'Marc',
--     'marc.mp3'
-- );