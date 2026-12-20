import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import {
  DEFAULT_SITE_SETTINGS,
  INITIAL_FAQS,
  INITIAL_SERVICES,
  OTP_OPTIONS_CATALOG,
  SERVICE_CATEGORIES,
} from "./catalog";
import type {
  FaqDef,
  OtpServiceOption,
  PublicSiteSettings,
  ServiceCategoryDef,
  ServiceDef,
  StoredApiKey,
  StoredAuditLog,
  StoredBotInstance,
  StoredCloudInstance,
  StoredOrder,
  StoredOtpOrder,
  StoredPaymentApp,
  StoredTransaction,
  UserRole,
} from "./types";
import { hashPassword } from "./security";

export interface StoredUserRecord {
  id: string;
  name: string;
  email: string;
  whatsapp: string | null;
  passwordHash: string;
  role: UserRole;
  isActive: boolean;
  routerBalanceIdr: number;
  createdAt: string;
}

export interface StoredSessionRecord {
  id: string;
  userId: string;
  tokenHash: string;
  expiresAt: string;
  createdAt: string;
}

export interface StoredPasswordResetRecord {
  id: string;
  userId: string;
  tokenHash: string;
  expiresAt: string;
  usedAt: string | null;
  createdAt: string;
}

export interface AstrifyDataStore {
  version: number;
  settings: PublicSiteSettings;
  categories: ServiceCategoryDef[];
  services: ServiceDef[];
  faqs: FaqDef[];
  otpOptions: OtpServiceOption[];
  users: StoredUserRecord[];
  sessions: StoredSessionRecord[];
  passwordResets: StoredPasswordResetRecord[];
  orders: StoredOrder[];
  transactions: StoredTransaction[];
  apiKeys: StoredApiKey[];
  botInstances: StoredBotInstance[];
  paymentApplications: StoredPaymentApp[];
  cloudInstances: StoredCloudInstance[];
  otpOrders: StoredOtpOrder[];
  auditLogs: StoredAuditLog[];
}

const DATA_FILE = path.join(process.cwd(), ".astrify-data.json");

const globalForStore = globalThis as typeof globalThis & {
  __astrifyMemoryStore?: AstrifyDataStore;
};

function createInitialStore(): AstrifyDataStore {
  const users: StoredUserRecord[] = [];
  const seedAdminEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const seedAdminPassword = process.env.SEED_ADMIN_PASSWORD;

  if (seedAdminEmail && seedAdminPassword && seedAdminPassword.length >= 8) {
    users.push({
      id: `usr_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`,
      name: "Admin Astrify",
      email: seedAdminEmail,
      whatsapp: DEFAULT_SITE_SETTINGS.whatsappNumber,
      passwordHash: hashPassword(seedAdminPassword),
      role: "ADMIN",
      isActive: true,
      routerBalanceIdr: 0,
      createdAt: new Date().toISOString(),
    });
  }

  return {
    version: 1,
    settings: { ...DEFAULT_SITE_SETTINGS },
    categories: SERVICE_CATEGORIES.map((c) => ({ ...c })),
    services: INITIAL_SERVICES.map((s) => ({ ...s })),
    faqs: INITIAL_FAQS.map((f) => ({ ...f })),
    otpOptions: OTP_OPTIONS_CATALOG.map((o) => ({ ...o })),
    users,
    sessions: [],
    passwordResets: [],
    orders: [],
    transactions: [],
    apiKeys: [],
    botInstances: [],
    paymentApplications: [],
    cloudInstances: [],
    otpOrders: [],
    auditLogs: [],
  };
}

