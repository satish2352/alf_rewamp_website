import LegalPage from '@/pages/LegalPage'

const sections = [
  {
    heading: 'Acceptance of terms',
    body: [
      'By accessing this website you agree to these Terms of Use. If you do not agree, please do not use the site.',
    ],
  },
  {
    heading: 'Use of the website',
    body: [
      'This website is provided for informational and business purposes. You agree not to misuse the site, attempt to disrupt its operation, or use it for any unlawful purpose.',
    ],
  },
  {
    heading: 'Intellectual property',
    body: [
      'All content on this site — including text, graphics, logos and images — is the property of ALF Engineering Pvt. Ltd. or its licensors and is protected by applicable laws. You may not reproduce it without permission.',
    ],
  },
  {
    heading: 'No warranties',
    body: [
      'Content is provided "as is" without warranties of any kind. Product and capability information is indicative and subject to confirmation through a formal quotation or agreement.',
    ],
  },
  {
    heading: 'Limitation of liability',
    body: [
      'ALF is not liable for any indirect or consequential loss arising from use of this website, to the extent permitted by law.',
    ],
  },
  {
    heading: 'Governing law',
    body: [
      'These terms are governed by the laws of India. Any disputes are subject to the jurisdiction of the courts at the company’s registered location.',
    ],
  },
]

export default function Terms() {
  return <LegalPage title="Terms of Use" path="/terms" updated="June 2026" sections={sections} />
}
