// src/app/models/user.model.ts
export interface User {
  id?: number;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  address?: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
  };
  createdAt?: Date;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterData extends LoginCredentials {
  firstName: string;
  lastName: string;
  confirmPassword: string;
}
