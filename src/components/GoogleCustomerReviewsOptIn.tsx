'use client'

import { useEffect } from 'react'

/**
 * Google Kundeanmeldelser – opt-in (survey).
 * Vises på ordrebekræftelsen. Google spørger kunden, om de vil modtage
 * en anmeldelses-undersøgelse på mail efter levering.
 * Dokumentation: Merchant Center → Kundeanmeldelser → Konfigurer integration.
 */

const MERCHANT_ID = 5830959542

type Props = {
  orderId: string
  email?: string | null
  deliveryCountry?: string | null
  estimatedDeliveryDate: string // YYYY-MM-DD
  gtins?: string[]
}

declare global {
  interface Window {
    renderOptIn?: () => void
    gapi?: any
  }
}

export default function GoogleCustomerReviewsOptIn({
  orderId,
  email,
  deliveryCountry,
  estimatedDeliveryDate,
  gtins = [],
}: Props) {
  useEffect(() => {
    if (!email) return // uden e-mail kan Google ikke sende undersøgelsen

    window.renderOptIn = function () {
      window.gapi.load('surveyoptin', function () {
        try {
          window.gapi.surveyoptin.render({
            merchant_id: MERCHANT_ID,
            order_id: orderId,
            email: email,
            delivery_country: deliveryCountry || 'DK',
            estimated_delivery_date: estimatedDeliveryDate,
            ...(gtins.length ? { products: gtins.map((g) => ({ gtin: g })) } : {}),
          })
        } catch (e) {
          // fejler stille – må aldrig forstyrre kvitteringen
        }
      })
    }

    // Undgå dubletter hvis komponenten remounter
    const existing = document.getElementById('gcr-optin-script')
    if (existing) {
      window.renderOptIn?.()
      return
    }

    const s = document.createElement('script')
    s.id = 'gcr-optin-script'
    s.src = 'https://apis.google.com/js/platform.js?onload=renderOptIn'
    s.async = true
    s.defer = true
    document.body.appendChild(s)
  }, [orderId, email, deliveryCountry, estimatedDeliveryDate, gtins])

  return null
}
