'use client'

import { useEffect } from 'react'

/**
 * Google Kundeanmeldelser – badge.
 * Viser jeres samlede stjernevurdering nede i hjørnet på alle sider.
 * Badge'et dukker først op, når Google har godkendt kontoen og har indsamlet
 * nok anmeldelser – indtil da vises intet (helt normalt).
 */

const MERCHANT_ID = 5830959542

declare global {
  interface Window {
    renderBadge?: () => void
  }
}

export default function GoogleCustomerReviewsBadge() {
  useEffect(() => {
    if (document.getElementById('gcr-badge-script')) return

    window.renderBadge = function () {
      const container = document.createElement('div')
      document.body.appendChild(container)
      // @ts-ignore
      window.gapi?.load('ratingbadge', function () {
        // @ts-ignore
        window.gapi.ratingbadge.render(container, {
          merchant_id: MERCHANT_ID,
          position: 'BOTTOM_LEFT',
        })
      })
    }

    const s = document.createElement('script')
    s.id = 'gcr-badge-script'
    s.src = 'https://apis.google.com/js/platform.js?onload=renderBadge'
    s.async = true
    s.defer = true
    document.body.appendChild(s)
  }, [])

  return null
}
