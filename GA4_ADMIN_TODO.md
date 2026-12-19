# GA4 Admin UI Todo — Stockstrail (`510023738` / `G-NS7B14241Y`)

These changes are out of scope for application code and must be completed directly in the Google Analytics 4 Admin UI for property **Stockstrail** (`510023738`).

> **Note on Ecommerce Checks:** Stockstrail does not process online checkout transactions or collect payment revenue on the website. All ecommerce audit checks (`Transactions Tracked`, `Transactions Without IDs`, `Purchase Revenue`) can be ignored, and client-side ecommerce tracking must not be implemented.

---

## 1. Raise Event Data Retention (2 Months -> 14 Months)
1. Open **GA4 -> Admin** (bottom-left gear icon).
2. Under **Data collection and modification**, click **Data retention**.
3. Change **Event data retention** from `2 months` to **`14 months`**.
4. Confirm **User data retention** remains **`14 months`** and **Reset user data on new activity** is toggled **ON**.
5. Click **Save**.

---

## 2. Configure Key Events & Lead Counting
1. Go to **Admin -> Data display -> Events**.
   - Note: `generate_lead` fires once per confirmed consultation/contact/risk form insert. Once the updated code is deployed and `generate_lead` appears (or via **Create/Mark as key event** directly under **Key events**), toggle **Mark as key event** **ON** for **`generate_lead`**.
2. Go to **Admin -> Data display -> Key events**.
3. Locate `generate_lead`, click the three-dot menu (**⋮**) -> **Change counting method** -> select **`Once per session`**.
4. Locate **`close_convert_lead`** and **`qualify_lead`**:
   - Change counting method from `Once per event` to **`Once per session`**.
   - **Important:** Website code does **not** emit `close_convert_lead` or `qualify_lead` because lead qualification and conversion happen offline / in the admin CRM after speaking with the client. Either:
     - Configure your CRM/admin backend to send those two events server-side via the **GA4 Measurement Protocol**, **OR**
     - Unmark `close_convert_lead` and `qualify_lead` as Key Events until CRM Measurement Protocol is integrated.
5. Locate **`purchase`** under Key Events -> unmark/remove it as a Key Event (since there is no online checkout flow on `stockstrail.in`).

---

## 3. Configure Internal & Developer Traffic Filters
Code changes stop future `localhost`, `127.0.0.1`, and `192.168.*` hits from firing `gtag.js`. Configure the GA4 Data Filter as a permanent safety net for office/team browsers on production:
1. Go to **Admin -> Data collection and modification -> Data streams**.
2. Click **Stockstrail** (`https://stockstrail.in`, ID `G-NS7B14241Y`).
3. Scroll to **Google tag** -> click **Configure tag settings** -> **Show all** -> **Define internal traffic**.
4. Click **Create**:
   - **Rule name:** `Office and Team IPs`
   - **`traffic_type` value:** `internal`
   - Add IP conditions matching all team/office/home static public IPs (`IP address equals ...` or CIDR).
5. Save the rule.
6. Go to **Admin -> Data collection and modification -> Data filters**.
7. Click **Internal Traffic** -> change **Filter state** from `Testing` to **`Active`** -> **Save**.
8. Keep **Developer Traffic** filter active (`debug_mode` events excluded from standard reports while visible in DebugView).
9. *(Historical Cleanup Note)*: GA4 filters apply only going forward; when analyzing the 17 Nov – 16 Dec 2026 audit window, apply a report filter `Hostname matches stockstrail.in | www.stockstrail.in | learning.stockstrail.in`.

---

## 4. Link Google Ads & BigQuery
### Google Ads Link
1. Go to **Admin -> Product links -> Google Ads links**.
2. Click **Link** -> **Choose Google Ads accounts** -> select your active Google Ads account.
3. Enable **Personalized Advertising** and leave **Auto-tagging** enabled (preserves `gclid`, which our redirects now preserve).
4. Click **Submit**.

### BigQuery Link (Retains Raw Event History Beyond 14 Months)
1. Go to **Admin -> Product links -> BigQuery links**.
2. Click **Link** -> **Choose a BigQuery project** (create a Google Cloud project on Sandbox/Free tier if needed; Daily export of <1M events/day stays within GCP free storage/query limits).
3. Select location **`asia-south1` (Mumbai)** to match Indian financial user base.
4. Choose **Daily** frequency (plus **Streaming** only if real-time SQL dashboards are needed).
5. Click **Submit**.

---

## 5. Register Event-Scoped Custom Dimensions
Go to **Admin -> Data display -> Custom definitions -> Create custom dimension**. Set **Scope = `Event`** for every parameter below so they appear in Explorations and standard reports:

| Dimension Name | Scope | Event Parameter | Description |
| --- | --- | --- | --- |
| `Form Name` | Event | `form_name` | Identifies which lead form submitted (`lets_talk_page`, `home_consultation_hero`, `risk_assessment_quiz`) |
| `Lead Type` | Event | `lead_type` | Categorizes submission (`consultation`, `contact_inquiry`, `risk_assessment`) |
| `Calculator Name` | Event | `calculator_name` | Which calculator was used (`sip`, `lumpsum`, `fd`, `rd`, `emi`, `tax`) |
| `CTA Location` | Event | `cta_location` | Placement/broker clicked for Open Demat CTAs (`open_demat_broker_zerodha`, `header_dropdown`, etc.) |
| `Risk Category` | Event | `risk_category` | Outcome tier of Risk Profile completion (`Conservative` .. `Aggressive`) |

*(Optional additional event parameters also emitted safely: `service_interest`, `source_page`, `link_url`, and built-in `search_term`.)*

---

## 6. Create Manual Audiences
Go to **Admin -> Data display -> Audiences -> New audience -> Create a custom audience** (set Membership Duration to `30 days` or `90 days`):

1. **Form Starters (Abandoned Leads):**
   - **Include users when:** Event = `form_start`
   - **Exclude users when (Temporarily / Permanently):** Event = `generate_lead`
2. **Calculator Users:**
   - **Include users when:** Event = `calculator_used`
   - *(Optional breakdown segments by `calculator_name = sip`, `tax`, etc.)*
3. **Open Demat Intent Users:**
   - **Include users when:** Event = `open_demat_click`
4. *(Optional)* **Risk Profile Completers:**
   - **Include users when:** Event = `risk_profile_completed`

---

## 7. Add GA4 Annotations
Go to **Reports** (or **Admin -> Data display -> Annotations** depending on property UI rollout) -> **Create annotation**:
- **Date:** Production deploy date of `analytics/ga4-audit-fixes` (e.g. `2026-12-17`)
- **Title:** `GA4 Tracking Fixes & Dev Exclusion Live`
- **Description:** `Restricted gtag.js (G-NS7B14241Y) to production hostnames (stockstrail.in, www.stockstrail.in, learning.stockstrail.in) with cookie_domain: auto; deduplicated generate_lead with form_name/lead_type; removed synthetic organic_direct attribution; deployed calculator_used, open_demat_click, risk_profile_completed, and view_search_results.`
