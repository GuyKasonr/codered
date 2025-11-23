export interface User {
  id: string;
  name?: string;
  age?: number;
  gender?: string;
  pictureUrl?: string;
  voiceCommand?: string;
  decoyApp?: string;
  createdAt: Date;
}

