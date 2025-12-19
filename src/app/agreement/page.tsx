import React from 'react';

const Agreement = () => {
  return (
    <div className="container mx-auto p-8 text-lg leading-relaxed">
      {/* Introduction Section */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
        <p className="text-base">
          Welcome to TickCat (the &quot;App&quot;). By accessing or using the App, you agree to comply with the terms and conditions outlined in this User Agreement. Please read this Agreement carefully before using the App.
        </p>
        <p className="text-base mt-4">
          If you do not agree with any part of this Agreement, you should not use the App. We reserve the right to update or modify this Agreement at any time, and such changes will be effective once posted.
        </p>
      </section>

      {/* User Responsibilities */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">2. User Responsibilities</h2>
        <p className="text-base">
          As a user of the App, you are responsible for:
        </p>
        <ul className="list-disc list-inside mt-4 text-base">
          <li>Providing accurate and truthful information during account registration.</li>
          <li>Maintaining the confidentiality of your account credentials.</li>
          <li>Complying with all applicable laws and regulations while using the App.</li>
          <li>Not engaging in harmful, fraudulent, or illegal activities on the App.</li>
        </ul>
      </section>

      {/* Intellectual Property */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">3. Intellectual Property</h2>
        <p className="text-base">
          All content, features, and functionality of the App are the exclusive property of TickCat and are protected by intellectual property laws. You agree not to copy, modify, or distribute any content from the App without prior permission from TickCat.
        </p>
      </section>

      {/* Prohibited Activities */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">4. Prohibited Activities</h2>
        <p className="text-base">
          You agree not to engage in any of the following prohibited activities:
        </p>
        <ul className="list-disc list-inside mt-4 text-base">
          <li>Using the App to transmit harmful or malicious content, such as viruses or malware.</li>
          <li>Attempting to access or interfere with the App&apos;s security features or other users&apos; accounts.</li>
          <li>Posting content that is offensive, defamatory, or violates others&apos; rights.</li>
          <li>Engaging in spam or unsolicited marketing activities within the App.</li>
        </ul>
      </section>

      {/* Limitation of Liability */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">5. Limitation of Liability</h2>
        <p className="text-base">
          To the fullest extent permitted by applicable law, TickCat will not be liable for any indirect, incidental, special, or consequential damages arising out of your use of the App. Your sole remedy for dissatisfaction with the App is to stop using the App.
        </p>
      </section>

      {/* Termination */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">6. Termination</h2>
        <p className="text-base">
          TickCat reserves the right to suspend or terminate your account at any time if you violate this Agreement. Upon termination, your access to the App will be revoked, and you will no longer be able to use the services.
        </p>
      </section>

      {/* Governing Law */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">7. Governing Law</h2>
        <p className="text-base">
          This Agreement will be governed by and construed in accordance with the laws of the jurisdiction in which TickCat operates, without regard to its conflict of law principles. Any legal disputes arising from this Agreement will be resolved in the competent courts of that jurisdiction.
        </p>
      </section>

      {/* Updates to the Agreement */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">8. Updates to the Agreement</h2>
        <p className="text-base">
          We may update this User Agreement periodically. Any updates will be posted on this page with an updated effective date. We encourage you to review this Agreement regularly to stay informed about your rights and responsibilities.
        </p>
      </section>
    </div>
  );
};

export default Agreement;