# PineOne Unified Marketplace — Problem Framing

## Purpose

Create one PineOne Marketplace where SMB merchants can discover Pine Labs POS devices, partner solutions, and business agents in one place. This document records the problem framing and solution direction agreed during discussion. It is intentionally not a prototype specification.

## Merchant context

The primary users are SMB merchants. They are time-constrained, cost-conscious, and may not have dedicated technology or procurement teams. They think in terms of business outcomes rather than internal marketplace types or technology categories.

## Problem buckets

1. Help me find the right solution
2. Help me understand the commitment
3. Help me trust the marketplace and its providers
4. Help me reach and sustain the intended outcome

---

## Challenge 1 — Help me find the right solution

### Problem statement

> SMB merchants struggle to identify which marketplace offerings are relevant to their business and current priorities when Pine Labs hardware, partner products, and AI agents are presented together.

### Merchant problems within this challenge

- **Where do I start?** A large, mixed catalogue offers no clear first action.
- **Which of these is for a business like mine?** A salon, kirana store, restaurant, and online seller should not begin with the same choices.
- **Why should I choose this rather than that?** Multiple offerings can appear to solve the same growth or operations need, without making the difference clear.
- **What is an agent and when should I use one?** The concept can feel technical or abstract to a merchant who is unfamiliar with AI agents.

### Design principle

The marketplace should begin with the merchant's desired business outcome—not whether an item is a Pine Store device, partner solution, or agent. Those product types remain useful labels after a merchant has found a relevant option.

### Interaction direction agreed for exploration

Use plain-language business goals as the first level of discovery:

- Accept payments in-store
- Get more customers
- Manage my business
- Deliver orders
- Save time with automation
- Explore all solutions

The discovery path should be:

```text
Business need → Relevant recommendation → Specific solution
```

Example:

```text
Manage my business → Simplify accounting and track sales → Zoho Books
```

### Listing-card information needed for discovery

Before opening a product, a merchant should be able to understand:

- The business outcome it supports
- A one-line explanation of how it helps
- The intended merchant or business type
- Product type: Pine Labs device, partner solution, or PineOne agent
- Indicative price or pricing model
- Setup effort/time and the next-step type

### Personalisation inputs to consider

Recommendations can be informed by:

- Merchant business category
- Online, offline, or omnichannel selling model
- Existing Pine Labs products and device usage
- Merchant-selected business goal
- Business stage: starting, growing, or established
- Previous marketplace activity, such as saved or viewed solutions

Personalisation must assist discovery without hiding the full catalogue. **Explore all solutions** should always be available.

### Relevant marketplace references

