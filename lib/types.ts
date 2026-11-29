export type Role = "admin" | "coordinator" | "member";

export type Settings = {
  org_name: string;
  tagline: string;
  short_about: string;
  about: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  upi_id: string;
  upi_qr_url: string;
  pan: string;
  reg_number: string;
  urn_80g: string;
  approval_80g_date: string;
  approval_80g_validity: string;
  reg_12a: string;
  darpan: string;
  signatory_name: string;
  signatory_title: string;
  established_year: string;
  receipt_note: string;
  show_80g: boolean;
  facebook: string;
  instagram: string;
  youtube: string;
  x: string;
};

export type Profile = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: Role;
  status: "active" | "suspended";
  created_at: string;
};

export type Member = {
  id: string;
  code: string;
  user_id: string | null;
  name: string;
  email: string | null;
  phone: string | null;
  designation: string;
  team: "leadership" | "member" | "volunteer";
  status: "active" | "inactive";
  city: string | null;
  state: string | null;
  blood_group: string | null;
  dob: string | null;
  joined_on: string;
  valid_until: string | null;
  address: string | null;
  photo_url: string | null;
  is_public: boolean;
  sort_order: number;
  created_at: string;
};

export type Application = {
  id: string;
  kind: "volunteer" | "member";
  name: string;
  email: string | null;
  phone: string;
  city: string | null;
  message: string | null;
  status: "pending" | "approved" | "declined";
  member_id: string | null;
  reviewed_at: string | null;
  created_at: string;
};

export type Campaign = {
  id: string;
  slug: string;
  title: string;
  location: string | null;
  goal: number | null;
  image_url: string | null;
  summary: string | null;
  story: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  raised?: number;
};

export type Donation = {
  id: string;
  receipt_no: string;
  donor_name: string;
  email: string | null;
  phone: string | null;
  pan: string | null;
  address: string | null;
  city: string | null;
  amount: number;
  campaign_id: string | null;
  mode: "UPI" | "CASH" | "BANK" | "CHEQUE" | "OTHER";
  reference: string | null;
  donated_on: string;
  status: "paid" | "refunded";
  is_80g: boolean;
  anonymous: boolean;
  show_publicly: boolean;
  note: string | null;
  created_at: string;
  campaigns?: { title: string } | null;
};

export type EventItem = {
  id: string;
  title: string;
  starts_at: string;
  location: string | null;
  image_url: string | null;
  summary: string | null;
  details: string | null;
  status: "upcoming" | "held" | "cancelled";
};

export type NewsItem = {
  id: string;
  title: string;
  category: string;
  published_at: string;
  image_url: string | null;
  excerpt: string | null;
  body: string | null;
  is_published: boolean;
};

export type GalleryItem = {
  id: string;
  title: string;
  album: string | null;
  kind: "photo" | "video";
  image_url: string | null;
  youtube_url: string | null;
  is_published: boolean;
};

export type Story = { id: string; quote: string; person: string; context: string | null; is_published: boolean };
export type Partner = { id: string; name: string; url: string | null; sort_order: number };
export type DocumentItem = {
  id: string;
  title: string;
  category: string;
  year: string | null;
  file_url: string;
  summary: string | null;
  created_at: string;
};
export type Message = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
};
