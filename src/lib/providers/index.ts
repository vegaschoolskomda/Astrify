import type { ProviderStatusInfo } from "@/lib/types";

export interface ProviderAdapterResult<T> {
  configured: boolean;
  status: "ok" | "unconfigured" | "error";
  message: string;
  data?: T;
}

export function getProviderStatuses(): ProviderStatusInfo[] {
  const paymentConfigured = Boolean(
    process.env.PAYMENT_API_KEY &&
      process.env.PAYMENT_MERCHANT_CODE &&
      process.env.PAYMENT_WEBHOOK_SECRET
  );
  const routerConfigured = Boolean(
    process.env.AI_ROUTER_BASE_URL && process.env.AI_ROUTER_API_KEY
  );
  const botConfigured = Boolean(
    process.env.BOT_PROVIDER_BASE_URL && process.env.BOT_PROVIDER_API_KEY
  );
  const cloudConfigured = Boolean(
    process.env.CLOUD_PROVIDER_BASE_URL && process.env.CLOUD_PROVIDER_API_KEY
  );
  const otpConfigured = Boolean(
    process.env.OTP_PROVIDER_BASE_URL && process.env.OTP_PROVIDER_API_KEY
  );

  return [
    {
      key: "payment",
      name: "Payment Gateway",
      configured: paymentConfigured,
      envKeys: [
        "PAYMENT_PROVIDER_NAME",
        "PAYMENT_API_KEY",
        "PAYMENT_MERCHANT_CODE",
        "PAYMENT_WEBHOOK_SECRET",
      ],
      message: paymentConfigured
        ? "Kredensial provider pembayaran tersedia di server."
        : "Belum dikonfigurasi. Transaksi otomatis dan verifikasi webhook belum aktif.",
    },
    {
      key: "router",
      name: "AI Router Provider",
      configured: routerConfigured,
      envKeys: ["AI_ROUTER_BASE_URL", "AI_ROUTER_API_KEY"],
      message: routerConfigured
        ? "Kredensial upstream AI API tersedia di server."
        : "Belum dikonfigurasi. Pemanggilan model AI eksternal belum terhubung.",
    },
    {
      key: "bot",
      name: "WhatsApp Bot Provider",
      configured: botConfigured,
      envKeys: ["BOT_PROVIDER_BASE_URL", "BOT_PROVIDER_API_KEY"],
      message: botConfigured
        ? "Endpoint provider WhatsApp Bot tersedia di server."
        : "Belum dikonfigurasi. Koneksi instance bot ke nomor WhatsApp belum aktif.",
    },
    {
      key: "cloud",
      name: "Cloud Provider",
      configured: cloudConfigured,
      envKeys: ["CLOUD_PROVIDER_BASE_URL", "CLOUD_PROVIDER_API_KEY"],
      message: cloudConfigured
        ? "Endpoint provider cloud tersedia di server."
        : "Belum dikonfigurasi. Provisioning VPS dan hosting otomatis belum aktif.",
    },
    {
      key: "otp",
      name: "OTP Provider",
      configured: otpConfigured,
      envKeys: ["OTP_PROVIDER_BASE_URL", "OTP_PROVIDER_API_KEY"],
      message: otpConfigured
        ? "Endpoint provider OTP resmi tersedia di server."
        : "Belum dikonfigurasi. Alokasi nomor virtual dan pembacaan OTP belum aktif.",
    },
  ];
}

export const paymentProviderAdapter = {
  isConfigured(): boolean {
    return Boolean(
      process.env.PAYMENT_API_KEY &&
        process.env.PAYMENT_MERCHANT_CODE &&
        process.env.PAYMENT_WEBHOOK_SECRET
    );
  },
  async createCharge(): Promise<ProviderAdapterResult<{ paymentUrl: string; providerRef: string }>> {
    if (!this.isConfigured()) {
      return {
        configured: false,
        status: "unconfigured",
        message:
          "Payment gateway resmi belum dikonfigurasi pada environment server. Tidak ada tagihan eksternal yang dibuat.",
      };
    }
    return {
      configured: true,
      status: "error",
      message:
        "Hubungkan implementasi SDK provider pembayaran resmi sesuai merchant akunmu di src/lib/providers/index.ts.",
    };
  },
};

export const otpProviderAdapter = {
  isConfigured(): boolean {
    return Boolean(
      process.env.OTP_PROVIDER_BASE_URL && process.env.OTP_PROVIDER_API_KEY
    );
  },
  async allocateNumber(): Promise<
    ProviderAdapterResult<{ virtualNumber: string; providerOrderRef: string }>
  > {
    if (!this.isConfigured()) {
      return {
        configured: false,
        status: "unconfigured",
        message:
          "Provider OTP resmi belum dikonfigurasi di server. Nomor tidak dapat dialokasikan secara otomatis.",
      };
    }
    return {
      configured: true,
      status: "error",
      message:
        "Implementasikan pemanggilan endpoint provider OTP resmi di src/lib/providers/index.ts.",
    };
  },
};

export const routerProviderAdapter = {
  isConfigured(): boolean {
    return Boolean(
      process.env.AI_ROUTER_BASE_URL && process.env.AI_ROUTER_API_KEY
    );
  },
};

export const botProviderAdapter = {
  isConfigured(): boolean {
    return Boolean(
      process.env.BOT_PROVIDER_BASE_URL && process.env.BOT_PROVIDER_API_KEY
    );
  },
};

export const cloudProviderAdapter = {
  isConfigured(): boolean {
    return Boolean(
      process.env.CLOUD_PROVIDER_BASE_URL && process.env.CLOUD_PROVIDER_API_KEY
    );
  },
};
