ALTER TABLE responses ADD COLUMN expires integer;
ALTER TABLE responses ADD COLUMN until_ms integer;
ALTER TABLE responses ADD COLUMN receipt text;
CREATE INDEX response_expiry ON responses(expires);
CREATE UNIQUE INDEX response_receipt ON responses(release, receipt);
