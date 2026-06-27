// Auth Types
export interface AuthenticationResult {
    userId: string;
    email: string;
    token: string;
    // roles: UserRole[];
}

export interface UserProfileResult {
    userId: string;
    email: string;
    phoneNumber: string;
    firstname: string;
    lastname: string;
    roles: UserRole[];
    status: UserStatus;
    registeredAt: string;
    lastLoginAt: string | null;
}

// Gym Plan Types
export interface GymPlanResult {
    planId: string;
    name: string;
    description: string;
    price: number;
    currency: 'NGN' | 'USD';
    billingFrequency: 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
    durationInDays: number;
    features: string[];
}

// Membership Types
export interface SubscriptionResult {
    membershipId: string;
    paymentId: string;
    paymentReference: string;
    membershipStatus: MembershipStatus;
    redirectUrl: string;
}

export interface MembershipResult {
    membershipId: string;
    userId: string;
    planId: string;
    planName: string;
    status: MembershipStatus;
    startDate: string | null;
    endDate: string | null;
    lastPaymentDate: string | null;
    isActive: boolean;
    isExpired: boolean;
}

// Payment Types
export interface PaymentHistoryResult {
    paymentId: string;
    paymentReference: string;
    amount: number;
    currency: 'NGN' | 'USD';
    paymentType: 'SINGLE_PAYMENT' | 'SUBSCRIPTION';
    paymentStatus: PaymentStatus;
    description: string;
    providerReference: string | null;
    createdAt: string;
}

// Enum Types
export type UserRole = 'MEMBER' | 'ADMIN';
export type UserStatus = 'ACTIVE' | 'SUSPENDED' | 'DELETED';
export type MembershipStatus = 'PENDING' | 'ACTIVE' | 'PAUSED' | 'EXPIRED' | 'CANCELLED';
export type PaymentStatus = 'PENDING' | 'REQUESTED' | 'SUCCESS' | 'FAILED';

