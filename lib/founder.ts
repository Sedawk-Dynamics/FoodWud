// Founder page content. Fill in `name`, `linkedin` and `bio` and the page updates.
// Anything left empty is simply not shown.

export const founder = {
  /** e.g. 'Firstname Lastname'. While empty, the page uses the title instead. */
  name: '',
  title: 'Founder & CEO',
  company: 'Foodwud Private Limited',
  photo: '/founder-image.jpeg',
  /** Full LinkedIn profile URL, e.g. 'https://www.linkedin.com/in/…'. Hidden while empty. */
  linkedin: '',

  /** Short line shown under the name in the page header. */
  intro:
    'Leading Foodwud Private Limited, an emerging FMCG company from Siliguri, West Bengal, on a mission to bring safe, hygienic and high-quality food to every Indian home.',

  /** Optional longer biography: add paragraphs here. The section is hidden while empty. */
  bio: [] as string[],

  /** The founder's message, also shown on the homepage. */
  message: {
    salutation: 'To our valued customers and partners',
    lead: 'At Foodwud, we believe that quality food begins with trust. Our journey started with a simple vision — to bring safe, hygienic, and high-quality food products to consumers through reliable packaging and a brand they can depend on.',
    body: [
      "Every product carrying the Foodwud name reflects our commitment to excellence, consistency, and customer satisfaction. In today's fast-changing marketplace, consumers seek products that are not only affordable but also trustworthy — and we are dedicated to meeting those expectations.",
      'As we continue to grow, our mission remains unchanged: to create products that enrich everyday lives and establish Foodwud as a respected and trusted FMCG brand. We are grateful for the support and confidence placed in us.',
    ],
  },
}

export const founderDisplayName = founder.name || founder.title
