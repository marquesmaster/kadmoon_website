import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'The terms that govern access to and use of the Kadmoon, Inc. website.',
  alternates: { canonical: `${siteConfig.url}/terms` },
};

export default function TermsPage() {
  const mail = <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>;
  const k = siteConfig.legalName;
  return (
    <LegalPage title="Terms of Use" updated="December 2026">
      <p>
        These Terms of Use (&ldquo;Terms&rdquo;) are a binding agreement between you and {k}{' '}
        (&ldquo;Kadmoon,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; &ldquo;our&rdquo;) and govern
        your access to and use of {siteConfig.url} and its pages, content, forms, downloads and
        scheduling links (together, the &ldquo;Site&rdquo;). By accessing or using the Site, you
        agree to these Terms and to our <a href="/privacy">Privacy Policy</a>. If you do not agree,
        do not use the Site.
      </p>
      <p>
        <strong>
          Section 14 contains a binding arbitration agreement and a class action and jury trial
          waiver. Read it carefully.
        </strong>
      </p>

      <h2>1. Who may use the Site</h2>
      <p>
        The Site is intended for people who are at least 18 years old and who act on behalf of a
        company or other organization. If you use the Site on behalf of an organization, you
        represent that you are authorized to bind it to these Terms, and &ldquo;you&rdquo; refers
        to both you and that organization. The Site is operated from the {siteConfig.country} and
        is intended for use there. If you access it from another location, you do so at your own
        initiative and are responsible for compliance with local law.
      </p>

      <h2>2. The Site is informational</h2>
      <p>
        Everything on the Site, including service descriptions, delivery timelines, methods,
        plans, prices, figures, example screens, articles, frequently asked questions and the
        company presentation, is provided for general information only. It is not an offer capable
        of acceptance, a quote, a commitment, a warranty or a guarantee of any result, schedule or
        price, and it may be changed or withdrawn at any time without notice.
      </p>
      <ul>
        <li>
          Kadmoon provides services only under a separate written agreement signed by Kadmoon and
          the client. The scope, price, subscription and license terms, schedule, acceptance criteria, ownership of deliverables,
          warranties and remedies for any project are exclusively those stated in that agreement.
        </li>
        <li>
          If the Site and a signed agreement differ, the signed agreement controls. No statement on
          the Site, and no statement made in a call, email, scoped plan or proposal that is not
          incorporated into a signed agreement, forms part of that agreement.
        </li>
        <li>
          Schedules and prices shown on the Site are typical or starting values. The actual scope,
          schedule and price depend on the requirements agreed in writing for each project.
        </li>
        <li>
          Example screens show sample data. Names, companies and figures in them are fictional, and
          any resemblance to real persons or organizations is coincidental.
        </li>
        <li>
          Names of organizations shown on the Site identify organizations our specialists have
          worked with. Product and company names mentioned on the Site are trademarks of their
          owners and are used for identification only. Their use does not imply endorsement,
          sponsorship, partnership or affiliation.
        </li>
        <li>
          Articles and guides are general information, current as of their publication. They are
          not legal, tax, accounting, security, compliance or other professional advice, and they
          are not a recommendation for your specific situation. You are responsible for your own
          decisions and for obtaining professional advice.
        </li>
      </ul>

      <h2>3. Permitted use</h2>
      <p>
        Subject to these Terms, we grant you a limited, revocable, non-exclusive, non-transferable
        permission to access the Site and view its content for the internal purpose of evaluating
        our services. All rights not expressly granted are reserved.
      </p>

      <h2>4. Prohibited conduct</h2>
      <p>You agree not to, and not to allow others to:</p>
      <ul>
        <li>Use the Site in violation of any law or of the rights of any person.</li>
        <li>Copy, reproduce, republish, distribute, sell, license, modify, translate or create derivative works from the Site or its content, except as these Terms permit.</li>
        <li>Scrape, crawl, harvest or extract content or data from the Site by automated means, except for public search engines that follow our robots instructions.</li>
        <li>Use the Site or its content to train, fine-tune, evaluate or ground any machine learning or artificial intelligence model, or to build a dataset for those purposes, without our prior written consent.</li>
        <li>Frame or mirror the Site, or use our names, logos or marks without our prior written consent.</li>
        <li>Probe, scan or test the vulnerability of the Site, bypass security or access controls, or access systems or data without authorization.</li>
        <li>Interfere with or burden the operation of the Site, including by transmitting malware, sending automated or excessive requests, or attempting a denial of service.</li>
        <li>Submit false, misleading, unlawful, defamatory, infringing or harmful content, impersonate any person, or submit information about another person without authority.</li>
        <li>Send spam or unsolicited commercial messages through our forms or to our addresses.</li>
        <li>Reverse engineer, decompile or disassemble any part of the Site, except where the law expressly permits it despite this restriction.</li>
        <li>Use the Site to build a competing offering or to benchmark it for a competitor.</li>
      </ul>
      <p>
        We may investigate violations, cooperate with authorities, and suspend or block access by
        any person at any time, with or without notice, at our sole discretion.
      </p>

      <h2>5. Intellectual property</h2>
      <p>
        The Site and all of its content, including text, design, layouts, graphics, example
        screens, logos, the Kadmoon name and marks, software, code, documents and the selection and
        arrangement of these elements, are owned by Kadmoon or its licensors and are protected by
        copyright, trademark and other laws. These Terms grant no right, title or interest in them
        other than the limited permission in section 3.
      </p>
      <p>
        Nothing on the Site transfers ownership of any work. Ownership of project deliverables is
        defined only by the signed agreement for that project. Unless and to the extent a signed
        agreement states otherwise, Kadmoon retains all rights in its pre-existing materials,
        including its methods, tools, frameworks, libraries, templates, ready systems and
        know-how, and in improvements to them.
      </p>

      <h2>6. Information you send us</h2>
      <ul>
        <li>
          You are responsible for what you send through the Site or by email. You represent that
          you have the right to send it and that it is accurate and lawful.
        </li>
        <li>
          Information sent through the Site is not confidential and creates no confidentiality
          obligation, unless Kadmoon has signed a written confidentiality agreement with you that
          covers it. Do not send trade secrets, sensitive personal information, credentials or
          regulated data through the Site.
        </li>
        <li>
          You grant Kadmoon a worldwide, perpetual, irrevocable, royalty-free, sublicensable right
          to use the information you send for the purposes of responding to you, evaluating and
          proposing services, and operating our business.
        </li>
        <li>
          Any idea, suggestion or feedback about the Site or our services that you send us may be
          used by Kadmoon for any purpose, without restriction, attribution or compensation.
        </li>
        <li>
          Kadmoon develops systems for many clients. Nothing in these Terms limits our right to
          develop, use or market products, services or ideas that are similar to anything you
          describe to us, provided we do not breach a signed confidentiality agreement.
        </li>
        <li>
          Sending an inquiry or booking a call does not create a client, partnership, agency,
          fiduciary or advisory relationship. We may decline any inquiry or prospective engagement
          at our sole discretion.
        </li>
      </ul>

      <h2>7. Communications</h2>
      <p>
        By submitting a form, booking a call or writing to us, you agree that we may contact you at
        the details you provided about your inquiry and about our services, as permitted by law,
        and that agreements, notices and other communications may be provided electronically. You
        may opt out of marketing email at any time using the instruction in the message or by
        writing to {mail}.
      </p>

      <h2>8. Third-party services and links</h2>
      <p>
        The Site links to and uses services operated by third parties, including the scheduling
        page used to book a call and analytics tools. We do not control them, do not endorse them
        and are not responsible for their availability, content, security, terms or practices. Your
        use of a third-party service is at your own risk and under its terms.
      </p>

      <h2>9. Availability and changes to the Site</h2>
      <p>
        We may change, suspend or discontinue all or any part of the Site, and any content, service
        description, package or price shown on it, at any time and without notice or liability. We
        do not undertake to keep the Site available, free of errors or up to date, and we have no
        obligation to correct or update any content.
      </p>

      <h2>10. Disclaimer of warranties</h2>
      <p>
        <strong>
          THE SITE AND ALL CONTENT, MATERIALS AND DOWNLOADS ARE PROVIDED &ldquo;AS IS&rdquo; AND
          &ldquo;AS AVAILABLE,&rdquo; WITH ALL FAULTS. TO THE FULLEST EXTENT PERMITTED BY LAW,
          KADMOON AND ITS AFFILIATES, AND THEIR OFFICERS, DIRECTORS, EMPLOYEES, CONTRACTORS, AGENTS
          AND LICENSORS (THE &ldquo;KADMOON PARTIES&rdquo;), DISCLAIM ALL WARRANTIES AND CONDITIONS
          OF ANY KIND, EXPRESS, IMPLIED OR STATUTORY, INCLUDING WARRANTIES OF MERCHANTABILITY,
          FITNESS FOR A PARTICULAR PURPOSE, TITLE, NON-INFRINGEMENT, ACCURACY, COMPLETENESS, QUIET
          ENJOYMENT, AND ANY WARRANTY ARISING FROM COURSE OF DEALING OR USAGE OF TRADE.
        </strong>
      </p>
      <p>
        <strong>
          THE KADMOON PARTIES DO NOT WARRANT THAT THE SITE WILL BE UNINTERRUPTED, SECURE OR FREE OF
          ERRORS, VIRUSES OR OTHER HARMFUL COMPONENTS, THAT ITS CONTENT IS ACCURATE, CURRENT OR
          SUITABLE FOR YOUR PURPOSES, OR THAT ANY RESULT, SAVING, SCHEDULE OR PRICE DESCRIBED ON
          THE SITE WILL BE ACHIEVED. YOU USE THE SITE AND RELY ON ITS CONTENT AT YOUR OWN RISK. NO
          INFORMATION OR ADVICE, ORAL OR WRITTEN, OBTAINED FROM KADMOON OR THROUGH THE SITE CREATES
          ANY WARRANTY NOT EXPRESSLY STATED IN A SIGNED AGREEMENT.
        </strong>
      </p>

      <h2>11. Limitation of liability</h2>
      <p>
        <strong>
          TO THE FULLEST EXTENT PERMITTED BY LAW, THE KADMOON PARTIES WILL NOT BE LIABLE FOR ANY
          INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY OR PUNITIVE DAMAGES, OR FOR ANY
          LOSS OF PROFITS, REVENUE, BUSINESS, GOODWILL, ANTICIPATED SAVINGS, USE OR DATA, BUSINESS
          INTERRUPTION, OR COST OF SUBSTITUTE GOODS OR SERVICES, ARISING OUT OF OR RELATED TO THE
          SITE, ITS CONTENT, THESE TERMS OR THE PRIVACY POLICY, WHETHER BASED ON CONTRACT, TORT
          (INCLUDING NEGLIGENCE), STRICT LIABILITY, STATUTE OR ANY OTHER THEORY, EVEN IF ADVISED OF
          THE POSSIBILITY OF THOSE DAMAGES AND EVEN IF A REMEDY FAILS OF ITS ESSENTIAL PURPOSE.
        </strong>
      </p>
      <p>
        <strong>
          TO THE FULLEST EXTENT PERMITTED BY LAW, THE TOTAL AGGREGATE LIABILITY OF THE KADMOON
          PARTIES FOR ALL CLAIMS ARISING OUT OF OR RELATED TO THE SITE, ITS CONTENT, THESE TERMS OR
          THE PRIVACY POLICY WILL NOT EXCEED ONE HUNDRED US DOLLARS (US $100).
        </strong>
      </p>
      <p>
        These limitations are an essential basis of the bargain between you and Kadmoon and apply
        to all claims in the aggregate. Some jurisdictions do not allow certain exclusions or
        limitations. In those jurisdictions, the liability of the Kadmoon Parties is limited to the
        smallest extent the law permits. Liability under a signed project agreement is governed
        only by that agreement.
      </p>

      <h2>12. Indemnification</h2>
      <p>
        You will defend, indemnify and hold harmless the Kadmoon Parties from and against all
        claims, demands, proceedings, losses, liabilities, damages, judgments, penalties, fines,
        costs and expenses, including reasonable attorneys&apos; fees, arising out of or related to
        (a) your use or misuse of the Site, (b) information or materials you send us, (c) your
        breach of these Terms, or (d) your violation of any law or of the rights of any person. We
        may assume the exclusive defense and control of any matter subject to indemnification, at
        your expense, and you will cooperate with that defense. You will not settle any such matter
        without our prior written consent.
      </p>

      <h2>13. Copyright complaints</h2>
      <p>
        If you believe that material on the Site infringes your copyright, send a written notice to{' '}
        {mail} with: your contact details; identification of the copyrighted work; identification
        of the material and where it appears on the Site; a statement that you have a good-faith
        belief that the use is not authorized by the copyright owner, its agent or the law; a
        statement, under penalty of perjury, that the notice is accurate and that you are the owner
        or authorized to act for the owner; and your physical or electronic signature. Knowingly
        false notices may result in liability.
      </p>

      <h2>14. Dispute resolution, arbitration and class action waiver</h2>
      <ul>
        <li>
          <strong>Informal resolution first.</strong> Before starting any proceeding, you will send
          a written notice of the dispute to {mail}, describing the claim and the relief sought,
          and negotiate in good faith for at least 60 days from the date we receive it. Any
          limitation period is paused during those 60 days.
        </li>
        <li>
          <strong>Binding arbitration.</strong> Any dispute, claim or controversy arising out of or
          related to the Site, its content, these Terms or the Privacy Policy, including the
          validity, scope and enforceability of this section, that is not resolved informally will
          be resolved exclusively by final and binding arbitration administered by the American
          Arbitration Association under its Commercial Arbitration Rules, before a single
          arbitrator. The arbitration will be conducted in English, seated in the State of{' '}
          {siteConfig.region}, and may be held by video conference or on written submissions. The
          Federal Arbitration Act governs this section. Judgment on the award may be entered in any
          court with jurisdiction.
        </li>
        <li>
          <strong>Class action waiver.</strong> You and Kadmoon may bring claims only in an
          individual capacity and not as a plaintiff or class member in any purported class,
          collective, consolidated, private attorney general or representative proceeding. The
          arbitrator may not consolidate claims of more than one person and may award relief only
          to the individual party and only to the extent of that party&apos;s individual claim. If
          this waiver is found unenforceable for a claim, that claim will be severed and decided in
          court under section 15, and the remaining claims will be arbitrated.
        </li>
        <li>
          <strong>Jury trial waiver.</strong> TO THE FULLEST EXTENT PERMITTED BY LAW, YOU AND
          KADMOON WAIVE THE RIGHT TO A TRIAL BY JURY.
        </li>
        <li>
          <strong>Exceptions.</strong> Either party may bring an individual claim in small claims
          court where it qualifies. Kadmoon may seek injunctive or other equitable relief in any
          court with jurisdiction to protect its intellectual property, confidential information or
          the security of the Site, without posting a bond where the law allows.
        </li>
        <li>
          <strong>Time limit.</strong> To the fullest extent permitted by law, any claim arising
          out of or related to the Site or these Terms must be commenced within one year after the
          claim arises. A claim not commenced within that period is permanently barred.
        </li>
        <li>
          <strong>Costs.</strong> Each party bears its own attorneys&apos; fees and costs, except
          that the prevailing party in an action to enforce these Terms is entitled to recover its
          reasonable attorneys&apos; fees and costs to the extent the law permits.
        </li>
      </ul>

      <h2>15. Governing law and venue</h2>
      <p>
        These Terms and any dispute arising out of or related to them or to the Site are governed
        by the laws of the State of {siteConfig.region}, {siteConfig.country}, without regard to
        conflict-of-law rules. The United Nations Convention on Contracts for the International
        Sale of Goods does not apply. Subject to section 14, the state and federal courts located
        in the State of {siteConfig.region} have exclusive jurisdiction, and you consent to
        personal jurisdiction and venue in those courts and waive any objection based on
        inconvenient forum.
      </p>

      <h2>16. Export and sanctions</h2>
      <p>
        You represent that you are not located in, organized under the laws of, or ordinarily
        resident in a country or territory subject to comprehensive US sanctions, and that you are
        not on any US government list of restricted parties. You will not use the Site in violation
        of export control or sanctions laws.
      </p>

      <h2>17. Changes to these Terms</h2>
      <p>
        We may change these Terms at any time by posting the revised version on this page with a
        new &ldquo;Last updated&rdquo; date. Changes take effect when posted. Your use of the Site
        after a change means you accept the revised Terms. Review this page periodically.
      </p>

      <h2>18. Termination</h2>
      <p>
        These Terms apply for as long as you use the Site. We may terminate or restrict your access
        at any time, for any reason, without notice. Sections 2, 4 to 6 and 10 to 19 survive
        termination.
      </p>

      <h2>19. General</h2>
      <ul>
        <li>
          <strong>Entire agreement.</strong> These Terms and the Privacy Policy are the entire
          agreement between you and Kadmoon about the Site and supersede prior communications about
          it. They do not modify any signed agreement between you and Kadmoon.
        </li>
        <li>
          <strong>Severability.</strong> If a provision is held unenforceable, it will be enforced
          to the maximum extent permitted and the remaining provisions stay in effect.
        </li>
        <li>
          <strong>No waiver.</strong> Our failure or delay in enforcing a provision is not a waiver
          of it. A waiver is effective only if in writing and signed by Kadmoon.
        </li>
        <li>
          <strong>Assignment.</strong> You may not assign or transfer these Terms without our prior
          written consent. Kadmoon may assign them freely, including to an affiliate or a successor
          to its business.
        </li>
        <li>
          <strong>No third-party beneficiaries.</strong> These Terms give rights only to you and
          Kadmoon, except that the Kadmoon Parties may enforce sections 10 to 12.
        </li>
        <li>
          <strong>Force majeure.</strong> Kadmoon is not responsible for any failure or delay
          caused by events beyond its reasonable control.
        </li>
        <li>
          <strong>Notices.</strong> We may give notices by posting on the Site or by email to an
          address you provided. Notices to Kadmoon must be sent to {mail} and are effective when we
          confirm receipt.
        </li>
        <li>
          <strong>Interpretation.</strong> Headings are for convenience only. &ldquo;Including&rdquo;
          means &ldquo;including without limitation.&rdquo; These Terms are written in English, and
          the English version controls over any translation.
        </li>
      </ul>

      <h2>20. Contact</h2>
      <p>
        Questions about these Terms: {mail}. {k} is a {siteConfig.region} corporation in the{' '}
        {siteConfig.country}.
      </p>
    </LegalPage>
  );
}
