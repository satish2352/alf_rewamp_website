import LegalPage from '@/pages/LegalPage'

const sections = [
  {
    heading: 'Overview',
    body: [
      'ALF Engineering Pvt. Ltd. ("ALF", "we", "us") respects your privacy. This policy explains what information we collect through this website and how we use and protect it.',
    ],
  },
  {
    heading: 'Information we collect',
    body: [
      'We collect information you provide through our forms — such as your name, company, email, phone number and the details of your inquiry or application, including any documents you attach.',
      'We may also collect limited technical data (such as browser type and pages visited) through standard analytics to improve the website.',
    ],
  },
  {
    heading: 'How we use information',
    body: [
      'We use your information to respond to inquiries and quote requests, evaluate supplier and career applications, and communicate about your request. We do not sell your personal information.',
      'Drawings and technical documents you share are treated as confidential and used only to evaluate and respond to your inquiry. An NDA is available on request.',
    ],
  },
  {
    heading: 'Data retention & security',
    body: [
      'We retain information only as long as necessary for the purposes described above and apply reasonable safeguards to protect it.',
    ],
  },
  {
    heading: 'Your choices',
    body: [
      'You may request access to, correction of, or deletion of your personal information by contacting us at info@alfengineering.com.',
    ],
  },
  {
    heading: 'Contact',
    body: [
      'For privacy questions, contact ALF Engineering Pvt. Ltd. at info@alfengineering.com.',
    ],
  },
]

export default function Privacy() {
  return <LegalPage title="Privacy Policy" path="/privacy" updated="June 2026" sections={sections} />
}
