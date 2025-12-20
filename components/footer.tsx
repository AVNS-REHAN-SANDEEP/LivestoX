"use client"

import { Mail, Phone, MapPin } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">{t("contactUs")}</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 text-blue-600" />
                <div>
                  <div className="font-medium">{t("helpline")}</div>
                  <div>1800-XXX-XXXX (24x7)</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 text-blue-600" />
                <div>
                  <div className="font-medium">{t("emailSupport")}</div>
                  <div>support@nlhms.gov.in</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-blue-600" />
                <div>
                  <div className="font-medium">{t("headOffice")}</div>
                  <div>Krishi Bhawan, New Delhi - 110001</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">{t("quickLinks")}</h3>
            <div className="space-y-2 text-sm">
              <Link href="/privacy-policy" className="block text-gray-600 hover:text-blue-700 transition-colors">
                {t("privacyPolicy")}
              </Link>
              <Link href="#" className="block text-gray-600 hover:text-blue-700 transition-colors">
                {t("termsConditionsLink")}
              </Link>
              <Link href="#" className="block text-gray-600 hover:text-blue-700 transition-colors">
                {t("faqs")}
              </Link>
              <Link href="#" className="block text-gray-600 hover:text-blue-700 transition-colors">
                {t("accessibility")}
              </Link>
              <Link href="#" className="block text-gray-600 hover:text-blue-700 transition-colors">
                {t("sitemap")}
              </Link>
            </div>
          </div>

          {/* Raise a Query */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">{t("raiseQuery")}</h3>
            <p className="text-sm text-gray-600 mb-4">{t("queryDescription")}</p>
            <Link
              href="#"
              className="inline-block px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
            >
              {t("submitQuery")}
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
            <div className="text-center md:text-left">
              © 2025 {t("govt")}, {t("dept")}. {t("allRightsReserved")}
            </div>
            <div className="text-center md:text-right">
              <span className="text-xs">{t("bestViewed")}</span>
            </div>
          </div>
          <div className="mt-4 text-xs text-gray-500 text-center md:text-left">{t("govtInitiative")}</div>
        </div>
      </div>
    </footer>
  )
}
