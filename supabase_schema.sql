-- Users table (Managed by Supabase Auth, but we can extend public profile)
create table public.users (
  id uuid references auth.users not null primary key,
  wallet_address text unique,
  role text check (role in ('patient', 'doctor')),
  full_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Records metadata (Private, RLS protected)
create table public.records (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) not null,
  file_name text not null,
  file_type text not null,
  ipfs_cid text not null, -- Stores the encrypted file CID
  file_hash text not null, -- For integrity check
  encrypted_key text, -- Optional: wrapped key if using key exchange
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Access Requests (Doctor requesting access to Patient)
create table public.access_requests (
  id uuid default uuid_generate_v4() primary key,
  doctor_id uuid references public.users(id) not null,
  patient_id uuid references public.users(id) not null,
  status text check (status in ('pending', 'approved', 'denied', 'revoked')) default 'pending',
  request_note text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Interactions/Audit Logs (Off-chain supplement via LLM usage)
create table public.interactions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) not null,
  record_id uuid references public.records(id),
  interaction_type text not null, -- 'chat', 'summary', 'ocr'
  query_text text, -- The user's question (if applicable)
  ai_response_summary text, -- Summary of AI response (don't store full PHI if possible)
  timestamp timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.users enable row level security;
alter table public.records enable row level security;
alter table public.access_requests enable row level security;
alter table public.interactions enable row level security;

-- Policies (Examples)
-- Users can read their own profile
create policy "Users can view own profile" on public.users for select using (auth.uid() = id);

-- Patients can view their own records
create policy "Patients view own records" on public.records for select using (auth.uid() = user_id);

-- Doctors can request access
create policy "Doctors create requests" on public.access_requests for insert with check (auth.uid() = doctor_id);
-- Patients can view requests for them
create policy "Patients view requests" on public.access_requests for select using (auth.uid() = patient_id);
