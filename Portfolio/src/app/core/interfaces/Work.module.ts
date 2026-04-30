export interface IWork {
  banner: Banner;
  _id: string;
  projects: Project[];
  __v: number;
}

export interface Banner {
  img: any[];
  header: string;
  content: string;
}

export interface Project {
  title: string;
  desc: string;
  url: string;
  img: string;
  tech: [string];
  isDeleted: boolean;
  _id: string;
}
