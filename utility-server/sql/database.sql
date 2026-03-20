-- public.access_keys definition

-- Drop table

-- DROP TABLE public.access_keys;

CREATE TABLE public.access_keys (
	id UUID NOT NULL DEFAULT gen_random_uuid(),
	posted_on TIMESTAMP NOT NULL DEFAULT now():::TIMESTAMP,
	last_edited TIMESTAMP NOT NULL DEFAULT now():::TIMESTAMP,
	rowid INT8 NOT VISIBLE NOT NULL DEFAULT unique_rowid(),
	username VARCHAR NOT NULL,
	level VARCHAR NOT NULL,
	key JSONB NOT NULL,
	CONSTRAINT master_keys_pkey PRIMARY KEY (rowid ASC)
);


-- public.email_log definition

-- Drop table

-- DROP TABLE public.email_log;

CREATE TABLE public.email_log (
	rowid INT8 NOT VISIBLE NOT NULL DEFAULT unique_rowid(),
	id UUID NOT NULL DEFAULT gen_random_uuid(),
	posted_on TIMESTAMP NOT NULL DEFAULT now():::TIMESTAMP,
	last_edited TIMESTAMP NOT NULL DEFAULT now():::TIMESTAMP,
	source JSONB NOT NULL,
	message JSONB NOT NULL,
	subject JSONB NOT NULL,
	reply_address JSONB NOT NULL,
	CONSTRAINT email_log_pkey PRIMARY KEY (rowid ASC)
);


-- public.email_server_log definition

-- Drop table

-- DROP TABLE public.email_server_log;

CREATE TABLE public.email_server_log (
	id UUID NOT NULL DEFAULT gen_random_uuid(),
	posted_on TIMESTAMP NOT NULL DEFAULT now():::TIMESTAMP,
	last_edited TIMESTAMP NOT NULL DEFAULT now():::TIMESTAMP,
	event_type VARCHAR NOT NULL,
	message VARCHAR NOT NULL,
	level VARCHAR NOT NULL,
	request JSONB NOT NULL,
	response JSONB NOT NULL,
	rowid INT8 NOT VISIBLE NOT NULL DEFAULT unique_rowid(),
	CONSTRAINT email_server_log_pkey PRIMARY KEY (rowid ASC)
);