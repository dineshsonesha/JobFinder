export interface Job {
  id: string;
  _id?: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  description: string;
  postedAt: string;
  match?: string;
  experience?: string;
  workType?: string;
  requirements?: string[];
  tags?: string[];
  logoLetter?: string;
  logoColor?: string;
  logoImage?: string;
  easyApply?: boolean;
  urgent?: boolean;
}
