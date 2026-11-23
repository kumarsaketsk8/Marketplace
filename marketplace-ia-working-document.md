# PineOne Marketplace — Stakeholder Responses and Information Architecture

## Purpose and status

Working hypotheses based on the final [stakeholder questions in FigJam](https://www.figma.com/board/ZDRatyOEuPkgYk2zPRANBS/Marketplace?node-id=43-41). These are proposed responses for discussion, not stakeholder decisions or verified platform capabilities. IA implications describe what the portal would need if a response is accepted. Merchant needs remain the primary design priority.

The marketplace contains Pine Labs products (including POS devices and Pine-owned agents) and offerings from external partners and developers. Physical-device interest may lead to a callback; partner products may have a purchase/onboarding journey; agents may have an activation journey. Exact ownership, capabilities, and commercial models remain to be validated.

## 1. Merchant questions: potential responses and IA implications

| Stakeholder question | Potential response to validate | IA implication |
| --- | --- | --- |
| Which offerings are for a business like mine? | Start with business goals and show recommendations based on reliably known business context or a merchant-selected goal; always allow all-catalogue browsing. | Marketplace home: goals, contextual recommendations, search, and Explore all. Explain recommendation reasons. |
| Why choose one solution over another? | Explain the job solved, suitable business, cost model, setup effort, and key differences; offer comparison where options solve a comparable job. | Common listing summary and a comparison view with shared attributes and type-specific details. |
| What is the difference between Pine and partner offerings, and when should I use each? | Present provider identity and support ownership clearly; recommend based on merchant need and fit rather than provider type. Pine-owned agents are Pine offerings. | Provider/type badges and provider/support information on cards and details; optional provider and type filters, not mandatory top-level silos. |
| Which merchant attributes can PineOne reliably use for recommendations at launch? | Begin with verified profile and existing product information, plus optional declared goals; validate availability, accuracy, consent, and permitted use. | Profile-aware recommendation area with a fallback to goal selection and general collections. Do not assume transaction data is available. |
| Which business goals cover high-volume SMB needs without too many choices? | Test a small initial set: accept payments, attract customers, manage operations, and fulfil orders. Treat automation as a capability that may support multiple goals. | Goal-based categories; offerings may appear in more than one goal. Validate labels and coverage with merchants. |
| How can recommendations stay relevant without limiting choice? | Explain why an item is recommended, allow merchants to change goals, and keep search and the full catalogue available. | Recommendations as a home section, not a gate; browse all and filters remain accessible. |
| What minimum information must every offering disclose before commitment? | Outcome, provider, price or price status, eligibility, next action, setup expectations, support ownership, and material data access. Unknown information should be labelled honestly. | Shared detail-page structure and common card facts, with product-specific sections. |
| Can merchants compare hardware, partner products, and agents using common decision facts? | Compare shared facts such as outcome, provider, cost model, setup, eligibility, and support; add relevant type-specific facts and avoid implying unlike products are interchangeable. | Compare view with shared rows and type-specific sections; compare by similar merchant need. |
| How can purchase, activation, and callback journeys be understandable? | Use action-specific labels and show the next steps and commitments before the merchant acts. | Detail page links to distinct purchase, activation, or enquiry flow; each has a preview and confirmation. |
| Who helps if something goes wrong? | Provide a single PineOne entry point and display the actual support owner; validate PineOne's routing and service commitments with operations. | Contextual Get help on details and managed offerings; support case/status where supported. |
| What data will be shared? | Explain the data, recipient, purpose, required versus optional permissions, and available controls before consent. | Data and permissions section on details and activation; review/manage access after activation. |
| How should the platform measure and support adoption beyond activation: individual or consolidated dashboards? | Offer a consolidated status and pending-actions view, with a product-specific view for meaningful usage or outcomes when reliable data exists. | My Marketplace overview → individual offering detail; dashboards vary by product and data availability. |

## 2. External-provider questions: potential responses and IA implications

| Stakeholder question | Potential response to validate | IA implication |
| --- | --- | --- |
| Who can become a provider, and what approval and verification apply? | Partners and agent developers apply as organisations; Pine Labs reviews eligibility against role-specific criteria before granting publishing access. | Provider entry, application, verification, review status, and a workspace unlocked after approval. |
| How are organisations, team members, roles, and responsibilities represented? | One organisation can have authorised administrators and members with roles for listings, analytics, and support; validate exact access model. | Organisation profile, team and permissions in provider settings. |
| What standards, commercial terms, and support obligations must providers understand early? | Present eligibility, listing standards, commercial terms, integration requirements, and support expectations before application or submission. | Provider getting-started and requirements/terms area; link to the applicable requirements in context. |
| How will providers create, preview, submit, revise, and publish, and who approves changes? | Providers draft and preview, submit for Pine Labs review, and respond to requested changes; publication authority and change thresholds require agreement. | Offerings list → draft editor → preview → review/status; version and change history. |
| What listing information is common, and what differs by offering type? | Require a common core of outcome, provider, pricing, eligibility, journey, and support; add product/campaign or agent-specific fields. | Shared offering editor with type-specific configuration sections. |
| How are claims consistent while preserving flexibility? | Set minimum standards and structured decision facts, allow descriptive content, and review claims before publication. | Guidelines and validation in editor; reviewer feedback linked to affected fields. |
| How much control do providers have versus PineOne rules? | Providers configure within defined boundaries; Pine Labs governs mandatory disclosures, approval, merchant protections, and critical changes. Confirm the boundary per capability. | Role-based configuration, locked/required fields, reviewable changes, and explicit ownership labels. |
| What common funnel metrics and type-specific metrics should apply? | Define shared stages—exposure, interest, activation, ongoing use—and add offering-specific metrics such as device leads, campaign conversion, or agent usage. | Provider analytics overview plus offering detail; definitions and data coverage visible. |
| What merchant-level information may providers see, at what stage, and under what consent? | Share only information necessary for the authorised journey and with appropriate merchant consent and role access; exact fields and timing need legal and business validation. | Restricted merchant/lead views, consent status, permissions, and access controls; aggregate analytics where identity is not needed. |
| How are exposure, interest, activation, usage, and outcomes distinguished across external handoffs? | Use agreed event definitions and partner reporting/integration where available; show missing or delayed data instead of implying a complete funnel. | Funnel dashboard with stage definitions, source, freshness, and handoff status. |

## 3. Pine Labs internal questions: potential responses and IA implications

| Stakeholder question | Potential response to validate | IA implication |
| --- | --- | --- |
| What information and readiness are needed before listing a Pine Labs product? | Assign a product owner and establish accurate listing content, price/quote model, eligibility, lead routing, fulfilment, and support readiness before review. | Internal offerings workspace with readiness checklist, ownership, and review status. |
| How will teams monitor listing performance, enquiries, fulfilment, and support? | Provide an offering-level view linked to leads, operational status, and support, with shared definitions and role-based access. | Internal offering detail → performance, enquiries, fulfilment, and support views. |
| Which teams can review and approve external providers and offerings? | Assign designated provider and offering reviewers, with clear final decision authority and separation of duties where needed. | Role-based review queues, assignment, decision history, and escalation. |
| What joining criteria apply, and how should partners and agent developers differ? | Use common organisation, commercial, and support checks plus relevant technical, data, security, and agent capability checks. Stakeholders define the actual criteria. | Provider application detail with common and provider-type review sections. |
| What must Pine Labs evaluate before a product, campaign, or agent is published? | Review merchant-facing accuracy, price/terms, eligibility, journey, fulfilment, support, and data/capability risks where relevant. | Offering review workspace with structured criteria, preview, feedback, and decision. |
| How will providers submit, track, and respond to reviews? | Use a shared status model and feedback loop: draft → submitted → in review → changes requested or approved/rejected; confirm who publishes. | Provider submission/status view connected to internal review queue and comments. |
| Which changes require renewed approval? | Material changes to pricing, eligibility, claims, data access, agent actions, or fulfilment should be candidates for review; final thresholds need policy agreement. | Version comparison, change classification, approval history, and pending/live states. |
| How will Pine Labs monitor providers and offerings and intervene? | Monitor quality, support and merchant outcomes; give authorised users escalation, remediation, pause, and removal controls with merchant impact reviewed. | Provider/offer health and case views; controlled intervention actions and audit trail. |

## 4. Proposed merchant information architecture

This is a starting hypothesis for the marketplace section within the existing PineOne dashboard. Names and priorities need merchant testing and stakeholder confirmation.

```text
PineOne dashboard
└── Marketplace
    ├── Discover
    │   ├── Business goals / curated collections
    │   ├── Recommended for you (when context is reliable)
    │   └── Search / Explore all
    │       ├── Goal, provider, type, price and compatibility filters
    │       └── Search results / category results
    ├── Offering detail
    │   ├── Outcome, fit, provider and decision facts
    │   ├── Pricing, eligibility, setup and support
    │   ├── Data access and permissions (where applicable)
    │   └── Next action → enquiry / purchase / activation
    ├── Compare offerings (where comparable)
    └── My Marketplace
        ├── In progress: enquiries, purchases, onboarding, pending actions
        ├── Active: devices, partner products and agents
        ├── Needs attention: issues and required actions
        └── Offering management: status, usage where available,
            permissions, billing information and contextual help
```

**Navigation principle:** business goals are primary discovery routes; Pine Labs, partner, and agent identities remain visible as labels and filters. An offering may belong to multiple goals. My Marketplace is a persistent management destination, not another product category.

### Core merchant journeys

1. **Discover → evaluate:** choose a goal or search → review results → open details → compare if useful.
2. **Enquire about a device:** details → review callback steps → enter requirements/quantity → submit → track request in My Marketplace.
3. **Purchase or connect a partner product:** details → review plan, eligibility, and data sharing → purchase/connect through the applicable flow → resume setup and track status.
4. **Activate an agent:** details → review capabilities, permissions and approval boundaries → activate → reach a first useful action → manage access and support.

### States and boundaries to design

- No reliable personalisation: show goal-based collections and the full catalogue.
- No price or timeline: state `Custom quote` or `Timeline to be confirmed`; do not invent values.
- Ineligible or incompatible: explain why when known and offer a relevant next step or alternative.
- External handoff: identify the provider, destination, next step, and what can be tracked on return.
- Pending, failed, or delayed: retain progress and provide a clear action or support route.
- Product data unavailable: show status/usage as unavailable or delayed; do not fabricate a dashboard.
- Agent or integration disconnected: explain operational and data consequences before the merchant confirms.

## 5. Decisions to validate before treating the IA as settled

1. Which merchant goals and labels reflect actual SMB language and priorities?
2. Which profile and product data can PineOne reliably use for recommendations and eligibility?
3. What are the confirmed fulfilment, pricing, support, and data-sharing models for each initial offering?
4. Can partner systems send status and usage events back to PineOne, and how fresh will they be?
5. Who owns support, publication, approval, and intervention across Pine Labs and providers?
6. What permissions and controls can the first release genuinely enforce for partner products and agents?
7. What first-value outcome and success metric is meaningful for each offering type?

The IA should be revised after stakeholder interviews and merchant validation; proposed dashboards, comparisons, personalisation, and unified support depend on actual data and operational capabilities.
