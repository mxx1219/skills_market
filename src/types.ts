export interface GithubMetadata {
  login: string;
  avatar_url: string;
  name: string | null;
  description: string | null;
  company: string | null;
  blog: string | null;
  location: string | null;
  email: string | null;
  followers: number;
  is_verified: boolean;
  type: string;
  public_repos: number;
  public_gists: number;
  created_at: string;
  updated_at: string;
  twitter_username: string | null;
}

export interface Skill {
  name: string;
  skill_name: string;
  description: string;
  skill_path: string;
  github_url: string;
  installs?: number;
  skillId?: string;
}

export interface Repo {
  name: string;
  full_name: string;
  description: string;
  github_url: string;
  stars?: number;
  skills_count?: number;
  skills: Skill[];
}

export interface Source {
  login: string;
  ai_summary: string;
  ai_reason: string;
  github_metadata: GithubMetadata;
  market_category?: string;
  ai_summary_eng?: string;
  repos?: Repo[];
}

export interface TierInfo {
  name: string;
  description: string;
  sources: Source[];
}

export interface Tiers {
  "Tier-1": TierInfo;
  "Tier-2": TierInfo;
  "Tier-3": TierInfo;
  "Tier-4": TierInfo;
  [key: string]: TierInfo; // For flexibility
}
