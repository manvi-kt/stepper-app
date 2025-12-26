export type RootStackParamList = {
    Step1: undefined;
    Step2: {
      name: string;
      email: string;
      phone: string;
    }| undefined;
    Step3: {
      name: string;
      email: string;
      phone: string;
      plan: string;
      billing: 'monthly' | 'yearly';
    }|undefined;
    Step4: {
      name: string;
      email: string;
      phone: string;
      plan: string;
      billing: 'monthly' | 'yearly';
      addons: string[];
    }|undefined;
  };
  