export interface IAbout {
  banner: Banner;
  about: About;
  _id: string;
  __v: number;
}

export interface Banner {
  desc: string;
  title: string;
}

export interface About {
  exp: Exp[];
  header: string;
  desc: string;
  expTitle: string;
}

export interface Exp {
  expHeader: string;
  expDate: string;
  expDesc: string;
  _id: string;
}
