import { Container } from '@/components/layout/Container';

export default function TermsPage() {
  return (
    <div className="bg-gray-50 py-12">
      <Container>
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold mb-6">Terms of Service</h1>

          <div className="prose prose-lg">
            <p className="text-sm text-gray-500 mb-6">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Acceptance of Terms</h2>
            <p className="mb-4">
              By accessing and using this website, you accept and agree to be bound by the terms
              and provisions of this agreement.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Use License</h2>
            <p className="mb-4">
              Permission is granted to temporarily view and access the materials (information or
              software) on Nigerian News Platform for personal, non-commercial use only.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">User Comments</h2>
            <p className="mb-4">
              Comments submitted by users are subject to moderation. We reserve the right to
              remove any content that violates our community guidelines.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Disclaimer</h2>
            <p className="mb-4">
              The materials on Nigerian News Platform are provided on an 'as is' basis. We make no
              warranties, expressed or implied, and hereby disclaim all other warranties.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Limitations</h2>
            <p className="mb-4">
              In no event shall Nigerian News Platform or its suppliers be liable for any damages
              arising out of the use or inability to use the materials on our website.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Modifications</h2>
            <p className="mb-4">
              We may revise these terms of service at any time without notice. By using this
              website you are agreeing to be bound by the current version of these terms.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
