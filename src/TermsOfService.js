import React from 'react';
import { usePageMeta } from './seo';

const TermsOfService = () => {
  usePageMeta({
    title: 'Terms of Service | DropXpert',
    description: 'Terms governing usage of the X Bot DropXpert extension and website.',
    canonical: '/terms',
    structuredData: {},
  });
  return (
    <div className="container px-5 my-5">
      <h1>Terms of Service for X Bot DropXpert</h1>
      <p>Last updated: September 22, 2025</p>

      <p>
        These Terms of Service ("Terms") govern your access to and use of the X Bot DropXpert Chrome extension and the
        accompanying website (collectively, the "Service"). By installing, accessing, or using the Service you agree to be
        bound by these Terms and all applicable laws. If you do not agree, you must not use the Service.
      </p>

      <h2>1. Acceptance of Terms</h2>
      <p>
        You confirm that you are at least 18 years old and legally permitted to use the Service. You also agree that your
        use will comply with these Terms, any other policies we publish, and the rules of the platforms you connect to.
      </p>

      <h2>2. Description of Service</h2>
      <p>
        X Bot DropXpert is a Chrome extension that helps automate certain actions on the Twitter platform, including
        scraping public user data, engaging with user profiles (e.g., follows, likes), and generating AI-supported replies to
        public tweets. The Service is designed to streamline community growth and outreach for professional Twitter accounts.
      </p>

      <h2>3. Credit System and Purchases</h2>
      <ul>
        <li>
          <strong>Credit Usage:</strong> Specific features, including AI-generated replies and bulk scraping tasks, consume
          credits from your account balance.
        </li>
        <li>
          <strong>Credit Purchases:</strong> Credits are sold in packages via our website or extension. All purchases are
          final and non-refundable unless required by applicable law.
        </li>
        <li>
          <strong>Credit Expiration:</strong> Credits may expire if not used within the period communicated at the time of
          purchase. Expired credits are removed from your account.
        </li>
      </ul>

      <h2>4. User Conduct and Responsibilities</h2>
      <ul>
        <li>
          <strong>Compliance with Twitter Policies:</strong> You are solely responsible for ensuring that your activity complies
          with Twitter's Terms of Service, policies, rate limits, and community guidelines. We are not liable for any warnings,
          restrictions, suspensions, or bans applied to your accounts.
        </li>
        <li>
          <strong>Responsible Use:</strong> You must not use the Service for spam, harassment, misinformation, or other
          abusive behaviour. You agree to respect local laws and the rights of third parties when automating actions.
        </li>
        <li>
          <strong>Account Security:</strong> You are responsible for the security of your Twitter and Google accounts. Keep
          passwords confidential and maintain appropriate security measures on your devices.
        </li>
      </ul>

      <h2>5. Disclaimer of Warranties</h2>
      <p>
        The Service is provided on an "as is" and "as available" basis without warranties of any kind, either express or
        implied. We specifically disclaim implied warranties of merchantability, fitness for a particular purpose, and
        non-infringement. We make no guarantee that the Service will be uninterrupted, error-free, or secure.
      </p>

      <h2>6. Limitation of Liability</h2>
      <p>
        To the fullest extent allowed by law, X Bot DropXpert and its contributors will not be liable for any indirect,
        incidental, special, consequential, or exemplary damages, including loss of profits or data, arising from your use
        of or inability to use the Service—even if we have been advised of the possibility of such damages.
      </p>

      <h2>7. Intellectual Property</h2>
      <p>
        The Service and its original content, features, and functionality are and will remain the exclusive property of X Bot
        DropXpert and its licensors. No rights are granted except for the limited license described in these Terms.
      </p>

      <h2>8. Changes to Terms</h2>
      <p>
        We may revise these Terms at any time. Material changes will be communicated through the extension or website.
        Continued use after changes take effect constitutes acceptance of the updated Terms.
      </p>

      <h2>9. Governing Law</h2>
      <p>
        These Terms are governed by the laws of the jurisdiction in which X Bot DropXpert is established, without regard to
        conflict of law provisions.
      </p>

      <h2>10. Contact Us</h2>
      <p>
        If you have questions about these Terms, please contact us at:
        <a href="mailto:dropxpert5@gmail.com" className="d-block mt-1">dropxpert5@gmail.com</a>
      </p>
    </div>
  );
};

export default TermsOfService;

