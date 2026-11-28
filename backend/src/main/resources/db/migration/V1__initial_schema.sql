CREATE TABLE wedding_event (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  starts_at TIMESTAMPTZ NOT NULL,
  venue VARCHAR(200) NOT NULL,
  address VARCHAR(300) NOT NULL,
  description VARCHAR(500) NOT NULL,
  dress_code VARCHAR(120) NOT NULL,
  event_type VARCHAR(40) NOT NULL
);

CREATE TABLE rsvp (
  id BIGSERIAL PRIMARY KEY,
  guest_name VARCHAR(100) NOT NULL,
  email VARCHAR(254),
  phone VARCHAR(30) NOT NULL,
  attending BOOLEAN NOT NULL,
  party_size INTEGER NOT NULL,
  message VARCHAR(500),
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE rsvp_event (
  rsvp_id BIGINT NOT NULL REFERENCES rsvp(id) ON DELETE CASCADE,
  event_id BIGINT NOT NULL REFERENCES wedding_event(id),
  PRIMARY KEY (rsvp_id, event_id)
);

CREATE TABLE wedding_wish (
  id BIGSERIAL PRIMARY KEY,
  guest_name VARCHAR(100) NOT NULL,
  message VARCHAR(500) NOT NULL,
  approved BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_rsvp_attending ON rsvp(attending);
CREATE INDEX idx_wish_approved_created ON wedding_wish(approved, created_at DESC);

INSERT INTO wedding_event(title, starts_at, venue, address, description, dress_code, event_type) VALUES
('Haldi', '2099-01-01T09:30:00+05:30', 'Venue name', 'Venue address', 'A morning of marigolds, music, and joyful blessings.', 'Yellow and sunshine', 'HALDI'),
('Mehendi', '2099-01-01T14:00:00+05:30', 'Venue name', 'Venue address', 'An afternoon of henna, music, and celebration.', 'Green and festive', 'MEHENDI'),
('Sangeet', '2099-01-01T19:00:00+05:30', 'Venue name', 'Venue address', 'Enjoy music, performances, and dancing together.', 'Festive Indian attire', 'SANGEET'),
('Wedding Ceremony', '2099-01-02T10:30:00+05:30', 'Venue name', 'Venue address', 'Celebrate a new beginning with family and friends.', 'Traditional Maharashtrian', 'WEDDING'),
('Reception', '2099-01-02T19:00:00+05:30', 'Venue name', 'Venue address', 'Enjoy dinner, music, and a festive evening.', 'Formal festive', 'RECEPTION');
