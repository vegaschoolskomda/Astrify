import { PrismaClient, ServiceAccessType, OrderMethod, FormFieldType } from "@prisma/client";
import {
  DEFAULT_SITE_SETTINGS,
  INITIAL_FAQS,
  INITIAL_SERVICES,
  SERVICE_CATEGORIES,
} from "../src/lib/catalog";
import { hashPassword } from "../src/lib/security";

const prisma = new PrismaClient();

function mapFieldType(type: string): FormFieldType {
  switch (type) {
    case "textarea":
      return FormFieldType.TEXTAREA;
    case "tel":
      return FormFieldType.TEL;
    case "email":
      return FormFieldType.EMAIL;
    case "select":
      return FormFieldType.SELECT;
    case "url":
      return FormFieldType.URL;
    case "date":
      return FormFieldType.DATE;
    default:
      return FormFieldType.TEXT;
  }
}

async function main() {
  console.log("Seeding Astrify database...");

  // Site settings
  const settingEntries: Array<[string, string, string]> = [
    ["brandName", DEFAULT_SITE_SETTINGS.brandName, "Nama platform"],
    ["slogan", DEFAULT_SITE_SETTINGS.slogan, "Slogan utama"],
    ["brandStatement", DEFAULT_SITE_SETTINGS.brandStatement, "Brand statement"],
    ["whatsappNumber", DEFAULT_SITE_SETTINGS.whatsappNumber, "Nomor WhatsApp resmi tujuan formulir"],
    ["contactEmail", DEFAULT_SITE_SETTINGS.contactEmail, "Email kontak resmi"],
    ["location", DEFAULT_SITE_SETTINGS.location, "Lokasi operasional"],
    ["heroTitle", DEFAULT_SITE_SETTINGS.heroTitle, "Judul hero homepage"],
    ["heroSubtitle", DEFAULT_SITE_SETTINGS.heroSubtitle, "Subjudul hero homepage"],
  ];

  for (const [key, value, description] of settingEntries) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: { description },
      create: { key, value, description },
    });
  }

  // Categories
  const categoryMap = new Map<string, string>();
  for (let i = 0; i < SERVICE_CATEGORIES.length; i++) {
    const cat = SERVICE_CATEGORIES[i];
    const row = await prisma.serviceCategory.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        sortOrder: i + 1,
      },
      create: {
        slug: cat.slug,
        name: cat.name,
        description: cat.description,
        sortOrder: i + 1,
      },
    });
    categoryMap.set(cat.slug, row.id);
  }

  // Services, packages, and forms
  for (let i = 0; i < INITIAL_SERVICES.length; i++) {
    const svc = INITIAL_SERVICES[i];
    const categoryId = categoryMap.get(svc.categorySlug);
    if (!categoryId) continue;

    const serviceRow = await prisma.service.upsert({
      where: { slug: svc.slug },
      update: {
        categoryId,
        name: svc.name,
        shortDesc: svc.shortDesc,
        description: svc.description,
        accessType: svc.accessType as ServiceAccessType,
        orderMethod: svc.orderMethod as OrderMethod,
        requiresAuth: svc.requiresAuth,
        iconKey: svc.iconKey,
        features: svc.features,
        requirements: svc.requirements,
        howItWorks: svc.howItWorks,
        waTemplate: svc.waTemplate ?? null,
        isFeatured: svc.isFeatured,
        isActive: svc.isActive,
        sortOrder: i + 1,
      },
      create: {
        categoryId,
        slug: svc.slug,
        name: svc.name,
        shortDesc: svc.shortDesc,
        description: svc.description,
        accessType: svc.accessType as ServiceAccessType,
        orderMethod: svc.orderMethod as OrderMethod,
        requiresAuth: svc.requiresAuth,
        iconKey: svc.iconKey,
        features: svc.features,
        requirements: svc.requirements,
        howItWorks: svc.howItWorks,
        waTemplate: svc.waTemplate ?? null,
        isFeatured: svc.isFeatured,
        isActive: svc.isActive,
        sortOrder: i + 1,
      },
    });

    for (let j = 0; j < svc.packages.length; j++) {
      const pkg = svc.packages[j];
      await prisma.servicePackage.upsert({
        where: {
          serviceId_slug: {
            serviceId: serviceRow.id,
            slug: pkg.slug,
          },
        },
        update: {
          name: pkg.name,
          description: pkg.description,
          priceIdr: pkg.priceIdr,
          priceLabel: pkg.priceLabel,
          billingCycle: pkg.billingCycle ?? null,
          features: pkg.features,
          isHighlight: Boolean(pkg.isHighlight),
          sortOrder: j + 1,
        },
        create: {
          serviceId: serviceRow.id,
          slug: pkg.slug,
          name: pkg.name,
          description: pkg.description,
          priceIdr: pkg.priceIdr,
          priceLabel: pkg.priceLabel,
          billingCycle: pkg.billingCycle ?? null,
          features: pkg.features,
          isHighlight: Boolean(pkg.isHighlight),
          sortOrder: j + 1,
        },
      });
    }

    if (svc.formFields && svc.formFields.length > 0) {
      const existingForm = await prisma.serviceForm.findFirst({
        where: { serviceId: serviceRow.id },
      });
      const formRow = existingForm
        ? existingForm
        : await prisma.serviceForm.create({
            data: {
              serviceId: serviceRow.id,
              title: svc.formTitle ?? `Formulir ${svc.name}`,
              description: svc.formDescription ?? null,
            },
          });

      for (let k = 0; k < svc.formFields.length; k++) {
        const field = svc.formFields[k];
        await prisma.serviceFormField.upsert({
          where: {
            formId_name: {
              formId: formRow.id,
              name: field.name,
            },
          },
          update: {
            label: field.label,
            fieldType: mapFieldType(field.type),
            placeholder: field.placeholder,
            helperText: field.helperText ?? null,
            required: field.required,
            options: field.options ?? [],
            sortOrder: k + 1,
          },
          create: {
            formId: formRow.id,
            name: field.name,
            label: field.label,
            fieldType: mapFieldType(field.type),
            placeholder: field.placeholder,
            helperText: field.helperText ?? null,
            required: field.required,
            options: field.options ?? [],
            sortOrder: k + 1,
          },
        });
      }
    }
  }

  // FAQs
  for (const faq of INITIAL_FAQS) {
    await prisma.faq.upsert({
      where: { id: faq.id },
      update: {
        category: faq.category,
        question: faq.question,
        answer: faq.answer,
        sortOrder: faq.sortOrder,
        isActive: faq.isActive,
      },
      create: {
        id: faq.id,
        category: faq.category,
        question: faq.question,
        answer: faq.answer,
        sortOrder: faq.sortOrder,
        isActive: faq.isActive,
      },
    });
  }

  // Optional Admin bootstrap from environment only
  const adminEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (adminEmail && adminPassword && adminPassword.length >= 8) {
    await prisma.user.upsert({
      where: { email: adminEmail },
      update: {},
      create: {
        name: "Admin Astrify",
        email: adminEmail,
        whatsapp: DEFAULT_SITE_SETTINGS.whatsappNumber,
        passwordHash: hashPassword(adminPassword),
        role: "ADMIN",
      },
    });
    console.log(`Admin account ensured for ${adminEmail}`);
  } else {
    console.log("Skipped admin seed (set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD to create one).");
  }

  console.log("Seed finished.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
