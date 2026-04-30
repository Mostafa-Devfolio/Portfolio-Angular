export interface IHeadFoot {
  social: Social;
  _id: string;
  __v: number;
  desc: string;
  email: string;
  location: string;
  rights: string;
  title: string;
}

export interface Social {
  linkedin: string;
  fiverr: string;
  website: string;
  github: string;
}
