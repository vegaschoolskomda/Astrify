export type UserRole = "CUSTOMER" | "ADMIN";

export type ServiceAccessType = "PROFESSIONAL" | "ACCOUNT_BASED" | "OTP_GUEST";

export type OrderMethod =
  | "WHATSAPP_FORM"
  | "DASHBOARD_CHECKOUT"
  | "OTP_GUEST_CHECKOUT";

export type FormFieldType =
  | "text"
  | "textarea"
  | "tel"
  | "email"
  | "select"
  | "url"
  | "date";

export interface ServiceFormFieldDef {
  name: string;
  label: string;
  type: FormFieldType;
  placeholder: string;
  required: boolean;
  helperText?: string;
  options?: string[];
}

export interface ServicePackageDef {
  slug: string;
  name: string;
  description: string;
  priceIdr: number | null;
  priceLabel: string;
  billingCycle?: string;
  features: string[];
  isHighlight?: boolean;
}

export interface ServiceDef {
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  accessType: ServiceAccessType;
  orderMethod: OrderMethod;
  requiresAuth: boolean;
  iconKey:
    | "globe"
    | "pen-tool"
    | "code"
    | "wrench"
    | "key-round"
    | "message-square"
    | "qr-code"
    | "server"
    | "smartphone";
  shortDesc: string;
  description: string;
  ctaLabel: string;
  ctaHref?: string;
  isFeatured: boolean;
  isActive: boolean;
  features: string[];
  requirements: string[];
  howItWorks: string[];
  packages: ServicePackageDef[];
  formTitle?: string;
  formDescription?: string;
  formFields?: ServiceFormFieldDef[];
  waTemplate?: string;
}

export interface ServiceCategoryDef {
  slug: string;
  name: string;
  description: string;
  accessGroup: ServiceAccessType;
}

export interface FaqDef {
  id: string;
  category: string;
  question: string;
  answer: string;
  sortOrder: number;
  isActive: boolean;
}

export interface TeamMemberDef {
  name: string;
  slug: string;
  role: string;
  image: string;
  focus: string;
}

export type OtpOrderStatus =
  | "PENDING_PAYMENT"
  | "PAID"
  | "NUMBER_ALLOCATED"
  | "WAITING_OTP"
  | "OTP_RECEIVED"
  | "COMPLETED"
  | "EXPIRED"
  | "FAILED"
  | "REFUNDED";

export interface OtpServiceOption {
  id: string;
  platform: string;
  countryCode: string;
  countryName: string;
  priceIdr: number | null;
  priceLabel: string;
  available: boolean;
  providerConfigured: boolean;
  note: string;
}

export interface ProviderStatusInfo {
  key: "payment" | "router" | "bot" | "cloud" | "otp";
  name: string;
  configured: boolean;
  envKeys: string[];
  message: string;
}

export interface PublicSiteSettings {
  brandName: string;
  slogan: string;
  brandStatement: string;
  whatsappNumber: string;
  contactEmail: string;
  location: string;
  heroTitle: string;
  heroSubtitle: string;
  announcementBanner: string;
  announcementEnabled: boolean;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  whatsapp?: string | null;
  role: UserRole;
  isActive: boolean;
  routerBalanceIdr: number;
  createdAt: string;
}

export interface StoredOrder {
  id: string;
  orderCode: string;
  userId: string | null;
  serviceSlug: string;
  serviceName: string;
  packageSlug: string | null;
  packageName: string | null;
  customerName: string;
  customerPhone: string | null;
  amountIdr: number;
  status: string;
  responses: Array<{ fieldName: string; fieldLabel: string; value: string }>;
  waMessage: string | null;
  whatsappUrl: string | null;
  confirmedByAdmin: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StoredTransaction {
  id: string;
  referenceCode: string;
  userId: string | null;
  orderCode: string | null;
  type: string;
  amountIdr: number;
  method: string | null;
  status: string;
  verifiedByServer: boolean;
  createdAt: string;
}

export interface StoredApiKey {
  id: string;
  userId: string;
  name: string;
  keyPrefix: string;
  keyHash: string;
  isActive: boolean;
  lastUsedAt: string | null;
  revokedAt: string | null;
  createdAt: string;
}

export interface StoredBotInstance {
  id: string;
  userId: string;
  name: string;
  botType: "PERSONAL" | "GROUP" | "STORE";
  phoneNumber: string | null;
  status:
    | "PENDING"
    | "PROCESSING"
    | "CONNECTED"
    | "DISCONNECTED"
    | "EXPIRED"
    | "SUSPENDED";
  webhookUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface StoredPaymentApp {
  id: string;
  userId: string;
  businessName: string;
  businessType: string;
  websiteUrl: string | null;
  contactPhone: string;
  description: string;
  status:
    | "PENDING"
    | "UNDER_REVIEW"
    | "APPROVED"
    | "REJECTED"
    | "PROCESSING"
    | "ACTIVE";
  reviewerNote: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface StoredCloudInstance {
  id: string;
  userId: string;
  name: string;
  serviceKind: string;
  region: string;
  packageName: string;
  status:
    | "PENDING"
    | "PROVISIONING"
    | "RUNNING"
    | "STOPPED"
    | "SUSPENDED"
    | "EXPIRED";
  createdAt: string;
  updatedAt: string;
}

export interface StoredOtpOrder {
  id: string;
  orderCode: string;
  trackingTokenHash: string;
  customerName: string;
  platformName: string;
  countryCode: string;
  countryName: string;
  virtualNumber: string | null;
  otpCode: string | null;
  amountIdr: number;
  status: OtpOrderStatus;
  failureReason: string | null;
  refundPolicyNote: string;
  expiresAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface StoredAuditLog {
  id: string;
  actorId: string | null;
  actorEmail: string | null;
  action: string;
  targetType: string;
  targetId: string | null;
  createdAt: string;
}
