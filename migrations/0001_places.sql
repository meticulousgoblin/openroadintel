-- Curated sample catalog. Coordinates identify areas or visitor facilities, not driving directions.
CREATE TABLE IF NOT EXISTS places (
 id INTEGER PRIMARY KEY,
 name TEXT NOT NULL,
 state TEXT NOT NULL,
 lat REAL NOT NULL CHECK(lat BETWEEN -90 AND 90),
 lng REAL NOT NULL CHECK(lng BETWEEN -180 AND 180),
 interests TEXT NOT NULL DEFAULT '[]',
 description TEXT NOT NULL DEFAULT '',
 url TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_places_state ON places(state);
INSERT OR REPLACE INTO places (id,name,state,lat,lng,interests,description,url) VALUES (1, 'Grand Canyon Visitor Center', 'Arizona', 36.0587, -112.1088, '["Parks & Outdoors", "Scenic Views"]', 'South Rim jumping-off point for canyon exploration. Check current NPS updates.', 'https://www.nps.gov/grca/index.htm');
INSERT OR REPLACE INTO places (id,name,state,lat,lng,interests,description,url) VALUES (2, 'White Sands Visitor Center', 'New Mexico', 32.779659, -106.172391, '["Parks & Outdoors", "Scenic Views", "Science & Tech"]', 'A starting point for exploring the gypsum dunes of White Sands.', 'https://www.nps.gov/whsa/index.htm');
INSERT OR REPLACE INTO places (id,name,state,lat,lng,interests,description,url) VALUES (3, 'Fordyce Bathhouse Visitor Center', 'Arkansas', 34.513763, -93.053406, '["History", "Parks & Outdoors", "Oddities"]', 'Historic bathhouse and visitor center in Hot Springs National Park.', 'https://www.nps.gov/hosp/index.htm');
INSERT OR REPLACE INTO places (id,name,state,lat,lng,interests,description,url) VALUES (4, 'Grand Canyon Mather Point area', 'Arizona', 36.0602, -112.1068, '["Scenic Views", "Parks & Outdoors"]', 'Canyon-rim area; point is an NPS-published amphitheater coordinate.', 'https://www.nps.gov/grca/index.htm');
INSERT OR REPLACE INTO places (id,name,state,lat,lng,interests,description,url) VALUES (5, 'White Sands Dune Life Nature Trail', 'New Mexico', 32.793557, -106.212602, '["Parks & Outdoors", "Science & Tech", "Scenic Views"]', 'An interpretive trail to discover dune ecology.', 'https://www.nps.gov/whsa/index.htm');
