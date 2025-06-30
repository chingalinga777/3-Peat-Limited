const Privacy = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="font-bold text-4xl md:text-5xl text-[hsl(207,90%,14%)] mb-6">
            Privacy Policy
          </h1>
          <p className="text-[hsl(0,0%,20%)]">
            <strong>Last updated:</strong> March 1, 2024
          </p>
        </div>

        <div className="prose max-w-none text-[hsl(0,0%,20%)] space-y-8">
          <div>
            <h2 className="font-semibold text-2xl text-[hsl(207,90%,14%)] mb-4">1. Introduction</h2>
            <p>
              3 Peat Limited ("we," "our," or "us") is committed to protecting your privacy and personal information. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website 
              or engage with our services.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-2xl text-[hsl(207,90%,14%)] mb-4">2. Information We Collect</h2>
            <h3 className="font-medium text-lg text-[hsl(207,90%,14%)] mb-2">Personal Information</h3>
            <p>We may collect the following personal information:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Name and contact information (email, phone, address)</li>
              <li>Company information and job title</li>
              <li>Communication preferences</li>
              <li>Information provided in forms, surveys, or consultations</li>
            </ul>

            <h3 className="font-medium text-lg text-[hsl(207,90%,14%)] mb-2 mt-4">Usage Information</h3>
            <p>We automatically collect certain information about your device and usage patterns:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>IP address and browser information</li>
              <li>Pages visited and time spent on our site</li>
              <li>Referring website information</li>
              <li>Device information and operating system</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-2xl text-[hsl(207,90%,14%)] mb-4">3. How We Use Your Information</h2>
            <p>We use your information for the following purposes:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Providing and improving our consultancy services</li>
              <li>Responding to your inquiries and requests</li>
              <li>Sending relevant updates and marketing communications (with consent)</li>
              <li>Analyzing website usage to improve user experience</li>
              <li>Complying with legal obligations</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-2xl text-[hsl(207,90%,14%)] mb-4">4. Information Sharing</h2>
            <p>
              We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>With trusted service providers who assist in our business operations</li>
              <li>When required by law or to protect our legal rights</li>
              <li>In connection with a business transfer or merger</li>
              <li>With your explicit consent</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-2xl text-[hsl(207,90%,14%)] mb-4">5. Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, 
              alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-2xl text-[hsl(207,90%,14%)] mb-4">6. Your Rights</h2>
            <p>Under GDPR and other applicable laws, you have the right to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Object to processing of your information</li>
              <li>Data portability</li>
              <li>Withdraw consent at any time</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-2xl text-[hsl(207,90%,14%)] mb-4">7. Cookies and Tracking</h2>
            <p>
              Our website uses cookies and similar tracking technologies to enhance your browsing experience. 
              You can control cookie settings through your browser preferences.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-2xl text-[hsl(207,90%,14%)] mb-4">8. Data Retention</h2>
            <p>
              We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, 
              comply with legal obligations, and resolve disputes.
            </p>
          </div>

          <div>
            <h2 className="font-semibent text-2xl text-[hsl(207,90%,14%)] mb-4">9. International Transfers</h2>
            <p>
              Your information may be transferred to and processed in countries other than your country of residence. 
              We ensure appropriate safeguards are in place for such transfers.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-2xl text-[hsl(207,90%,14%)] mb-4">10. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the 
              updated policy on our website with a new effective date.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-2xl text-[hsl(207,90%,14%)] mb-4">11. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy or our data practices, please contact us:</p>
            <div className="bg-[hsl(213,27%,96%)] p-4 rounded-lg mt-4">
              <p><strong>3 Peat Limited</strong></p>
              <p>Email: privacy@3peatlimited.com</p>
              <p>Phone: +44 20 1234 5678</p>
              <p>Address: 123 Business Park Drive, London, UK SW1A 1AA</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Privacy;
