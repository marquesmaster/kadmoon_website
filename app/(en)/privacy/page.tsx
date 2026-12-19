import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { siteConfig } from '@/lib/site';

import { alternatesFor, href, t } from '@/lib/i18n/server';
export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Kadmoon, Inc. collects, uses, discloses and protects information from visitors and business contacts.',
  alternates: alternatesFor(`/privacy`),
};

export default function PrivacyPage() {
  const mail = <a href={`mailto:${siteConfig.email}`}>{t(siteConfig.email)}</a>;
  return (
    <LegalPage title={t('Privacy Policy')} updated="December 2026">
      <p>
        {t('This Privacy Policy describes how')}{' '}{t(siteConfig.legalName)}{' '}{t('(“Kadmoon,” “we,” “us,” “our”) collects, uses, discloses and protects information in connection with')}{' '}{t(siteConfig.url)}{' '}{t('and any page, form, email or scheduling link that refers to this policy (together, the “Site”). By using the Site or sending us information, you acknowledge the practices described here. If you do not agree, do not use the Site and do not send us information.')}
      </p>

      <h2>{t('1. Scope')}</h2>
      <p>
        {t('This policy covers information handled through the Site and through our sales and marketing communications. It does not cover information we process on behalf of a client while delivering a project. That information is governed by the written agreement between Kadmoon and the client, and the client remains responsible for it.')}
      </p>
      <p>
        {t('The Site is a business-to-business site, intended for people acting on behalf of a company or other organization in the')}{' '}{t(siteConfig.country)}{t('. It is not directed to consumers acting for personal, family or household purposes.')}
      </p>

      <h2>{t('2. Information we collect')}</h2>
      <p><strong>{t('Information you give us.')}</strong></p>
      <ul>
        <li>
          {t('Contact form: name, work email address, company, company size, the kind of system you need and the message you write.')}
        </li>
        <li>
          {t('Scheduling: when you book a call, the scheduling service collects your name, email address, the time you selected and anything you add to the booking.')}
        </li>
        <li>
          {t('Correspondence: the content of emails, calls and meetings with us, including documents you choose to send.')}
        </li>
      </ul>
      <p><strong>{t('Information collected automatically.')}</strong></p>
      <ul>
        <li>
          {t('Form security data: with each form submission we store a one-way hash derived from your IP address and your browser user agent, used to limit abuse. We do not store the raw IP address with the submission.')}
        </li>
        <li>
          {t('Server and security logs: our hosting infrastructure may record IP address, date and time, the page requested, referring address, browser and device type, and error information.')}
        </li>
        <li>
          {t('Cookies and similar technologies: described in section 5. Analytics and advertising cookies are used only if you accept them in the cookie banner.')}
        </li>
      </ul>
      <p><strong>{t('Information from other sources.')}</strong></p>
      <ul>
        <li>
          {t('Business contact details from public sources, professional networks, referrals and service providers, used to identify and contact companies that may need our services.')}
        </li>
      </ul>
      <p>
        {t('Do not send us sensitive information through the Site, such as government identifiers, financial account numbers, health information, passwords or the personal data of third parties. We do not request it and are not responsible for sensitive information sent to us unsolicited.')}
      </p>

      <h2>{t('3. How we use information')}</h2>
      <ul>
        <li>{t('To respond to inquiries, schedule calls, prepare scoped plans and proposals, and negotiate and perform agreements.')}</li>
        <li>{t('To send the materials you request, including our company presentation.')}</li>
        <li>{t('To send business communications about our services, as permitted by law. You can opt out at any time (section 8).')}</li>
        <li>{t('To operate, maintain, secure and improve the Site, and to measure how it is used.')}</li>
        <li>{t('To detect, investigate and prevent spam, fraud, abuse and security incidents.')}</li>
        <li>{t('To keep business records, comply with legal obligations, and establish, exercise or defend legal claims.')}</li>
        <li>{t('To create aggregated or de-identified information, which we may use for any lawful purpose.')}</li>
        <li>{t('For any other purpose disclosed when the information is collected or to which you consent.')}</li>
      </ul>

      <h2>{t('4. How we disclose information')}</h2>
      <p>{t('We may disclose information to the following categories of recipients:')}</p>
      <ul>
        <li>
          {t('Service providers that work on our behalf, including providers of hosting, databases, email delivery, scheduling, customer relationship management, analytics, advertising, security and professional services.')}
        </li>
        <li>
          {t('Affiliates and companies under common ownership or control with Kadmoon, including systems they operate for us, for the purposes described in this policy.')}
        </li>
        <li>
          {t('Professional advisers, such as lawyers, accountants and insurers.')}
        </li>
        <li>
          {t('Authorities and other parties when we believe disclosure is required or appropriate to comply with law or legal process, to protect the rights, property or safety of Kadmoon, our clients or others, to enforce our agreements, or to investigate fraud or security issues.')}
        </li>
        <li>
          {t('Parties to a business transaction, such as a merger, acquisition, financing, reorganization, bankruptcy or sale of all or part of our business or assets, including during negotiations. Information may be transferred as one of the assets.')}
        </li>
        <li>{t('Other parties with your consent or at your direction.')}</li>
      </ul>
      <p>
        {t('We do not sell personal information for money. If you accept analytics and advertising cookies, the providers of those tools may receive identifiers and usage data from your browser and may use them under their own policies. You can decline those cookies in the banner or withdraw your choice as described in section 5.')}
      </p>

      <h2>{t('5. Cookies and similar technologies')}</h2>
      <ul>
        <li>
          {t('Essential storage: we keep your cookie choice in your browser\'s local storage and use what is strictly needed to deliver and protect the Site.')}
        </li>
        <li>
          {t('Analytics and advertising: the Site uses Google Tag Manager with consent mode. Analytics and advertising storage is set to denied by default and is enabled only if you select Accept in the cookie banner. When enabled, these tools may collect identifiers, pages viewed, clicks on calls to action and similar usage data.')}
        </li>
        <li>
          {t('Your controls: select Essential only in the banner, clear the site data for this Site in your browser to be asked again, or block cookies in your browser settings. Blocking cookies may affect how the Site works.')}
        </li>
      </ul>
      <p>
        {t('Browser “Do Not Track” signals have no uniform standard, and the Site does not respond to them. Use the cookie banner to set your choice.')}
      </p>

      <h2>{t('6. Retention')}</h2>
      <p>
        {t('We keep information for as long as reasonably necessary for the purposes described in this policy, including to maintain business records, comply with legal, tax and accounting obligations, resolve disputes and enforce agreements. Retention periods vary with the kind of information and the reason it was collected. Information kept in backups is deleted in the ordinary backup cycle.')}
      </p>

      <h2>{t('7. Security')}</h2>
      <p>
        {t('We use administrative, technical and organizational measures intended to protect information, including encryption in transit, input validation, rate limiting and restricted access to systems. No website, transmission or storage system is completely secure, and we cannot guarantee the security of information. You send information to us at your own risk and are responsible for the security of your own devices and accounts.')}
      </p>

      <h2>{t('8. Your choices and rights')}</h2>
      <ul>
        <li>
          {t('Marketing email: use the unsubscribe instruction in the message or write to')}{' '}{t(mail)}{t('. We may still send non-marketing messages about an inquiry, proposal or agreement.')}
        </li>
        <li>
          {t('Access, correction and deletion: you may ask us to access, correct or delete the information you submitted by writing to')}{' '}{t(mail)}{t('. We respond to requests as required by applicable law.')}
        </li>
        <li>
          {t('Canada: if you are in Canada, you may ask to access or correct the personal information we hold about you and withdraw consent to its use, as provided by Canadian federal and provincial privacy laws, by writing to')}{' '}{t(mail)}{t('. Your information is processed in the United States.')}
        </li>
        <li>
          {t('State privacy laws: residents of some US states have additional rights under the laws of their state, such as the right to confirm processing, to obtain a copy, to correct, to delete, and to opt out of targeted advertising or of sales as those laws define them. Those laws apply to us only to the extent we meet their thresholds and the request is not covered by an exemption, including exemptions for information about people acting in a business or employment capacity.')}
        </li>
      </ul>
      <p>
        {t('We may need to verify your identity before acting on a request and may decline requests that are unfounded, excessive, repetitive, that would affect the rights of others, or that the law does not require us to fulfill. We may keep information that we are permitted or required to keep, for example to comply with legal obligations or to establish or defend legal claims. If we decline a request, you may ask us to reconsider by replying to our response. An authorized agent may submit a request with written proof of authority.')}
      </p>

      <h2>{t('9. Children')}</h2>
      <p>
        {t('The Site is not directed to children, and we do not knowingly collect personal information from anyone under 18. If you believe a child has sent us information, write to')}{' '}{t(mail)}{' '}{t('and we will delete it.')}
      </p>

      <h2>{t('10. Location of processing')}</h2>
      <p>
        {t('Kadmoon is based in the')}{' '}{t(siteConfig.country)}{t('. We and our service providers and affiliates may process and store information in the')}{' '}{t(siteConfig.country)}{' '}{t('and in other countries where they operate, whose data protection laws may differ from those of your location. By using the Site or sending us information, you understand that it will be transferred to and processed in those locations.')}
      </p>

      <h2>{t('11. Third-party sites and services')}</h2>
      <p>
        {t('The Site links to and relies on services operated by third parties, such as the scheduling page used to book a call. Their handling of information is governed by their own terms and privacy policies. We do not control and are not responsible for their content, security or practices.')}
      </p>

      <h2>{t('12. Changes to this policy')}</h2>
      <p>
        {t('We may change this policy at any time by posting the revised version on this page with a new “Last updated” date. Changes take effect when posted. Your use of the Site after a change means you accept the revised policy. Review this page periodically.')}
      </p>

      <h2>{t('13. Relationship to other terms')}</h2>
      <p>
        {t('This policy is part of the')}{' '}<a href={href('/terms')}>{t('Terms of Use')}</a>{t(', including their limitations of liability and dispute resolution provisions, which apply to any claim related to this policy to the extent permitted by law. This policy does not create contractual or other legal rights on behalf of any party beyond those the law requires.')}
      </p>

      <h2>{t('14. Contact')}</h2>
      <p>
        {t('Questions or requests about this policy:')}{' '}{t(mail)}. {t(siteConfig.legalName)}{' '}{t('is a')}{' '}
        {t(siteConfig.region)}{' '}{t('corporation in the')}{' '}{t(siteConfig.country)}{t(', serving clients nationwide.')}
      </p>
    </LegalPage>
  );
}
