export interface Member {
  id: string;
  firstName: string;
  lastName: string;
  relation: 'Father' | 'Mother' | 'Son' | 'Daughter' | 'Grandparent' | 'Relative' | 'Friend' | 'Other';
  birthday?: Date;
  email?: string;
  phoneNumber?: string;
  avatarUrl?: string; // URL or base64 string
}
