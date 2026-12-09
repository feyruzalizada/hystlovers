import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { backgroundAudioUrl, getBrand, getShop, getSiteTexts, signupPopupImageUrl } from "@/lib/cms";
import { isLocale, locales } from "@/lib/i18n";
import { I18nProvider } from "@/components/I18nProvider";
import { FormValidation } from "@/components/FormValidation";
import { ShopProvider } from "@/components/ShopProvider";
import { CartProvider } from "@/components/CartProvider";
import CartDrawer from "@/components/CartDrawer";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackgroundAudio from "@/components/BackgroundAudio";
import SignupPopup from "@/components/SignupPopup";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    // No description here: the source shop sets one only on the six pages that
    // have their own, and a layout-wide default would leak onto the rest.
    title: { default: "Hystlovers", template: "%s — Hystlovers" },
    // Search engines need hreflang links with the full address, not just the path.
    metadataBase: process.env.SERVER_URL ? new URL(process.env.SERVER_URL) : undefined,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const [shop, messages, brand] = await Promise.all([getShop(locale), getSiteTexts(locale), getBrand(locale)]);

  return (
    <html lang={locale} className="h-full" data-scroll-behavior="smooth">
      <head>
        <meta name="theme-color" content="#1c1c1c" />
      </head>
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body> before React loads. */}
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink antialiased" suppressHydrationWarning>
        <I18nProvider locale={locale} messages={messages}>
          <ShopProvider shop={shop}>
            <CartProvider
              shipping={{
                freeShippingThreshold: shop.freeShippingThreshold,
                shippingFee: shop.shippingFee,
              }}
            >
              <Header navigation={shop.navigation} announcement={brand.announcement} />
              <main className="flex-1">{children}</main>
              <Footer groups={shop.footer} brand={brand} />
              <CartDrawer />
              <FormValidation />
              {backgroundAudioUrl(brand) && <BackgroundAudio src={backgroundAudioUrl(brand)!} />}
              {brand.signupPopupEnabled !== false && (
                <SignupPopup
                  image={signupPopupImageUrl(brand)}
                  title={brand.signupPopupTitle ?? null}
                  text={brand.signupPopupText ?? null}
                />
              )}
            </CartProvider>
          </ShopProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
