// Single source of truth for Foodwud phone numbers, used by the contact section,
// footer and floating WhatsApp button.

export const TOLL_FREE = { display: '1800 889 4762', tel: 'tel:18008894762' }

export const WHATSAPP = {
  display: '+91 90312 32418',
  tel: 'tel:+919031232418',
  number: '919031232418',
}

export const PHONE = { display: '+91 97092 61965', tel: 'tel:+919709261965' }

export const WHATSAPP_MESSAGE = "Hi Foodwud, I'd like to know more about your products."

export const whatsappLink = (message: string = WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(message)}`

export const phoneLines: { tag: string; display: string; href: string; external?: boolean }[] = [
  { tag: 'Toll Free', display: TOLL_FREE.display, href: TOLL_FREE.tel },
  { tag: 'WhatsApp', display: WHATSAPP.display, href: whatsappLink(), external: true },
  { tag: 'Phone', display: PHONE.display, href: PHONE.tel },
]
