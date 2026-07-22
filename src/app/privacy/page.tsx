export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-neutral-50 py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-neutral-900 mb-8">Privacy Policy</h1>
        
        <div className="bg-white rounded-xl p-8 space-y-8 shadow-sm">
          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">1. Information We Collect</h2>
            <p className="text-neutral-700">We collect information you provide when using our services, including:</p>
            <ul className="list-disc pl-6 text-neutral-700 mt-2 space-y-2">
              <li>Name, phone number, and email address</li>
              <li>Delivery address and contact information</li>
              <li>Prescription information and medical details</li>
              <li>Order history and preferences</li>
              <li>Payment information for transactions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">2. How We Use Your Information</h2>
            <p className="text-neutral-700">Your information is used to:</p>
            <ul className="list-disc pl-6 text-neutral-700 mt-2 space-y-2">
              <li>Process and deliver orders</li>
              <li>Communicate with you about your orders</li>
              <li>Provide customer support</li>
              <li>Send promotional updates (with your consent)</li>
              <li>Improve our services</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">3. Data Security</h2>
            <p className="text-neutral-700">
              We implement industry-standard security measures to protect your personal information. All data is encrypted and stored securely.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">4. Third-Party Sharing</h2>
            <p className="text-neutral-700">
              We do not sell or share your personal information with third parties without your consent, except when required by law or for order fulfillment.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">5. Your Rights</h2>
            <p className="text-neutral-700">
              You have the right to access, modify, or delete your personal information at any time. Contact us for requests.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">6. Contact Us</h2>
            <p className="text-neutral-700">
              For privacy-related questions, please contact us at:
            </p>
            <div className="mt-4 p-4 bg-neutral-100 rounded-lg">
              <p className="font-semibold text-neutral-900">Mahadev Medical Store</p>
              <p className="text-neutral-700">Email: mahadevmedical2025@gmail.com</p>
              <p className="text-neutral-700">Phone: +91 9699450143</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}