| Marketplace | Discovery pattern worth studying |
| --- | --- |
| [Shopify App Store](https://apps.shopify.com/) | Organises apps around merchant jobs such as selling, shipping, marketing, and store management; uses trust signals such as Built for Shopify. |
| [Square App Marketplace](https://squareup.com/us/en/app-marketplace) | Curates apps for independent businesses with staff picks, popular apps, category browsing, ratings, trials, and price cues. |
| [Stripe App Marketplace](https://marketplace.stripe.com/) | Provides a broad functional catalogue with categories such as accounting, logistics, marketing, POS, productivity, and support. |
| [Wix App Market](https://www.wix.com/app-market) | Makes browsing approachable through familiar business-intent categories, trending topics, featured apps, and team picks. |
| [Zoho Marketplace](https://marketplace.zoho.com/) | Uses categories, tags, ratings, pricing, deployment type, and labels for built-in versus external integrations. |

### Initial design hypothesis to validate later

An outcome-first marketplace with a small, contextual set of recommendations will help SMB merchants begin more confidently than a marketplace organised primarily by provider or product category.

### Open questions

- Which merchant attributes can PineOne reliably use for recommendations at launch?
- Which business goals cover the highest-volume SMB needs without creating too many choices?
- Which offerings are eligible for instant activation, purchase, enquiry, or callback?
- What evidence can substantiate a recommendation (merchant type, existing product, usage pattern, or a self-declared need)?

---

## Challenges 2–4 — To be discussed

### Challenge 2 — Help me understand the commitment

#### Problem statement

> Before committing to a product, SMB merchants cannot quickly understand what it will cost, whether it is suitable for them, how much effort it requires, or what will happen after they act.

#### Merchant problems within this challenge

- **What will this cost me?** Setup fees, subscriptions, renewals, usage charges, and taxes can be unclear or discovered late.
- **What exactly happens when I click?** A merchant may not know whether the action activates a service, begins a purchase, checks eligibility, or submits a callback request.
- **Can I use this?** Eligibility requirements—such as business type, location, KYC status, current Pine Labs products, or transaction volume—can cause late-stage rejection.
- **How much work will it take?** The merchant may not know the setup time, documentation, staff training, technical integration, or sales contact required.
- **Is the value worth the commitment?** Product features do not help a merchant estimate the business outcome or decide between alternatives.

#### Design principle

Every offering should make the commitment visible before the merchant begins the journey. A merchant should not need to submit contact details or leave PineOne to learn its price, eligibility, effort, or next step.

#### Interaction direction agreed for exploration

Use a consistent **decision facts** block on every listing card and product detail page:

| Decision fact | Example |
| --- | --- |
| Business outcome | `Bring more local customers through Google Ads` |
| Indicative cost | `From ₹X/month`, `Free`, or `Custom quote` |
| Next-step type | `Activate now`, `Buy device`, `Check eligibility`, or `Request callback` |
| Time to start | `5 minutes`, `1 business day`, or `Advisor callback within 24 hours` |
| Eligibility/compatibility | `Works with your Pine Labs terminal` or `GST registration required` |
| Provider and support | `Provided by Zoho; setup support through PineOne` |

#### Action-language standard

Do not use generic calls to action such as `Get started` or `Learn more` when the transaction type is known. Use clear, outcome-specific labels:

- `Buy device`
- `Activate now`
- `Check eligibility`
- `Request callback`
- `Compare options`

#### Recommended interaction patterns

- **Card-level transparency:** show the outcome, starting price/model, setup effort, and transaction type before the merchant opens a listing.
- **Product decision page:** prioritise the business outcome, decision facts, eligibility, and next steps above feature detail.
- **Eligibility before lead capture:** provide a short check before collecting contact details; explain the reason and an alternative if the merchant is not eligible.
- **Clear fulfilment preview:** for lead-led or device products, show the sequence before form entry: `Share requirement → Advisor calls → Quote → Delivery and installation`.
- **Comparison tray:** allow merchants to shortlist two or three products and compare cost, requirements, setup time, provider, and support in one view.
- **Agent capability boundary:** show what an agent can do now, what it needs access to, and which actions require merchant approval.
- **Price states:** distinguish free, free trial, from-price, fixed price, usage-based price, and custom quote; avoid using a single ambiguous `Pricing available` label.

#### Relevant marketplace references

| Marketplace | Commitment-clarity pattern worth studying |
| --- | --- |
| [Shopify App Store — finding and choosing apps](https://help.shopify.com/en/manual/apps/finding-choosing-apps) | Listing pages expose pricing; the marketplace calls out recurring, one-time, and usage-based app charges, and marks incompatible apps with the unmet requirement. |
| [HubSpot App Marketplace — installation](https://knowledge.hubspot.com/marketplace/install-apps-in-the-hubspot-marketplace) | App listings show provider, installs, requirements, compatible plans, data sharing, pricing tiers, and support options before installation. |
| [Square App Marketplace](https://squareup.com/us/en/app-marketplace) | Browsing cards make key commitment cues visible: free status, free-trial length, starting price, and merchant ratings. |
| [Zoho Marketplace guided tour](https://help.zoho.com/portal/en/kb/desk/integrations-and-marketplace/general/articles/navigating-the-marketplace-guided-tour) | Lets users refine choices by edition, price (free/paid), and rating, helping merchants rule out unsuitable products early. |
| [Stripe App Marketplace](https://marketplace.stripe.com/) | Provides category and pricing filters, including cost, so businesses can qualify a broad catalogue before opening each listing. |

#### Initial design hypothesis to validate later

Making cost, eligibility, setup effort, provider, and next-step type consistently visible before action will reduce low-intent leads and help merchants make faster, more confident choices.

#### Open questions

- Which pricing data can each partner provide reliably, and can it be displayed consistently?
- Which eligibility rules can be checked silently from PineOne data, and which need merchant input?
- What service-level commitment can PineOne make for callbacks, quotes, delivery, activation, and installation?
- Can merchants compare items across hardware, partner products, and agents using a common set of decision facts?
- Which outcomes can be substantiated without overstating expected business results?

### Challenge 3 — Help me trust the marketplace and its providers

#### Problem statement

> When PineOne presents third-party products and agents alongside its own products, SMB merchants can be unsure who is accountable, what data is shared, and how much control they retain.

#### Merchant problems within this challenge

- **Who am I buying from?** The merchant may not know whether Pine Labs, a partner, or both own delivery, billing, setup, and issue resolution.
- **Who helps if something goes wrong?** A merchant can be passed between PineOne, the partner, sales, and support teams.
- **What data will be shared?** Transaction, business, customer, and operational data are sensitive; consent and data use can feel opaque.
- **Can I trust this recommendation?** Merchants may suspect that a promoted product is being sold to them rather than recommended because it is suitable.
- **What can an agent do on my behalf?** Agents create additional concerns around access, incorrect actions, financial impact, and loss of control.

#### Design principle

PineOne should be the merchant's trusted orchestrator: every offering must have a visible accountable provider, clear data and permission disclosure, and a single path to help or control. The merchant should never need to infer ownership from a logo.

#### Interaction direction agreed for exploration

Use a standard **trust and accountability** block on every product detail page:

| Trust fact | Example |
| --- | --- |
| Provided by | `Zoho Books, available through PineOne` |
| PineOne's role | `Helps you discover and begin setup` |
| Billing owner | `Subscription billed by Zoho` |
| Support owner | `Zoho product support; PineOne onboarding support` |
| Data used | `Sales totals shared for reconciliation` |
| Merchant controls | `Disconnect at any time from My Marketplace` |

#### Recommended interaction patterns

- **Visible provider identity:** show the provider, PineOne's role, billing owner, and support owner next to—not below—the primary action.
- **Plain-language data consent:** group permissions by purpose and explain the benefit, e.g. `Sales totals — required to reconcile payments`; differentiate required and optional access.
- **Pre-activation review:** show what data is shared, what the product can access, and the privacy policy before activation—not after it.
- **Verified partner signal:** use a meaningful PineOne verification/quality marker only when it represents a real review or service standard.
- **Recommendation transparency:** label paid placements or promotions; distinguish `Recommended for your business` from `Sponsored`.
- **Agent trust ladder:** default agents to read/summarise, then recommend, then draft; require merchant approval before consequential actions such as spending, customer communication, or configuration changes.
- **Persistent control centre:** in `My Marketplace`, let merchants review access, pause/disconnect products, manage agent permissions, see billing/support ownership, and get help.
- **One support entry point:** let merchants describe the issue in PineOne; route internally while retaining a single merchant-facing ticket/status view.

#### Relevant marketplace references

| Marketplace | Trust and control pattern worth studying |
| --- | --- |
| [Shopify — installing and setting up apps](https://help.shopify.com/en/manual/apps/install-setup-apps) | Shows requested data access and the developer's privacy policy at installation; permissions can be reviewed later. |
| [Shopify — managing apps](https://help.shopify.com/en/manual/apps/managing-apps) | Provides a post-installation view of billing, privacy, permission detail, security checks, compatibility, support, and uninstall controls. |
| [HubSpot — managing app access](https://knowledge.hubspot.com/integrations/manage-access-to-apps) | Centralises approval, installation access, optional data permissions, and revocation for connected apps. |
| [HubSpot — marketplace installation](https://knowledge.hubspot.com/marketplace/install-apps-in-the-hubspot-marketplace) | Makes the app creator, shared-data direction, support route, and uninstall path visible. |
| [Square — third-party integrations](https://squareup.com/help/gb/en/article/5437-manage-your-square-app-marketplace-subscriptions) | Explicitly tells sellers that partners manage their own services/subscriptions and gives a dashboard-level disconnect control. |

#### Initial design hypothesis to validate later

Explicit provider ownership, simple consent, a clear support route, and reversible controls will increase willingness to adopt partner products and agents, especially for merchants who are unfamiliar with the provider.

#### Open questions

- What quality, security, and support criteria must a partner meet to receive a PineOne verification label?
- Which data is required versus optional for each product, and how can that be stated in merchant language?
- Can PineOne provide one first-line support path and status view for all marketplace offerings?
- Which agent actions are advisory only, require a one-time approval, or need approval every time?
- What is the appropriate data-retention/deletion experience when a merchant disconnects a partner or agent?

### Challenge 4 — Help me reach and sustain the intended outcome

#### Problem statement

> A merchant's journey does not end when they show interest, buy a device, or activate a solution. Different fulfilment paths can fragment onboarding, progress tracking, support, and ongoing management—leaving the merchant without a clear path to value.

#### Merchant problems within this challenge

- **What is happening with my request?** A callback, quote, delivery, installation, or activation may disappear after the merchant expresses interest.
- **What do I need to do next?** KYC, permissions, documents, account connection, plan selection, or scheduling tasks may be scattered across channels.
- **Will this work with my current setup?** Merchants need confidence about POS, accounting, payment, shipping, and staff-workflow compatibility.
- **How do I get value after setup?** A completed installation is not the same as successful adoption; the merchant may not know the next action or whether the service is working.
- **Where do I go for help later?** Support and issue resolution can become fragmented across PineOne and partners.

#### Design principle

Marketplace should own continuity from discovery through activation, adoption, and support. While fulfilment can differ by product, the merchant should see one understandable status model and one persistent place to manage everything.

#### Interaction direction agreed for exploration

Create a unified **My Marketplace** area with three clear states:

```text
In progress → Active → Needs attention
```

Every requested, purchased, or activated product appears here with a current status, next action, accountable provider, and support entry point.

#### Recommended interaction patterns

- **Product journey tracker:** show the current step and the next expected step. Example for hardware: `Interest received → Advisor assigned → Quote approved → Delivery scheduled → Installed`.
- **Single action inbox:** aggregate outstanding tasks such as KYC, account connection, plan choice, consent, document upload, or installation scheduling.
- **Resume, not restart:** save the merchant's progress and return them to the exact incomplete step from Marketplace.
- **Compatibility status:** state whether an offering works with the merchant's current Pine Labs products and connected business tools before and during setup.
- **Outcome-led activation:** after installation, guide merchants to a first-value action rather than simply showing `Setup complete`—for example, connect the first account, view the first report, create the first campaign, or run the first agent summary.
- **Active-product health:** make stalled setup, connection failure, expired consent, support case, or required action visible as a calm, specific status.
- **Unified support context:** launch support from the relevant marketplace item with the provider, product, installation stage, and previous activity already attached to the request.
- **Manage/exit safely:** let merchants pause, disconnect, cancel, or uninstall from the same management area, while explaining service and data consequences beforehand.

#### Relevant marketplace references

| Marketplace | Continuity pattern worth studying |
| --- | --- |
| [Shopify — managing apps](https://help.shopify.com/en/manual/apps/managing-apps) | Keeps a post-installation record of an app's billing, usage, permissions, compatibility, activity, security, support, and uninstall controls in one administrative view. |
| [HubSpot — marketplace installation](https://knowledge.hubspot.com/marketplace/install-apps-in-the-hubspot-marketplace) | Provides installation setup guides, support access from a listing, and connected-app management/uninstall after activation. |
| [Square — third-party integrations](https://squareup.com/help/gb/en/article/5437-manage-your-square-app-marketplace-subscriptions) | Makes installed apps manageable from the Square Dashboard and brings connected add-ons into the POS environment. |
| [Shopify — app installation](https://help.shopify.com/en/manual/apps/install-setup-apps) | Guides users through an installation flow, then allows later access to settings, charges, developer help, and removal. |
| [HubSpot — connected-app access](https://knowledge.hubspot.com/integrations/manage-access-to-apps) | Centralises installed-app access and revocation, reinforcing that adoption management is ongoing rather than a one-time installation. |

#### Initial design hypothesis to validate later

A single `My Marketplace` view that exposes current status, next action, product health, and contextual support will reduce abandonment after expression of interest and improve successful activation/adoption across different fulfilment models.

#### Open questions

- Which status milestones can each partner send back to PineOne in real time?
- Can all journeys use a shared status vocabulary while retaining product-specific steps?
- What counts as activation versus demonstrated first value for hardware, partner products, and agents?
- Which outstanding actions can be completed inside PineOne, and which must hand off to a partner?
- What support-service levels and escalation paths can PineOne commit to for each offering type?

---

## External providers — challenges and platform questions

Merchants remain the primary users. External partners and agent developers are a second user group: they create and configure offerings, manage merchant journeys, and monitor performance. Their needs overlap, but product campaigns and AI agents may require different configurations and controls. The questions below are exploratory, not settled requirements.

### 1. Join and establish a provider presence

**Challenge:** External providers need a clear, predictable route to join PineOne and understand whether their organisation and offerings qualify.

- Who can become a provider, and what approval and verification process applies to partners and agent developers?
- How will organisations, team members, roles, and responsibilities be represented and managed?
- What standards, commercial terms, and support obligations must providers understand before investing effort?

### 2. Create and publish an offering

**Challenge:** Providers need to turn their product, campaign, or agent into a clear merchant-facing listing without knowing PineOne's internal processes.

- What common listing information should every offering provide, and what differs by offering type?
- How will providers create, preview, submit, revise, and publish offerings, and who approves each change?
- How will PineOne enforce accurate, consistent merchant-facing claims while giving providers sufficient flexibility?

### 3. Configure the merchant journey and commercial offer

**Challenge:** Providers need to configure plans, eligibility, pricing, onboarding, and fulfilment while merchants experience a coherent PineOne journey.

- Which parts of pricing, plans, eligibility, onboarding, and fulfilment can providers configure themselves?
- Where should the merchant journey stay within PineOne, and where can it transition to a provider's system?
- How will changes to an offer affect existing merchants, and how will merchants be informed?

### 4. Build, configure, and govern agents

**Challenge:** Agent developers need a way to publish and maintain useful agents while PineOne and merchants retain appropriate control over access and actions.

- What integration, configuration, testing, and documentation capabilities must the platform provide to external agent developers?
- How will the platform define, review, and communicate an agent's data access, capabilities, action permissions, and approval boundaries?
- How will versions, failures, incidents, suspension, and retirement be managed without disrupting merchants?

### 5. Understand merchant engagement and performance

**Challenge:** Providers need trustworthy visibility into discovery, interest, conversion, adoption, and ongoing performance to improve their offerings.

- What shared metrics and funnel definitions should apply across campaigns, partner products, and agents, and which metrics are specific to each?
- What merchant-level information may providers see, at which stage, and under what consent and access controls?
- How will the platform distinguish exposure, interest, activation, ongoing use, and merchant outcomes, including handoffs to external systems?

### 6. Manage merchant relationships and support

**Challenge:** Providers need to respond to merchant interest, complete onboarding, and resolve issues without creating fragmented experiences for merchants.

- How will leads, onboarding status, merchant actions, and support cases be shared between PineOne and providers?
- Who owns the merchant relationship and each support stage, and how are handoffs and escalations made visible?
- What response expectations and operational tools are needed for timely fulfilment and issue resolution?

### 7. Manage commercial operations and offering lifecycle

**Challenge:** Providers need to understand commercial performance and maintain offerings over time, while changes remain predictable for merchants.

- How will billing ownership, fees, revenue sharing, settlements, refunds, and reconciliation work across different offerings?
- How will providers manage drafts, live offers, changes, pauses, renewals, and retirement?
- What happens to existing merchants, subscriptions, data access, and support when an offering or provider leaves the marketplace?

### Cross-platform tension

Provider flexibility must be balanced with merchant clarity, safety, and continuity. A single provider workspace can offer a common foundation while allowing product-specific workflows; the right boundary remains to be explored.

---

## Pine Labs internal users — challenges and platform questions

### 1. Create and manage Pine Labs offerings

**Challenge:** Pine Labs teams need clear ownership and controls to bring their own products into the marketplace and manage them throughout their lifecycle.

- Which internal teams own each offering, and what roles and permissions do they need?
- What information and operational readiness must be in place before a Pine Labs product can be listed?
- How will teams create, configure, review, and approve an offering and its merchant journey?
- How will existing Pine Store products and lead-capture journeys transition to the unified marketplace?
- Who can update, publish, pause, or retire an offering, and what approvals are needed for changes?
- How will teams monitor listing performance, merchant enquiries, fulfilment, and support?

### 2. Approve external providers and their offerings

**Challenge:** Pine Labs needs a consistent and accountable way to approve external partners and developers, review their offerings, and oversee them after launch.

- Which teams have authority to review and approve external providers and their offerings?
- What criteria must a provider meet to join, and how should these differ for partners and agent developers?
- What must Pine Labs evaluate before a product, campaign, or agent is published, including its merchant journey, commercial terms, data access, and capabilities?
- How will providers submit, track, and respond to onboarding and offering reviews?
- Which changes to an approved provider or live offering require renewed approval?
- How will Pine Labs monitor providers and offerings after launch, and when can it intervene, suspend, or remove them?
- How will decisions, accountability, and the impact on existing merchants be communicated and recorded?
