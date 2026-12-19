# Stockstrail UTM Naming Convention & Campaign Tagging Guide

Consistent UTM tagging eliminates `Direct` (`71.4%`) and `Unassigned / (not set)` (`4.4%`) traffic inflation across `https://www.stockstrail.in` and `https://learning.stockstrail.in`.

---

## Core Rules
1. **Always lowercase:** Never use `LinkedIn`, `WhatsApp`, or `Email`. GA4 is case-sensitive and treats `WhatsApp` and `whatsapp` as separate sources.
2. **Use underscores `_` or hyphens `-` (never spaces or `%20`):** Example: `sip_awareness_dec2026`.
3. **Never tag internal links:** Never add `utm_*` parameters to links pointing from `www.stockstrail.in` to `learning.stockstrail.in` or internal buttons — internal UTMs overwrite the visitor's original acquisition source and break session attribution.
4. **Never include PII:** Never place user emails, phone numbers, names, PAN, or account IDs inside `utm_term`, `utm_content`, or `utm_campaign`.
5. **Follow GA4 Default Channel Grouping values for `utm_medium`** so traffic classifies cleanly instead of falling into `Unassigned`:

| Channel | Allowed `utm_source` | Required `utm_medium` | Notes |
| --- | --- | --- | --- |
| **Email / Newsletter** | `newsletter`, `brevo`, `dispatch` | `email` | Groups into **Email** |
| **Organic Social** | `linkedin`, `instagram`, `facebook`, `youtube` | `social` | Groups into **Organic Social** |
| **Paid Social** | `meta`, `facebook`, `instagram`, `linkedin` | `paid_social` or `cpc` | Groups into **Paid Social** |
| **Messaging (WhatsApp / Telegram)** | `whatsapp`, `telegram` | `social` (or `referral` for communities) | Avoid `utm_medium=chat` (can land in `Unassigned`) |
| **Paid Search (Google Ads)** | Prefer auto-tagging (`gclid`) | `cpc` | Do not override auto-tagging |
| **Google Business Profile (GBP)** | `google` | `organic` | Append `&utm_campaign=gbp_listing` on GBP Website & Posts links |
| **Partner / Affiliate Links** | Partner brand (`assetplus`, `local_ca`) | `referral` | Groups into **Referral** |

---

## Standard Parameters
- `utm_source`: Exact platform or sender sending the visit (e.g., `whatsapp`, `linkedin`, `newsletter`).
- `utm_medium`: Marketing channel category matching GA4 defaults (`email`, `social`, `cpc`, `paid_social`, `referral`, `organic`).
- `utm_campaign`: Specific initiative or month (`sip_planner_q4_2026`, `tax_saving_80c_2026`, `gbp_profile`).
- `utm_content` *(optional)*: Specific placement, button, or post variant (`bio_link`, `cta_button`, `story_swipe`, `post_dec17`).
- `utm_term` *(optional)*: Keyword or audience theme (paid search / A/B segment only).

---

## Ready-to-Use Examples

### 1. Email (Weekly Dispatch / Client Newsletter)
```text
https://www.stockstrail.in/calculators/sip?utm_source=newsletter&utm_medium=email&utm_campaign=saturday_dispatch_dec2026&utm_content=hero_cta
```

### 2. Social Media (Instagram Bio, LinkedIn Posts, Facebook)
- **Instagram Bio:**
  ```text
  https://www.stockstrail.in/check-risk-profile?utm_source=instagram&utm_medium=social&utm_campaign=profile_bio&utm_content=link_in_bio
  ```
- **LinkedIn Company Post (Main Site):**
  ```text
  https://www.stockstrail.in/blog?utm_source=linkedin&utm_medium=social&utm_campaign=sip_discipline_dec2026&utm_content=company_post
  ```
- **LinkedIn Course Promo (Learning Subdomain):**
  ```text
  https://learning.stockstrail.in/courses?utm_source=linkedin&utm_medium=social&utm_campaign=academy_launch_dec2026
  ```

### 3. WhatsApp & Telegram Broadcasts / Status
- **WhatsApp Channel / Broadcast:**
  ```text
  https://www.stockstrail.in/lets-talk?utm_source=whatsapp&utm_medium=social&utm_campaign=year_end_portfolio_review&utm_content=broadcast_cta
  ```
- **Telegram Community:**
  ```text
  https://www.stockstrail.in/services/open-demat?utm_source=telegram&utm_medium=social&utm_campaign=demat_onboarding&utm_content=pinned_post
  ```

### 4. Google Business Profile (GBP Website URL / Posts)
```text
https://www.stockstrail.in/?utm_source=google&utm_medium=organic&utm_campaign=gbp_listing
```

### 5. Partner / External Referrals & QR Codes
- **Partner Referral Link:**
  ```text
  https://www.stockstrail.in/services/mutual-funds?utm_source=partner_portal&utm_medium=referral&utm_campaign=investor_education_2026
  ```
- **Offline Flyer / Business Card QR Code:**
  ```text
  https://www.stockstrail.in/lets-talk?utm_source=print_qr&utm_medium=offline&utm_campaign=chintpurni_office_card
  ```
