export interface LeakedCredential {
  service: string;
  domain: string;
  fakePassword: string;
  exposed: boolean;
}