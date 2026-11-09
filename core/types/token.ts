export interface RequestLogin {
  url: string;
  method: string;
  body: {
    username: string,
    password: string,
    expiresInMins: number
  }
}

export interface ResponseLogin {
  accessToken: string;
  refreshToken: string;
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
}