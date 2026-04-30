export interface IHome {
  banner: Banner;
  about: About;
  _id: string;
  __v: number;
  languages: Language[];
}

export interface Banner {
  name: string;
  work: any[];
  buttonName: string;
}

export interface About {
  img: string;
  desc: string;
}

export interface Language {
  icon: string;
  title: string;
  skills: string[];
  _id: string;
}
