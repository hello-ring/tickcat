import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="container mx-auto p-8 text-lg leading-relaxed">
      {/* Introduction Section */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
        <p className="text-base">
          Welcome to TickCat (the &quot;App&quot;). We value your privacy and are committed to protecting your personal information in compliance with applicable data protection laws. Please read this Privacy Policy carefully to understand how we collect, use, store, and protect your personal information.
        </p>
        <p className="text-base mt-4">
          By accessing or using the App, you agree to the collection and use of your personal information as described in this Privacy Policy.
        </p>
      </section>

      {/* Information We Collect */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">2. Information We Collect</h2>
        <p className="text-base">
          We may collect the following types of information:
        </p>
        <ul className="list-disc list-inside mt-4 text-base">
          <li>Personal Information: Includes but is not limited to your name, gender, birthdate, email address, phone number, avatar, location, etc.</li>
          <li>Account Information: Includes your username, password, and other account-related details.</li>
          <li>Device Information: Includes your device type, operating system, IP address, device identifiers, browser type, and version.</li>
          <li>Usage Information: Includes how you use the App, activity logs, access times, and operation logs.</li>
          <li>Location Information: If you allow, we may collect your device’s location information to provide relevant services.</li>
        </ul>
      </section>

      {/* How We Use Your Information */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">3. How We Use Your Information</h2>
        <p className="text-base">
          We use the information we collect primarily for the following purposes:
        </p>
        <ul className="list-disc list-inside mt-4 text-base">
          <li>Provide and Maintain Services: We need your information to create and manage your account, provide personalized experiences, and fulfill the features or services you request.</li>
          <li>Improve Services: We use your information to analyze usage patterns and improve functionality and performance.</li>
          <li>Communication and Customer Support: We may contact you through email, messages, etc., for service updates, notifications, marketing information, and feedback requests.</li>
          <li>Security: We use your information to enhance account security, prevent fraud and unauthorized access, and protect our services and users interests.</li>
        </ul>
      </section>

      {/* Sharing Your Information */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">4. How We Share Your Information</h2>
        <p className="text-base">
          We are committed to not selling your personal information to third parties. However, we may share your information in the following situations:
        </p>
        <ul className="list-disc list-inside mt-4 text-base">
          <li>Service Providers: We may share your information with third-party service providers that assist us in providing the services.</li>
          <li>Legal Requirements: We may disclose your personal information as required by law or government authorities.</li>
          <li>Business Transfers: In the event of a merger, acquisition, or asset sale, your personal information may be part of the transferred assets.</li>
        </ul>
      </section>

      {/* Information Protection */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">5. How We Protect Your Information</h2>
        <p className="text-base">
          We implement reasonable technical and organizational measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no security measure is 100% secure. You are responsible for safeguarding your account information (e.g., passwords).
        </p>
      </section>

      {/* Your Rights */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">6. Your Rights</h2>
        <p className="text-base">
          Under applicable law, you may have the following rights regarding your personal information:
        </p>
        <ul className="list-disc list-inside mt-4 text-base">
          <li>Right of Access: You have the right to request access to the personal information we hold about you.</li>
          <li>Right to Rectification: If your personal information is incorrect or incomplete, you may request us to correct it.</li>
          <li>Right to Deletion: In certain circumstances, you may request the deletion of your personal information.</li>
          <li>Right to Restrict Processing: You have the right to request us to restrict the processing of your personal information.</li>
          <li>Right to Data Portability: You have the right to request that your personal information be transferred to another service provider.</li>
          <li>Right to Withdraw Consent: If we rely on your consent to process your personal information, you may withdraw that consent at any time.</li>
        </ul>
      </section>

      {/* Children’s Privacy */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">7. Children’s Privacy</h2>
        <p className="text-base">
          The App is not intended for children under the age of 13, and we do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe we have collected personal information from a child under 13, please contact us to request deletion of the data.
        </p>
      </section>

      {/* Updates to the Privacy Policy */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">8. Updates to the Privacy Policy</h2>
        <p className="text-base">
          We may update this Privacy Policy periodically. When we make changes to the policy, we will post the updated version on this page and update the effective date. We encourage you to review this Privacy Policy regularly to stay informed about how we protect your information.
        </p>
      </section>

      {/* CSAE Prevention Measures */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">9. Prevention Measures for Child Sexual Abuse and Exploitation (CSAE)</h2>
        <p className="text-base">
          TickCat is committed to protecting children from any form of sexual abuse or exploitation. We have implemented the following measures to ensure a safe environment for all users:
        </p>
        <ul className="list-disc list-inside mt-4 text-base">
          <li>
            <strong>Content Detection and Review:</strong> TickCat uses manual content review processes to detect and remove any content that may involve child sexual abuse or exploitation. Upon detection of such content, we take immediate action, including content removal and permanent banning of the involved account.
          </li>
          <li className="mt-2">
            <strong>User Reporting and Handling:</strong> We provide users with reporting features that allow them to report inappropriate content directly from feed posts and user profile pages. Once a report is received, we promptly investigate and take appropriate action.
          </li>
          <li className="mt-2">
            <strong>Privacy Protection:</strong> TickCat adheres to strict privacy protection policies, especially when it comes to minors. We ensure that personal information of minors is not misused or publicly disclosed.
          </li>
          <li className="mt-2">
            <strong>Collaboration and Legal Responsibility:</strong> We actively collaborate with global organizations dedicated to preventing child exploitation. In cases of illegal activities, we report such incidents to the relevant law enforcement agencies.
          </li>
        </ul>
      </section>
    </div>
  );
};

export default PrivacyPolicy;