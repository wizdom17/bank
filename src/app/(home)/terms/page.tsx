import HomeContact from "@/components/HomeContact";
import Link from "next/link";
import React from "react";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const Page = () => {
  return (
    <div>
      <section className="pb-[120px] pt-[210px] flex items-center justify-center relative bg-terms-bg bg-cover bg-center w-full">
        <div className="flex z-[2] text-white flex-col items-center">
          <h1 className="text-5xl">Terms</h1>
          <div className="flex gap-x-2">
            <Link href={"/"}>Home |</Link>
            <p>Terms</p>
          </div>
        </div>
        <div className="absolute inset-0 w-full h-full bg-black/30"></div>
      </section>
      <section className="p-20 px-5 md:px-20">
        <div className="container font-sans">
          <div className="row">
            <div className="">
              <h2 className="text-xl font-semibold">
                Serica Capital Funds Savings Online Usage Agreement
              </h2>
            </div>
          </div>
          <br />
          <div className="">
            <div className="">
              <p>PLEASE READ THIS AGREEMENT CAREFULLY BEFORE USING THIS SITE</p>
              <br />
              <p>
                This site that may be accessed directly through a website or
                through a mobile application (the "Site") is owned by Western
                Smart Finance Bank Savings, a federal savings bank headquartered
                in Utah (referred to herein as "Bank"), from whom you may obtain
                certain deposit accounts and other banking-related services
                (together the "Products"). Incorporated into this Online Usage
                Agreement by reference are: (i) all other policies described in
                the Site; (ii) the terms and conditions which govern the
                Products; (iii) all additional restrictions displayed on the
                Site, as this Agreement may be updated from time to time by the
                Bank; and (iv) the Online Privacy Statement applicable to this
                Site. These documents, taken together, are collectively referred
                to herein as the “Agreement”. This Agreement governs your use of
                the Site and the various services provided therein.
              </p>

              <p>
                BY USING THIS SITE, YOU AGREE TO THE TERMS OF THE AGREEMENT JUST
                AS IF YOU HAD SIGNED IT. IF YOU DO NOT AGREE TO ABIDE BY THE
                AGREEMENT, DO NOT USE THE SITE OR ACCESS MATERIALS FROM THE
                SITE.
              </p>

              <p>
                This Agreement applies exclusively to your access to and use of
                the Site and does not alter the terms or conditions of any other
                agreement you may have with Bank, including any Product
                agreement.
              </p>
              <br />
              <p>
                <strong>CHANGES AND TERMINATION.</strong>
              </p>
              <br />
              <ul>
                <li>
                  AGREEMENT: The Bank reserves the right, in its sole
                  discretion, to amend or terminate this Agreement in whole or
                  in part, at any time, without notice and liability, including,
                  without limitation, if the Bank believes you have br/eached
                  this Agreement. Any change to this Agreement will be effective
                  when posted on the Site. You agree that your use of the Site
                  after we have posted any changes constitutes consent to those
                  changes. The Bank may terminate the authorization and rights
                  granted herein, which may terminate your access to the Site.
                </li>
                <br />
                <li>
                  SITE: The Site may implement required or automated updates,
                  modifications and re-installations. These updates,
                  modifications and re-installations may occur on a periodic or
                  as needed basis without notice to you. In addition, the Bank
                  may terminate, change, suspend or discontinue any aspect of
                  the Site, including the availability of any features of the
                  Site, at any time. The Bank may remove, modify or otherwise
                  change any content, including that of third parties, on or
                  from the Site. The Bank also may impose limits on certain
                  features and services or restrict your access to the Site
                  without notice or liability. The Bank may terminate your use
                  of the Site at any time in its sole discretion.
                </li>
              </ul>
              <br />
              <p>
                <strong>MONITORING.</strong> The Bank has no obligation to
                monitor the use of the Site. You acknowledge and agree that the
                Bank reserves the right to and may from time to time and
                consistent with the Online Privacy Statement, monitor any and
                all use of this Site for operational or other purposes. During
                monitoring, information may be examined, recorded, copied, and
                used for authorized purposes in accordance with our Online
                Privacy Statement and applicable privacy laws and regulations.
                Use of the Site constitutes consent to such monitoring. In
                particular, the Site may implement automated monitoring. As part
                of that process, the Site may create a unique system
                identification for your registered computer and/or registered
                portable device for security-related and tamper-detection
                purposes.
              </p>

              <p>
                The Bank also reserves the right to investigate suspected
                violations of the Agreement and other potentially illegal
                conduct, including without limitation fraud. Any violation of
                the Agreement or of any applicable law or regulation may be
                referred to law enforcement authorities.
              </p>
              <br />
              <p>
                <strong>INFORMATION PROVIDED BY YOU.</strong> The Bank does not
                want you to, and you should not, send any confidential or
                proprietary information to the Bank via the Site, except in the
                manner provided to you for secure transmissions. You agree that,
                except as provided in Bank’s Online Privacy Statement, any
                information that you or individuals acting on your behalf
                provide through the Site (the “User Feedback”) will not be
                considered confidential or proprietary. By providing any such
                User Feedback through the Site, you grant Bank an unrestricted,
                irrevocable, worldwide, royalty-free license to use, reproduce,
                display, publicly perform, transmit and distribute such User
                Feedback without any consideration due and owing to you for such
                use, and you further agree that Bank is free to use any ideas,
                concepts or know-how that you or individuals acting on your
                behalf provide through the Site. Neither the Bank nor its
                service providers and affiliates shall be subject to any
                obligations of confidentiality regarding submitted information,
                except as agreed by the Bank or as otherwise restricted by the
                Online Privacy Statement and/or by applicable law. You further
                recognize that Bank does not want you to, and you warrant that
                you shall not, provide any User Feedback to Bank that is
                defamatory, threatening, obscene, harassing, or otherwise
                unlawful, or that incorporates the proprietary content of
                another.
              </p>
              <br />
              <p>
                <strong>USER CONDUCT.</strong> In using the Site, you agree:
              </p>

              <ul>
                <li>
                  Not to disrupt or interfere with the security of, or otherwise
                  abuse, the Site, or any services, system resources, accounts,
                  servers or networks connected to or accessible through the
                  Site or affiliated or linked websites.
                </li>
                <li>
                  Not to disrupt or interfere with any other user's enjoyment of
                  the Site or affiliated or linked Sites.
                </li>
                <li>
                  Not to upload, post or otherwise transmit through or on the
                  Site any viruses or other harmful, disruptive or destructive
                  codes, files or programs.
                </li>
                <li>
                  Not to use or attempt to use or access another person's
                  Product, account or personal information, or create or use a
                  false identity on the Site.
                </li>
                <li>
                  Not to attempt to obtain unauthorized access to the Site, the
                  Bank’s servers or networks or portions of the Site or
                  affiliated or linked web sites which are restricted from
                  general access.
                </li>
                <li>
                  Not to use any robot, spider or other automatic device, or
                  manual process to monitor, extract, collect, harvest or copy
                  the Site or any data or data fields contained at the Site
                  including, but not limited to, personally identifiable
                  information of any other user of the Site.
                </li>
              </ul>
              <br />
              <p>
                In addition, you agree that you are solely responsible for
                actions and communications undertaken or transmitted under your
                Product, and that you will comply with all applicable local,
                state and federal laws and regulations, which relate to your use
                of or activities on the Site.
              </p>
              <br />
              <p>
                <strong>ONLINE PRIVACY STATEMENT.</strong> The Site has an
                Online Privacy Statement{" "}
                <a
                  data-type="generic"
                  data-object="link"
                  data-reason="privacy_siteterm"
                  href="privacy-policy.html"
                >
                  Privacy policy
                </a>{" "}
                that describes the types of information that collected when you
                visit the Site and how the Bank uses and shares that
                information.
              </p>
              <br />
              <p>
                <b>ACCOUNT INFORMATION.</b> Information regarding your Products,
                including transaction and other account information provided via
                the Site, are in addition to, and do not replace, Product
                statements. In the event of a conflict with transaction or
                account information provided on the Site, your Product billing
                statement shall govern.
              </p>
              <br />
              <p>
                <b>SYSTEM REQUIREMENTS AND FEES.</b> You acknowledge that you
                have the appropriate computer/device system and Internet access
                to use the Site and understand that your use of the Internet may
                incur certain operational costs such as monthly fees for a
                service provider.&nbsp; You are solely responsible for any and
                all telephone and other communications charges and equipment
                costs relating to your use of the Site. All transmissions by you
                via the Site shall be at your sole risk and Bank shall not be
                responsible for any communications line failure, equipment or
                systems failure or other such occurrence.
              </p>
              <br />
              <p>
                <b>CONSENT TO ELECTRONIC TRANSACTIONS.</b>&nbsp; Your
                affirmative actions in using this Site, such as clicking “I
                Accept”, “Continue”, “Submit” and the like and uploading of data
                to us, signify that you agree to adopt and execute the action or
                electronic record with the intention to be legally bound.&nbsp;
                Such affirmative actions will have the same legal force, effect,
                validity and enforceability as if you affixed a written
                signature to the electronic record, and such electronic
                signature and electronic record shall be deemed to satisfy the
                writing and delivery requirements of any applicable law.&nbsp;
                You agree to transmit and receive electronic records through the
                Site or electronically to any e-mail address we have for
                you.&nbsp; Our electronic or other properly stored copy of such
                electronic signatures and electronic records shall be deemed to
                be the true, complete, valid, authentic and enforceable copy of
                them.&nbsp; You agree not to contest the admissibility, legal
                effect, validity or enforceability of such electronic signatures
                or electronic records in any proceeding arising out of use of
                the Site.
              </p>
              <br />
              <p>
                <strong>SECURITY.</strong>&nbsp; You understand that mobile
                applications and the Internet are not fully secure against
                interception or attacks from third parties. We will try to keep
                this channel secure, but you acknowledge that regardless of
                whether you are using a web br/owser with security features we
                are unable to ensure that data contained in any related Internet
                transmission between us will not be intercepted by third
                parties.&nbsp; You agree that we will not be liable should any
                such interception occur.
              </p>

              <p>
                We utilize passwords and other security devices to protect your
                Products from unauthorized access and you agree to protect and
                keep confidential your account numbers, user ID, passwords and
                any other security credentials used on the Site.&nbsp; If you
                disclose your account number, user ID, password or any other
                security credentials to any person(s) or entity, you assume all
                liability associated with such disclosure.&nbsp; If you permit
                any person(s) or entity, including any data aggregation service
                providers, to use your security credentials to access your
                Products, you are responsible for all transactions and
                activities associated with your Products and for any use of your
                information by such person(s) or entity.
              </p>

              <p>
                Except as otherwise may be provided in the agreement for your
                Products, Bank is not responsible for any losses that result
                from the loss or theft of your mobile device or the loss or
                theft of your information transmitted from or stored on your
                mobile device.&nbsp; You must report immediately any
                unauthorized use of your Products on the Site by contacting Bank
                customer service at .
              </p>
              <br />
              <p>
                <strong>THIRD-PARTY SITES.</strong> As a convenience to you, the
                Site may provide, links to websites operated by other entities.
                If you use these third-party sites, you will leave the Bank’s
                Site. If you decide to visit any linked site, you do so at your
                own risk and it is your responsibility to take all protective
                measures to guard against viruses or other destructive elements.
                The Bank makes no warranty or representation regarding, and does
                not endorse, any linked websites or the information appearing
                thereon or any of the products or services described thereon.
                Links do not imply that the Bank or the Site sponsors, endorses,
                is affiliated or associated with, or is legally authorized to
                use any trademark, trade name, logo or copyright symbol
                displayed in or accessible through the links, or that any linked
                site is authorized to use any trademark, trade name, logo or
                copyright symbol of the Bank or any of its respective affiliates
                or subsidiaries. You are strongly encouraged to exercise caution
                and to use good judgment and discretion when obtaining or
                transmitting information on any third party sites.
              </p>
              <br />
              <p>
                <strong>LIMITED LICENSE.</strong> Subject to this Agreement,
                Bank grants you a non-exclusive, non-transferable, limited right
                to access, use and display the Site and the materials thereon
                ("Materials"). You may not modify the Materials in any way or
                reproduce or publicly display, perform, or distribute or
                otherwise use them for any public or commercial purpose. Except
                as expressly provided herein, Bank does not grant any express or
                implied right to you under any patents, trademarks, copyrights
                or trade secret information.
              </p>
              <br />
              <p>
                <strong>PROMOTIONS.</strong> The Site may contain or offer
                sweepstakes or other promotions, which may be governed by a
                separate set of rules that describe the sweepstakes or promotion
                and may have eligibility requirements, such as certain age or
                geographic area restrictions. It is your responsibility to read
                those rules to determine whether or not your participation,
                registration or entry will be valid and to determine the
                sponsor's requirements of you in connection with the applicable
                sweepstakes or promotion.
              </p>
              <br />
              <p>
                <strong>RESTRICTIONS ON USE OF THE SITE. </strong>The Site may
                be used by you only for the following purposes: obtaining
                information about the Products; obtaining and submitting
                applications for one or more of the Products; reviewing the
                status of your Product(s); accessing your Products; and
                obtaining customer service assistance regarding your Product(s).
              </p>
              <br />
              <p>In order to use the Site, you must be:</p>

              <ul>
                <li>At least 18 years old, and</li>
                <li>A legal resident of the United States.</li>
              </ul>
              <br />
              <p>
                If you do not satisfy the above restrictions on use, you are not
                permitted to use the Site or to access or download Materials
                from the Site.
              </p>
              <br />
              <p>
                Your access to certain applications and features that
                communicate with the Site, as applicable, are subject to
                restriction and/or revocation (such as being shut down) for
                security purposes or according to consistently applied
                content-protection policies. You understand and agree that this
                would likely result in content that was previously available for
                use being unavailable thereafter.
              </p>
              <br />
              <p>
                <b>COMMERCIALLY REASONABLE SECURITY PROCEDURES.</b> By using the
                Site, the Materials and/or any of the services and offerings
                contained therein you acknowledge and agree this Agreement sets
                forth your rights and obligations with respect to the Site and
                the Products made available thereon, all of which are
                commercially reasonable. You further agree to be bound by
                instructions that we may implement from time to time to ensure
                the security of the Site.
              </p>
              <br />
              <p>
                <b>DISCLAIMER OF WARRANTIES.</b>&nbsp; Bank shall not be
                responsible for the accuracy, completeness or use of any
                information received by you through the Site. THE SITE,
                INCLUDING ALL SOFTWARE FUNCTIONS AND CONTENT, ARE PROVIDED ON AN
                “AS IS” OR “AS AVAILABLE BASIS”.&nbsp; BANK DOES NOT MAKE ANY
                REPRESENTANTION OR WARRANTY, EXPRESSED OR IMPLIED, STATUTORY OR
                ARISING FROM COURSE OF CONDUCT, INCLUDING WITHOUT LIMITATION ANY
                WARRANTIES OF MERCHANTABILITY OR FITNESS FOR A PARTICULAR
                PURPOSE OR NON-INFRINGEMENT.&nbsp; BANK DOES NOT MAKE ANY
                WARRANTY THAT YOUR USE OF THE SITE OR THE MATERIALS WILL BE
                UNINTERRUPTED, TIMELY, SECURE OR ERROR FREE, OR THAT DEFECTS, IF
                ANY, WILL BE CORRECTED, OR THAT THE SITE IS FREE OF VIRUSES OR
                OTHER HARMFUL COMPONENTS.&nbsp; SOME JURISDICTIONS DO NOT ALLOW
                FOR THE EXCLUSION OF IMPLIED WARRANTIES, SO THE ABOVE EXCLUSIONS
                MAY NOT APPLY TO YOU.&nbsp; BANK RESERVES THE RIGHT, IN ITS SOLE
                DISCRETION, TO MAKE ANY CHANGES TO THE SITE, THE MATERIALS AND
                THE PRODUCTS, PROGRAMS OR SERVICES DESCRIBED IN THE SITE AT ANY
                TIME WITHOUT NOTICE.
              </p>
              <br />
              <p>
                <strong>LIMITATION OF DAMAGES.&nbsp; </strong>BANK, ITS
                AFFILIATES, AND THEIR RESPECTIVE DIRECTORS, OFFICERS, EMPLOYEES
                AND AGENTS SHALL NOT BE RESPONSIBLE TO YOU OR ANY THIRD PARTY
                FOR ANY TRANSMISSIONS NOT ACTUALLY RECEIVED OR FOR MALFUNCTIONS
                IN COMMUNICATIONS FACILITIES WHICH MAY AFFECT THE ACCURACY OR
                TIMELINESS OF THE ELECTRONIC RECORDS SENT, OR FOR ANY LOSSES,
                ERRORS OR DELAYS ARISING OUT OF YOUR USE OF THE SITE OR ANY
                BROWSER SOFTWARE.&nbsp; IN NO EVENT SHALL BANK, ITS AFFILIATES
                AND THEIR RESPECTIVE DIRECTORS, OFFICERS EMPLOYEES AND AGENTS,
                BE LIABLE&nbsp; FOR DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
                PUNITIVE OR CONSEQUENTIAL DAMAGES (INCLUDING BUSINESS
                INTERUPPTION, LOSS OF INFORMATION OR PROGRAMS OR OTHER DATA ON
                YOUR INFORMATION HANDLING SYSTEM), EVEN IF BANK IS EXPRESSLY
                ADVISED OF THE POSSIBLITY OF SUCH DAMAGES, RELATED TO YOUR USE
                OR ACCESS TO, OR YOUR INABILITY TO USE OR ACCESS, THE SITE, ITS
                CONTENT OR FUNCTIONS OR ANY LINKED WEBSITE.&nbsp; IN NO EVENT
                SHALL THE AGGREGATE LIABILITY OF BANK, ITS AFFILIATES, AND THEIR
                RESPECTIVE DIRECTORS, OFFICERS, EMPLOYEES AND AGENTS, EXCEED ONE
                HUNDRED DOLLARS ($100), REGARDLESS OF THE CAUSE OF ACTION,
                WHETHER IN CONTRACT OR TORT OR OTHERWISE.&nbsp; THE NEGATION OF
                DAMAGES SET FORTH ABOVE ARE FUNDAMENTAL ELEMENTS OF THE BASIS OF
                THE BARGAIN BETWEEN BANK AND YOU.&nbsp; THIS SERVICE AND THE
                MATERIALS WOULD NOT BE PROVIDED WITHOUT SUCH LIMITATIONS.&nbsp;
                THE LIMITATIONS OF LIABILITY AND DISCLAIMERS HEREIN CONTAINED
                APPLY REGARDLESS OF THE FORM OF ACTION, WHETHER IN CONTRACT,
                WARRANTY, STRICT LIABILITY, NEGLIGENCE OR OTHER TORT AND SHALL
                SURVIVE THE TERMINATION OF YOUR USE OR ACCESS TO THE SITE, A
                FUNDAMENTAL BREACH OR BREACHES, OR THE FAILURE OF THE ESSENTIAL
                PURPOSES OF CONTRACT OR THE FAILURE OF AN EXCLUSIVE REMEDY.
              </p>
              <br />
              <p>
                <strong>WAIVER, RELEASE AND INDEMNITY.</strong>&nbsp; You
                release, discharge and hold harmless Bank and its Affiliates and
                their respective directors, officers, employees and agents from
                any and all liability, claims or causes of action (known or
                unknown) arising out of our or their negligence in connection
                with the Site, including, without limitation, liabilities
                arising out of information posted on the Site or otherwise
                provided by Bank.&nbsp; YOU ACKNOWLEDGE THAT YOU HAVE CAREFULLY
                READ THIS WAIVER AND RELEASE PARAGRAPH AND FULLY UNDERSTAND THAT
                IT IS A RELEASE OF LIABILITY.&nbsp; YOU ARE WAIVING ANY RIGHT
                THAT YOU MAY HAVE TO BR/ING A LEGAL ACTION TO ASSERT A CLAIM
                AGAINST US OR THE OTHER PARTIES SET OUT ABOVE FOR OUR OR THEIR
                NEGLIGENCE.
              </p>
              <br />
              <p>
                <strong>INTERNATIONAL USE AND CHOICE OF LAW.</strong> The Site
                is meant for U.S. users and is governed by U.S. law.&nbsp; If
                you are a user from outside the U.S. be aware that you are
                agreeing to be treated as a U.S. user. The Site is controlled,
                operated and administered by the Bank from its offices within
                the United States of America. Access to the Site from
                territories where its contents are illegal is prohibited. This
                Online Usage Agreement shall be governed by the laws of the
                State of Utah and the federal laws of the United States of
                America, without giving effect to conflict-of-law provisions.
                For all disputes arising from or related to the Site, you agree
                to submit to the personal and exclusive jurisdiction of the
                state and federal courts located in Utah.
              </p>
              <br />
              <p>
                <strong>
                  ARBITRATION/WAIVER OF JURY TRIAL. READ THIS ARBITRATION
                  PROVISION CAREFULLY AS IT WILL HAVE A SUBSTANTIAL IMPACT ON
                  HOW LEGAL CLAIMS YOU AND WE HAVE AGAINST EACH OTHER ARE
                  RESOLVED.
                </strong>
              </p>

              <p>
                Special Definition of “We,” “Us” and “Our.” Solely for purposes
                of this Arbitration Provision, the terms “we,” “us” and “our,”
                in addition to the meanings set forth in this Agreement, also
                refer to our employees, officers, directors, parents,
                controlling persons, subsidiaries, affiliates, successors and
                assigns. “We,” “us” and “our” also apply to third parties if you
                assert a Claim against such third parties in connection with a
                Claim you assert against us.
              </p>
              <br />
              <p>
                Claims Subject to Arbitration. A “Claim” subject to arbitration
                is any claim, dispute or controversy between you and us (other
                than an Excluded Claim or Proceeding as set forth below),
                whether preexisting, present or future, which arises out of or
                relates to the Agreement, your use of the Site, any prior
                agreement you have had with us, any transaction conducted with
                us in connection with the Site or Agreement, your use of the
                Site, or any prior agreement. “Claim” has the broadest possible
                meaning and includes initial claims, counterclaims,
                cross-claims, interpleaders, third-party claims and federal,
                state, local and administrative claims and claims which arose
                before the effective date of this Arbitration Provision. It
                includes disputes based upon contract, tort, consumer rights,
                fraud and other intentional torts, constitution, statute,
                regulation, ordinance, common law and equity and includes claims
                for money damages and injunctive or declaratory relief. Upon the
                demand of you or us, Claim(s) will be resolved by individual
                (not class or class-wide) binding arbitration in accordance with
                the terms specified in this Arbitration Provision.
              </p>
              <br />
              <p>
                Excluded Claim or Proceeding. Notwithstanding the foregoing,
                “Claim” does not include: (A) Any dispute or controversy about
                the validity, enforceability, coverage or scope of this
                Arbitration Provision or any part thereof (including, without
                limitation, the Class Action Waiver set forth below and/or this
                sentence); all such disputes or controversies are for a court
                and not an arbitrator to decide. However, any dispute or
                controversy that concerns the validity or enforceability of the
                rules and regulations as a whole is for the arbitrator, not a
                court, to decide. (B) Any individual action brought by you in
                small claims court or your state’s equivalent court will not be
                subject to this Arbitration Provision, unless such action is
                transferred, removed, or appealed to a different court; (C) Your
                or our right to resort to self-help remedies such as the right
                of set off or the right to restrain funds in an account, to
                interplead funds in the event of a dispute, to exercise any
                security interest or lien held in property, or to comply with
                legal process, or to obtain provisional remedies such as
                injunctive relief, attachment, or garnishment by a court having
                appropriate jurisdiction; or (D) Any individual action in court
                by one party that is limited to preventing the other party from
                using a self-help remedy and that does not involve a request for
                damages or monetary relief of any kind. The institution and/or
                maintenance of any such right, action or litigation shall not
                constitute a waiver of the right of either of the parties to
                compel arbitration regarding any other dispute subject to
                arbitration pursuant to this Arbitration Provision. Moreover,
                this Arbitration Provision will not apply to any Claims that are
                the subject of a class action filed in court that is pending as
                of the effective date of this Arbitration Provision in which you
                are alleged to be a member of the putative class for as long as
                such class action is pending.
              </p>
              <br />
              <p>
                Federal Arbitration Act. Notwithstanding any choice of law or
                other provision in this Agreement, the parties agree and
                acknowledge that the Agreement evidences a transaction involving
                interstate commerce and that the Federal Arbitration Act (Title
                9 of the United States Code) (“FAA”) shall govern its
                interpretation and enforcement and proceedings pursuant thereto.
                To the extent state law is applicable under the FAA; the law of
                the State of Utah shall apply.
              </p>
              <br />
              <p>
                Class Action Waiver. Notwithstanding any other provision of this
                Agreement, if either you or we elect to arbitrate a Claim,
                neither you nor we will have the right: (a) to participate in a
                class action, private attorney general action or other
                representative action in court or in arbitration, either as a
                class representative or class member; or (b) to join or
                consolidate Claims with claims of any other persons. No
                arbitrator shall have authority to conduct any arbitration in
                violation of this provision or to issue any relief that applies
                to any person or entity other than you and/or us individually.
                (Provided, however, that the Class Action Waiver does not apply
                to any lawsuit or administrative proceeding filed against us by
                a state or federal government agency even when such agency is
                seeking relief on behalf of a class of borrowers including you.
                This means that we will not have the right to compel arbitration
                of any claim brought by such an agency). The parties to this
                Agreement acknowledge that the Class Action Waiver is material
                and essential to the arbitration of any disputes between the
                parties and is non-severable from this Arbitration Provision. If
                the Class Action Waiver is limited, voided or found
                unenforceable, then the parties’ Arbitration Provision (except
                for this sentence) shall be null and void with respect to such
                proceeding, subject to the right to appeal the limitation or
                invalidation of the Class Action Waiver. The parties acknowledge
                and agree that under no circumstances will a class action be
                arbitrated. Arbitration Procedures. If you or we elect to
                arbitrate a claim, the electing party must notify the other
                party in writing. This notice can be given after the beginning
                of a lawsuit and can be given in papers filed in the lawsuit.
                Otherwise, your notice must be sent to 170 Election Road, Suite
                125, Draper, Utah 84020, Attn: General Counsel and our notice
                must be sent to the most recent address for you in our files.
                Any arbitration hearing that you attend must take place in a
                venue reasonably convenient to where you reside. If a party
                files a lawsuit in court asserting Claim(s) that are subject to
                arbitration and the other party files a motion to compel
                arbitration with the court which is granted, it will be the
                responsibility of the party prosecuting the Claim(s) to select
                an arbitration administrator in accordance with the paragraph
                below and commence the arbitration proceeding in accordance with
                the administrator’s rules and procedures.
              </p>
              <br />
              <p>
                The arbitration will be administered by the American Arbitration
                Association (“AAA”), 1633 Broadway, 10th Floor, New York, NY
                10019, www.adr.org, 1-800-778-7879 or JAMS, 620 Eighth Avenue,
                34th Floor, New York N.Y. 10018, www.jamsadr.com,
                1-800-352-5267. The rules and forms of the AAA and JAMS may be
                obtained by writing to these organizations at the addresses
                listed above. If the AAA and JAMS are unable or unwilling to
                serve as administrator, the parties may agree upon another
                administrator or, if they are unable to agree, a court shall
                determine the administrator. No company may serve as
                administrator, without the consent of all parties, if it adopts
                or has in place any formal or informal policy that is
                inconsistent with and purports to override the terms of the
                Class Action Waiver in this Arbitration Provision. In the event
                of a conflict between the provisions of this Arbitration
                Provision, on the one hand, and any applicable rules of the AAA
                or JAMS or other administrator used or any other terms of this
                Agreement, on the other hand, the provisions of this Arbitration
                Provision shall control.
              </p>
              <br />
              <p>
                A single arbitrator will be appointed by the administrator and
                must be a practicing attorney with ten or more years of
                experience or a retired judge. The arbitrator will not be bound
                by judicial rules of procedure and evidence that would apply in
                a court, nor by state or local laws that relate to arbitration
                proceedings. The arbitrator will apply the same statutes of
                limitation and privileges that a court would apply if the matter
                were pending in court. The arbitrator will take reasonable steps
                to protect customer account information and other confidential
                information if requested to do so by you or us. You or we may
                choose to be represented by counsel. In determining liability or
                awarding damages or other relief, the arbitrator will follow the
                applicable substantive law, consistent with the FAA, that would
                apply if the matter had been brought in court. The arbitrator
                may award any damages or other relief or remedies that would
                apply under applicable law to an individual action brought in
                court, including, without limitation, punitive damages (which
                shall be governed by the Constitutional standards employed by
                the courts) and injunctive, equitable and declaratory relief
                (but only in favor of the individual party seeking relief and
                only to the extent necessary to provide relief warranted by that
                party’s individual claim).
              </p>
              <br />
              <p>
                At your written request, we will pay all filing, hearing and/or
                other fees charged by the administrator and arbitrator to you
                for Claim(s) asserted by you in an individual arbitration after
                you have paid an amount equivalent to the fee, if any, for
                filing such Claim(s) in state or federal court (whichever is
                less) in the judicial district in which you reside. (If you have
                already paid a filing fee for asserting the Claim(s) in court,
                you will not be required to pay that amount again). In addition,
                the administrator may have a procedure whereby you can seek a
                waiver of fees charged to you by the administrator and
                arbitrator. We will always pay any fees or expenses that we are
                required to pay by law or the administrator’s rules or that we
                are required to pay for this Arbitration Provision to be
                enforced. The arbitrator will have the authority to award fees
                and costs of attorneys, witnesses and experts to the extent
                permitted by this Agreement, the administrator’s rules or
                applicable law. However, with respect to Claim(s) asserted by
                you in an individual arbitration, we will pay your reasonable
                attorney, witness and expert fees and costs if and to the extent
                you prevail, if applicable law requires us to or if we must bear
                such fees and costs in order for this Arbitration Provision to
                be enforced. At the timely request of either party, the
                arbitrator shall write a brief explanation of the grounds for
                the decision.
              </p>
              <br />
              <p>
                A judgment on the award may be entered by any court having
                jurisdiction. Notwithstanding any provision in this Agreement to
                the contrary, we will not exercise any right of setoff to any
                arbitration award made to us unless and until the arbitration
                award is confirmed by a court having jurisdiction and becomes a
                final judgment and until any timely appeal thereof is completed.
              </p>
              <br />
              <p>
                Severability and Survival. If any part of this Arbitration
                Provision, other than the Class Action Waiver, is deemed or
                found to be unenforceable for any reason, the remainder shall be
                enforceable. This Arbitration Provision shall survive the
                closing of your account and the termination of any relationship
                between us, including the termination of this Agreement; any
                bankruptcy to the extent consistent with applicable bankruptcy
                law; changes to your Agreement or any related services we
                provide; and the transfer or assignment of your account or any
                related services we provide.
              </p>
              <br />
              <p>
                Effect of Arbitration Award. The arbitrator’s award shall be
                final and binding on all parties, except for any right of appeal
                provided by the FAA. The arbitrator’s award shall be final and
                binding on all parties, except for any right of appeal provided
                by the FAA. However, if the amount in controversy exceeds
                $50,000, you or we can, within 14 days after the entry of the
                award by the arbitrator, appeal the award to a three-arbitrator
                panel administered by the Administrator. The panel shall
                reconsider anew any aspect of the initial award requested by the
                appealing party. The decision of the panel shall be by majority
                vote. Unless the parties agree otherwise and to the extent
                feasible, the appeal will be conducted pursuant to or modeled
                after the JAMS Optional Appeal Procedure, available at
                http://www.jamsadr.com/rules-optional-appeal-procedure/.
                Reference in this Arbitration Provision to “the arbitrator”
                shall mean the panel if an appeal of the arbitrator's decision
                has been taken. The costs of such an appeal will be borne in
                accordance with this paragraph. Any final decision of the appeal
                panel is subject to judicial review only as provided under the
                FAA. A judgment on the award may be entered by any court having
                jurisdiction.
              </p>
              <br />
              <p>
                Notice and Cure; Special Payment. Prior to initiating a Claim,
                you may give us a written Claim Notice describing the basis of
                your Claim and the amount you would accept in resolution of the
                Claim, and a reasonable opportunity, not less than 30 days, to
                resolve the Claim. Such a Claim Notice must be sent to us by
                certified mail; return receipt requested, at 170 Election Road,
                Suite 125, Draper, Utah 84020, Attn: General Counsel. This is
                the sole and only method by which you can submit a Claim Notice.
                Upon receipt of a Claim Notice, we will credit your account for
                the standard cost of a certified letter. If (i) you submit a
                Claim Notice in accordance with this Paragraph on your own
                behalf (and not on behalf of any other party); (ii) you
                cooperate with us by promptly providing the information we
                reasonably request; (iii) we refuse to provide you with the
                relief you request before an arbitrator is appointed; and (iv)
                the matter then proceeds to arbitration and the arbitrator
                subsequently determines that you were entitled to such relief
                (or greater relief), you will be entitled to a minimum award of
                at least $7,500 (not including any arbitration fees and
                attorneys’ fees and costs to which you will also be entitled).
                We encourage you to address all Claims you have in a single
                Claim Notice and/or a single arbitration. Accordingly, this
                $7,500 minimum award is a single award that applies to all
                Claims you have asserted or could have asserted in the
                arbitration, and multiple awards of $7,500 are not contemplated.
              </p>
              <br />
              <p>
                Waiver of Jury Trial and Class Action Waiver. To the extent
                permitted by applicable law, with respect to any Claim or other
                dispute between you and us (as defined in the Arbitration
                Provision) that is tried in court rather than resolved by
                arbitration, you and we hereby agree (a) that the Claim or other
                dispute will be tried by a judge without a jury, and you and we
                knowingly, voluntarily, intentionally and irrevocably waive the
                right to trial by jury in such a proceeding and (b) that any
                such litigation will proceed in court on an individual basis and
                will not proceed as part of a class action.
              </p>
              <br />
              <p>
                <strong>VIOLATIONS OF THIS AGREEMENT.</strong> Bank reserves the
                right to seek all remedies available at law and in equity for
                violations of this Agreement, including the right to block
                access from a particular Internet address to the Site.
              </p>
              <br />
              <p>
                <strong>MISCELLANEOUS. </strong>This Agreement constitutes the
                entire agreement between the Bank and you with respect to the
                terms of usage for the Site. The failure of the Bank to act with
                respect to a breach of this Agreement by you or others does not
                constitute a waiver and will not limit the Bank's rights with
                respect to such breach or any subsequent breaches. No waiver by
                the Bank of any of the terms of this Agreement will be of any
                force or effect unless made in writing and signed by a duly
                authorized office of the Bank. Neither the course of conduct
                between the parties nor trade practice will act to modify this
                Agreement. The Bank may assign its rights and duties under this
                Agreement to any party at any time without any notice to you.
                The Agreement may not be assigned by you without the Bank's
                prior written consent. The section titles in this Agreement are
                inserted only as a matter of convenience and have no legal or
                contractual effect. You agree that the Agreement will not be
                construed against the Bank by virtue of the Bank having drafted
                it. Subject to any contrary provision that may be contained in
                any applicable laws of the State of Utah, any cause of action
                you may have with respect to your use of the Site must be
                commenced within one (1) year after the claim or cause of action
                arises. If for any reason a court of competent jurisdiction or
                arbitrator finds any provision of this Agreement or portion
                thereof to be invalid or unenforceable, that provision shall be
                enforced to the maximum extent permissible so as to affect the
                intent of this Agreement, and the remainder of this Agreement
                shall continue in full force and effect. In the event any of the
                terms or provisions of this Agreement shall be held to be
                unenforceable, the remaining terms and provisions shall be
                unimpaired and the unenforceable term or provision shall be
                replaced by such enforceable term or provision as comes closest
                to the intention underlying the unenforceable term or provision.
                This Agreement shall be subject to any other agreements you have
                entered into with the Bank.
              </p>
              <br />
              <p>
                You agree that you will be responsible for obtaining and
                maintaining all telephone, computer hardware and other equipment
                needed to access and use the Site and that you are solely
                responsible for all fees and costs incurred in order to obtain
                or maintain access to and use the Site. You also agree to comply
                with all rules, laws and regulations that are applicable to your
                use of the Site, including, without limitation, those governing
                your transmission or use of any software or data.
              </p>
              <br />
              <p>
                <strong>CONTACTING BANK.</strong> If you need to contact Bank,
                please contact customer service during normal business hours at
                the phone number and/or email address provided on the Site.
              </p>
              <br />
              <p>Last updated: March 2019.</p>
              <br />
            </div>
          </div>
        </div>
      </section>
      <HomeContact/>
    </div>
  );
};

export default Page;
