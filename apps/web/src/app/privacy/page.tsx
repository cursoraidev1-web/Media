import { Container } from '@/components/layout/Container';

export default function PrivacyPage() {
  return (
    <div className="bg-gray-50 py-12">
      <Container>
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>

          <div className="prose prose-lg">
            <p className="text-sm text-gray-500 mb-6">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Introduction</h2>
            <p className="mb-4">
              This Privacy Policy explains how we collect, use, and protect your personal
              information when you use our website.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Information We Collect</h2>
            <p className="mb-4">We may collect the following types of information:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Name and email address (when you comment or subscribe)</li>
              <li>Usage data (pages viewed, time spent on site)</li>
              <li>Technical data (IP address, browser type)</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">How We Use Your Information</h2>
            <p className="mb-4">We use your information to:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Provide and improve our services</li>
              <li>Respond to your comments and inquiries</li>
              <li>Send newsletters (if subscribed)</li>
              <li>Analyze site usage and trends</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Data Security</h2>
            <p className="mb-4">
              We implement appropriate security measures to protect your personal information from
              unauthorized access, alteration, or disclosure.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Your Rights</h2>
            <p className="mb-4">
              You have the right to access, correct, or delete your personal information. Contact
              us to exercise these rights.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Contact</h2>
            <p className="mb-4">
              For privacy-related questions, email us at privacy@nigeriannews.com
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
