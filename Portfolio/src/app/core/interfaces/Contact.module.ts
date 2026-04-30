export interface IContact {
  banner: Banner;
  details: Details;
  locationMe: LocationMe;
  _id: string;
  __v: number;
}

export interface Banner {
  header: string;
  content: string;
}

export interface Details {
  header: string;
  details: string;
  email: string;
}

export interface LocationMe {
  header: string;
  details: string;
  location: string;
}
