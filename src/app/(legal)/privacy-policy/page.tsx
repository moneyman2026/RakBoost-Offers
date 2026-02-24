import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | RakBoost Offers',
};

export default function PrivacyPolicyPage() {
  return (
    <div>
      <h1>Privacy Policy for RakBoost Offers</h1>
      <p>Last updated: {new Date().toLocaleDateString()}</p>
      
      <p>
        At RakBoost Offers, accessible from rakboost-offers.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by RakBoost Offers and how we use it.
      </p>

      <h2>1. Information We Collect</h2>
      <p>
        We do not collect any personal information from our visitors directly. However, we use third-party services that may collect information.
      </p>

      <h3>Affiliate Links</h3>
      <p>
        Our website contains affiliate links. When you click on these links and make a purchase, we may receive a commission at no extra cost to you. The affiliate programs we participate in may use cookies to track your purchases. Please refer to their respective privacy policies for more information.
      </p>

      <h3>Analytics</h3>
      <p>
        We use web analytics services to help us understand how visitors use our site. This information is anonymous and is used to improve the user experience.
      </p>

      <h2>2. Log Files</h2>
      <p>
        RakBoost Offers follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this and a part of hosting services' analytics. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable. The purpose of the information is for analyzing trends, administering the site, tracking users' movement on the website, and gathering demographic information.
      </p>

      <h2>3. Cookies and Web Beacons</h2>
      <p>
        Like any other website, RakBoost Offers uses 'cookies'. These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users' experience by customizing our web page content based on visitors' browser type and/or other information.
      </p>

      <h2>4. Consent</h2>
      <p>
        By using our website, you hereby consent to our Privacy Policy and agree to its terms.
      </p>

      <h2>Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy, please contact us.
      </p>
    </div>
  );
}
