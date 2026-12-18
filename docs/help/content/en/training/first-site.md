---
id: train.first-site
title: 'Quick start: create your first business center'
module: Training & Quick Starts
category: getting-started
audience: public
apps: [admin]
roles: [owner, admin]
version: '0.8'
reviewed: '2026-11-15'
owner: Training
description: Add a business center with its time zone and working hours, then its first building, floor and room.
routes: [/sites, /locations]
permissions:
  - Company owner or admin
screenshots: [phase4-02-site-form.png, admin-locations.png, admin-sites.png]
diagrams: [wf-08]
related: [sites.create, sites.locations, setup.wizard, saas.plan-usage]
sources:
  - apps/admin-web/src/management/Records.tsx
  - packages/shared/src/operations.ts
keywords:
  [
    new business center,
    building,
    property,
    add business center,
    time zone,
    working hours,
  ]
---

1. In the admin app open **Property → Business Centers** and select **Add business center**.
2. Enter a short **Code** (for example `MBC`) and the **Name**.
3. Choose the **Property type** and fill in the **Address**, **Country** and **City**.
4. Choose the business center **Time zone** — tasks for this business center use it.
5. Set **Working days**, **Opening time** and **Closing time**.
6. Add the **Contact person** and **Contact phone** if you have them, then save.
7. Open **Property → Areas** and add the building, then its floors, then rooms, choosing the
   parent each time.
8. Check the business center appears in the list as _Active_.

![The business center form](screens/phase4-02-site-form.png)

![Areas under a business center](screens/admin-locations.png)

> **Tip:** A client or contract is not needed to create a business center. If you see a plan limit message,
> see [Plan & usage](article:saas.plan-usage).

Full guide: [Create a business center](article:sites.create).

![The Property → Business Centers screen](screens/admin-sites.png)
