export interface IServices {
  banner: Banner;
  _id: string;
  services: Service[];
  __v: number;
}

export interface Banner {
  header: string;
  desc: string;
}

export interface Service {
  title: string;
  desc: string;
  icon: string;
  color: string;
  _id: string;
}
