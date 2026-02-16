import type { Job } from '../types/job';

export const jobs: Job[] = [ ... ];

export interface Job {
  id: string;
  title: string;
  location: string;
  degree: string;              // "Required Degree"
  type?: string;               // keep your original "type" field if you want
  roles: string[];
  responsibilities: string[];
}