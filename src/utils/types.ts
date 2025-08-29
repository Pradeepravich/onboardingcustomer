export interface Customer {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
}

export interface OnboardingData {
  id: string;
  account: {
    email: string;
    password: string;
  };
  profile: {
    firstName: string;
    lastName: string;
    age: number | '';
  };
  status: string;
}
