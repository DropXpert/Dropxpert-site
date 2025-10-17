import React from 'react';
import { usePageMeta } from './seo';

const PrivacyPolicy = () => {
  usePageMeta({
    title: 'Privacy Policy | DropXpert',
    description: 'Privacy policy for X Bot DropXpert Chrome extension and website.',
    canonical: '/privacy',
    structuredData: {},
  });
  return (
    <div className="container px-5 my-5">
      <h1>Privacy Policy for X Bot DropXpert</h1>
      <p>Last updated: September 22, 2025</p>

      <p>
        Welcome to X Bot DropXpert ("we", "us", or "our"). We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Chrome extension, X Bot DropXpert (the "Extension").
      </p>

      <h2>1. Information We Collect</h2>
      <p>
        We may collect information about you in a variety of ways. The information we may collect via the Extension includes:
      </p>
      <ul>
        <li>
          <strong>Google Account Information:</strong> When you authenticate using your Google account, we receive access to your basic profile information (such as your name and email address) as permitted by Google's authentication service. We use this solely for the purpose of identifying you as a user and managing your access to the Extension.
        </li>
        <li>
          <strong>Configuration Data:</strong> Settings you configure within the Extension, such as keywords, AI prompts, and engagement settings, are saved locally in your browser's storage (`chrome.storage`). This data is not transmitted to our servers.
        </li>
        <li>
          <strong>Data Processed from Twitter:</strong> The Extension, by its nature, processes data directly from the Twitter website as you use it. This includes tweet content, user profiles, and lists of users (followers, commenters, etc.). This data is processed in your local browser environment to perform the Extension's functions. We do not collect, copy, or store this social media data on our servers.
        </li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <p>
        Having accurate information permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Extension to:
      </p>
      <ul>
        <li>Authenticate your access to the Extension and your credit balance.</li>
        <li>Enable the core functionality of the scraping and engagement tools.</li>
        <li>Send the text of a public tweet to a third-party AI service provider to generate a response. We do not send any personally identifying information along with this request.</li>
        <li>Store your settings locally for your convenience.</li>
      </ul>

      <h2>3. Data Storage and Security</h2>
      <p>
        We use commercially acceptable means to protect your information. Key points about data storage include:
      </p>
      <ul>
        <li><strong>Local Storage:</strong> All of your Extension settings and any data scraped from Twitter are stored locally on your computer using the browser's built-in storage.</li>
        <li><strong>Server-Side Storage:</strong> We do not store your personal social media data, scraped lists, or specific Twitter content on our servers. The only user-specific information stored on our servers is your Google account identifier for authentication and your current credit balance.
        </li>
      </ul>

      <h2>4. Disclosure of Your Information</h2>
      <p>
        We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties. The only exception is for the purpose of providing a service, such as:
      </p>
      <ul>
        <li>
          <strong>AI Service Providers:</strong> When you use the AI reply feature, the text of the target tweet is sent to a third-party AI service to generate a response. We do not send any personally identifying information along with this request.
        </li>
      </ul>

      <h2>5. Third-Party Websites</h2>
      <p>
        The Extension operates on Twitter. We are not responsible for the privacy practices of Twitter. This Privacy Policy does not apply to the third-party online/mobile store from which you install the Extension or make payments, who may also collect and use data about you.
      </p>

      <h2>6. Contact Us</h2>
      <p>
        If you have questions or comments about this Privacy Policy, please contact us at:
        <a href="mailto:dropxpert5@gmail.com" className="d-block mt-1">dropxpert5@gmail.com</a>
      </p>
    </div>
  );
}

export default PrivacyPolicy;
