---
id: sites.create
title: Create a business center
module: Business Centers & Areas
category: administration
audience: public
apps: [admin]
roles: [owner, admin]
version: '0.8'
reviewed: '2026-11-15'
owner: Property
description: Add a property as a business center with its type, address, time zone, working days and opening hours. Business Centers never need a client or contract.
routes: [/sites]
helpIds: [setup.site]
prerequisites:
  - Company settings saved (name and time zone)
permissions:
  - Company owner or admin
screenshots: [phase4-02-site-form.png, admin-sites.png]
diagrams: [wf-08]
related:
  [
    sites.locations,
    sites.facilities,
    sites.archive,
    clients.allocations,
    setup.wizard,
    ts.duplicate-code,
  ]
sources:
  - apps/admin-web/src/management/Records.tsx
  - apps/admin-web/src/management/store.ts
  - packages/shared/src/operations.ts
keywords:
  [
    site,
    property,
    building,
    add site,
    time zone,
    working days,
    opening time,
    property type,
    Choose a supported IANA time zone,
  ]
---

A **business center** is a physical property your company looks after — a tower, villa, warehouse, hotel,
mall and so on. Everything else is placed in a business center: areas, facilities, assets, stores,
shifts and tasks. A business center **never needs a client or contract**; you connect clients later through
[contract allocations](article:clients.allocations).

## Before you start

- Choose a short permanent **Code** for the business center (for example `MBC` or `TOWER-A`). Codes cannot be
  changed later.
- Know the business center's time zone. Shift times and schedules use it.

## Steps

1. Open **Property → Business Centers** and select **Add business center**. The form **New business center** opens with the note
   _Sites are physical properties and never need a client or contract. Connect clients later
   through Contract allocations._
2. Enter the **Code** (uppercase letters, numbers, `-` or `_`, up to 40 characters) and the
   **Name**.
3. Choose the **Property type**: Residential tower, Commercial building, Villa, Warehouse, Hotel,
   Shopping mall, School, Hospital, Factory, Office, Outdoor property or Other.
4. Enter the **Address**, **Country** and **City**.
5. Choose the **Time zone** (required) and the **Working days**, and optionally the
   **Opening time** and **Closing time**.
6. Optionally enter the **Contact person**, **Contact phone** and **Description**.
7. Select **Save business center**. The message _Site created._ appears.

![The new business center form](screens/phase4-02-site-form.png)

{{diagram wf-08}}

## Expected result

- The business center appears in **Property → Business Centers** with status _Active_.
- The business center page has tabs **Overview**, **Area tree** and related lists: **Areas**,
  **Facilities**, **Assets**, **Stores**, **Allocations**, **Staff** and **Shifts**.
- Next, add buildings, floors and rooms in [Areas](article:sites.locations).

![The business center list](screens/admin-sites.png)

## Common errors

| Message                                                                                                                           | Why                                                                   | What to do                                                                |
| --------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| _Use uppercase letters, numbers, - or __                                                                                          | The code has lower-case letters, spaces or other symbols.             | Use a code like `TOWER-A`.                                                |
| _This code is already reserved. Choose another code._                                                                             | Another business center — active or archived — already uses the code. | Choose a different code. See [Duplicate code](article:ts.duplicate-code). |
| _Choose a supported IANA time zone_                                                                                               | The time zone is empty or unknown.                                    | Pick one from the list, for example _Asia/Dubai_.                         |
| _Select valid working days_                                                                                                       | The working days are invalid.                                         | Tick at least one day.                                                    |
| _Business codes cannot be changed. They are reserved for historical references._                                                  | You edited the code of an existing business center.                   | Keep the code. Create a new business center if you need another code.     |
| _Your plan allows N business centers. Archive unused records or ask Sharaco to upgrade your plan. Existing data stays available._ | Your plan's business center limit is reached.                         | Archive unused business centers or ask about a larger plan.               |

## Troubleshooting

- **The form shows _Legacy client link preserved_**: the business center was created before business centers and
  contracts were separated. Its original client link is kept for migration review and is not
  changed by your edit.
- **Times are wrong on schedules:** check the business center's **Time zone**; it can differ from the company
  time zone.
- **Many business centers to add:** use **Administration → Import data** (see
  [Bulk import](article:import.overview)).
