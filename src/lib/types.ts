export interface Profile {
  id: string;
  display_name: string;
  xp: number;
  coins: number;
  streak: number;
  last_login: string | null;
  is_premium: boolean;
  voice: string;
  avatar_hue: number;
}

export interface Progress {
  story_id: string;
  paragraph: number;
  mode: 'read' | 'listen';
  seconds: number;
  finished: boolean;
  updated_at: string;
}

export interface Bookmark {
  id: string;
  story_id: string;
  paragraph: number;
  note: string;
  created_at: string;
}

export interface Collection {
  id: string;
  name: string;
  is_public: boolean;
  story_ids: string[];
  created_at: string;
}

export interface Daily {
  date: string;
  minutes_read: number;
  minutes_listened: number;
  stories_finished: number;
  completed: string[];
  awarded: string[];
}

export interface AmbientPreset {
  id: string;
  name: string;
  sounds: Record<string, number>;
  created_at: string;
}

export interface CommentRow {
  id: string;
  story_id: string;
  author: string;
  body: string;
  likes: number;
  flagged: boolean;
  created_at: string;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  created_at: string;
}

export interface Rating {
  id: string;
  story_id: string;
  rating: number;
  review: string;
  updated_at: string;
}

export interface Follow {
  id: number;
  creator_id: string;
  created_at: string;
}
