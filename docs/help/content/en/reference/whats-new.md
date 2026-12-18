---
id: ref.whats-new
title: What's new in FacilityOS
module: Reference
category: getting-started
audience: public
apps: [admin, staff, mobile, customer]
roles:
  [
    owner,
    admin,
    site_manager,
    department_manager,
    supervisor,
    technician,
    staff,
    viewer,
    customer,
  ]
version: '0.9'
reviewed: '2026-11-15'
owner: Customer Success
description: Release history of FacilityOS by version, with what is new and what is still pending activation.
routes: []
screenshots: [phase8-01-onboarding-starter-pack.png]
related:
  [
    exports.overview,
    import.overview,
    setup.wizard,
    saas.plan-usage,
    setup.invitations,
    reports.dashboard,
    customer.requests,
    mobile.install,
    staff.my-day,
    scheduling.recurring,
    templates.builder,
    sites.create,
  ]
sources:
  - docs/phase8-report.md
  - docs/phase7-report.md
  - docs/development-roadmap.md
  - docs/help/site.yaml
keywords: [release notes, changelog, new features, version, update]
---

## 0.9 — 15 November 2026

- **Help Center** with search, module and role guides, troubleshooting, FAQs, quick starts and 45
  workflow diagrams, in English with draft Malayalam, Hindi and Arabic staff guides.
- **Help buttons** in every app open the article for the screen you are on, in your language where
  available ([Finding your way around](article:gs.navigation)).
- **PDF manuals** (complete system, administrator, staff web, mobile app, customer portal, workflow
  reference and quick starts) generated from the same articles.
- Clearer in-app texts on assignment, evidence capture, reports and retention.
- New names: **Sites** are now **Business Centers**, **Locations** are **Areas** (with a new icon) and
  **Facility types** are **Facility categories**. A new area opens on its own page with its
  **Facilities** first, so you add facilities straight after the area.
- One FacilityOS logo in every app, the mobile launcher icon and the splash screen.

## 0.8 — 15 November 2026

- **Excel, PDF and CSV export** on every list and report, with filters, column choice, progress and
  no silent truncation ([Exports](article:exports.overview)).
- **Import Center** for master data and opening stock, with templates, dry-run validation, error
  reports and safe resume ([Import](article:import.overview)).
- **Company setup** wizard with progress and **starter packs** for seven business types
  ([Company setup](article:setup.wizard)).
- **Plans and subscriptions**: **Administration → Plan & usage** shows limits, usage, features,
  billing history and support-access requests ([Plan & usage](article:saas.plan-usage)).
- **Invitations** by email and role, accepted with a verified email ([Invitations](article:setup.invitations)).
- The Sharaco platform console for Sharaco staff.

![Starter pack selection in Company setup](screens/phase8-01-onboarding-starter-pack.png)

## 0.7 — 15 November 2026

Reports & analytics with the **Management dashboard**, the **customer portal**, compliance records,
maintenance costs, audit history and backup status ([Management dashboard](article:reports.dashboard),
[Customer requests](article:customer.requests)).

## 0.6 — 15 November 2026

The Android/iOS **mobile app** with QR scanning, photos, GPS, attendance and offline work
([Install the mobile app](article:mobile.install), [Offline work](article:mobile.offline)).

## 0.5 — 14 November 2026

The **Staff web** portal for daily work: My Day, tasks, checklists, rework, problem reports, work
orders, calendar, notifications and supervisor approvals ([My Day](article:staff.my-day)).

## 0.4 — 14 November 2026

Recurring scheduling, task calendar, preventive maintenance, work orders, complaints, escalations, SLA
monitoring and notifications ([Recurring tasks](article:scheduling.recurring)).

## 0.3 — 14 November 2026

Task templates with checklist builder, RACI and publishing; task execution and approvals
([Template builder](article:templates.builder)).

## 0.2 — 14 November 2026

People and teams, assets and transfers, materials, stores and the stock ledger.

## 0.1

Company profile, clients, contracts, business centers, areas and facilities ([Create a business center](article:sites.create)).

## Still pending activation

These are built but depend on infrastructure or approvals that are not in place yet. They are described
as such throughout this Help Center:

- Automatic task scheduler runs (use **Run scheduler now** meanwhile).
- Online payments; invoices are recorded manually by Sharaco.
- Email delivery of invitations and reminders; links are shared manually.
- Automatic subscription expiry and usage reconciliation (run by Sharaco operators).
- Automatic backups and data purging.
- Arabic text shaping in PDF exports (use Excel).