export function readStore(): AstrifyDataStore {
  try {
    if (typeof fs.existsSync === "function" && fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, "utf8");
      const parsed = JSON.parse(raw) as Partial<AstrifyDataStore>;
      const defaults = createInitialStore();
      const hydrated: AstrifyDataStore = {
        version: 1,
        settings: { ...defaults.settings, ...(parsed.settings ?? {}) },
        categories: Array.isArray(parsed.categories) && parsed.categories.length > 0
          ? parsed.categories
          : defaults.categories,
        services: Array.isArray(parsed.services) && parsed.services.length > 0
          ? parsed.services
          : defaults.services,
        faqs: Array.isArray(parsed.faqs) ? parsed.faqs : defaults.faqs,
        otpOptions: Array.isArray(parsed.otpOptions)
          ? parsed.otpOptions
          : defaults.otpOptions,
        users: Array.isArray(parsed.users) ? parsed.users : defaults.users,
        sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
        passwordResets: Array.isArray(parsed.passwordResets) ? parsed.passwordResets : [],
        orders: Array.isArray(parsed.orders) ? parsed.orders : [],
        transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
        apiKeys: Array.isArray(parsed.apiKeys) ? parsed.apiKeys : [],
        botInstances: Array.isArray(parsed.botInstances) ? parsed.botInstances : [],
        paymentApplications: Array.isArray(parsed.paymentApplications)
          ? parsed.paymentApplications
          : [],
        cloudInstances: Array.isArray(parsed.cloudInstances) ? parsed.cloudInstances : [],
        otpOrders: Array.isArray(parsed.otpOrders) ? parsed.otpOrders : [],
        auditLogs: Array.isArray(parsed.auditLogs) ? parsed.auditLogs : [],
      };
      globalForStore.__astrifyMemoryStore = hydrated;
      return hydrated;
    }
  } catch {
    // Fallback to in-memory store on read-only serverless runtimes (e.g. Cloudflare Workers)
  }

  if (globalForStore.__astrifyMemoryStore) {
    return globalForStore.__astrifyMemoryStore;
  }

  const fresh = createInitialStore();
  globalForStore.__astrifyMemoryStore = fresh;
  writeStore(fresh);
  return fresh;
}

export function writeStore(store: AstrifyDataStore): void {
  globalForStore.__astrifyMemoryStore = store;
  try {
    if (typeof fs.writeFileSync === "function" && typeof fs.renameSync === "function") {
      const tmpFile = `${DATA_FILE}.tmp`;
      fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), "utf8");
      fs.renameSync(tmpFile, DATA_FILE);
    }
  } catch {
    // Ignore filesystem write failures on read-only serverless runtimes (e.g. Cloudflare Workers)
  }
}

export function appendAuditLog(
  store: AstrifyDataStore,
  params: {
    actorId: string | null;
    actorEmail: string | null;
    action: string;
    targetType: string;
    targetId?: string | null;
  }
): void {
  store.auditLogs.unshift({
    id: `log_${crypto.randomUUID().replace(/-/g, "").slice(0, 12)}`,
    actorId: params.actorId,
    actorEmail: params.actorEmail,
    action: params.action,
    targetType: params.targetType,
    targetId: params.targetId ?? null,
    createdAt: new Date().toISOString(),
  });
  if (store.auditLogs.length > 200) {
    store.auditLogs = store.auditLogs.slice(0, 200);
  }
}

export function makeId(prefix: string): string {
  return `${prefix}_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
}

export function getPublicSettings(): PublicSiteSettings {
  return readStore().settings;
}

export function getAllServices(options?: { activeOnly?: boolean }): ServiceDef[] {
  const list = readStore().services;
  if (options?.activeOnly) {
    return list.filter((s) => s.isActive);
  }
  return list;
}

export function getServiceBySlug(slug: string): ServiceDef | null {
  return readStore().services.find((s) => s.slug === slug) ?? null;
}

export function getCategories(): ServiceCategoryDef[] {
  return readStore().categories;
}

export function getFaqs(options?: { activeOnly?: boolean }): FaqDef[] {
  const faqs = [...readStore().faqs].sort((a, b) => a.sortOrder - b.sortOrder);
  return options?.activeOnly ? faqs.filter((f) => f.isActive) : faqs;
}

export function getOtpOptions(): OtpServiceOption[] {
  return readStore().otpOptions;
}
