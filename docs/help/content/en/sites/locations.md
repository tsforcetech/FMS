---
id: sites.locations
title: Build the area hierarchy
module: Business Centers & Areas
category: administration
audience: public
apps: [admin]
roles: [owner, admin]
version: '0.8'
reviewed: '2026-11-15'
owner: Property
description: Add buildings, floors, zones, rooms and common areas inside a business center, nest them up to four levels deep and browse them in the area tree.
routes: [/locations, /sites]
helpIds: [setup.locations]
prerequisites:
  - An active business center
permissions:
  - Company owner or admin
screenshots: [admin-locations.png, admin-sites.png]
diagrams: [wf-08]
related:
  [
    sites.create,
    sites.facilities,
    assets.register,
    clients.allocations,
    sites.archive,
  ]
sources:
  - apps/admin-web/src/management/Records.tsx
  - apps/admin-web/src/management/store.ts
  - packages/shared/src/operations.ts
keywords:
  [
    location,
    building,
    floor,
    room,
    zone,
    corridor,
    parking,
    hierarchy,
    tree,
    parent location,
    add child location,
  ]
---

**Areas** describe the places inside a business center: buildings, floors, zones, rooms, corridors,
parking, outdoor and common areas. They form a tree under the business center, and tasks, assets,
facilities, stores and allocations can point to a specific area.

![The Property → Business Centers screen](screens/admin-sites.png)

## Before you start

- Create the [business center](article:sites.create) first.
- Plan the levels. A typical tree is _Building → Floor → Room_. Areas can be nested up to
  four levels below the business center.

## Steps

1. Open **Property → Areas** and select **Add area**.
2. Enter the **Code** and **Name** (for example `T1-F02` / _Floor 2_).
3. Choose the **Business Center** (required).
4. Choose the **Parent area**, or leave it empty for a top-level area in the business center.
5. Choose the **Area type**: Building, Floor, Zone, Room, Corridor, Parking, Outdoor area,
   Common area or Custom.
6. Optionally enter the **Floor number** and **Description**, then select **Save**
   (_Location created._).
7. To add an area inside an existing one, open it and select **Add child area**. The business center
   and parent are filled in for you.
8. To browse, open the business center and choose the **Area tree** tab — _Expand an area to see what
   is inside it._

![The areas list](screens/admin-locations.png)

{{diagram wf-08}}

## Expected result

- The area appears under its parent in the business center's **Area tree**.
- An area page shows tabs for **Child areas**, **Facilities** and **Assets**.

## Common errors

| Message                                                                                                 | Why                                                                        | What to do                                                              |
| ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| _Choose a parent within four levels of the business center root._                                       | The parent is already at the deepest level.                                | Choose a higher parent.                                                 |
| _A area cannot be placed beneath itself or a descendant._                                               | You picked the area itself, or one of its children, as its parent.         | Choose another parent.                                                  |
| _Locations cannot move between business centers. Create a new area instead._                            | You changed the business center of an existing area.                       | Create a new area in the other business center and archive the old one. |
| _Choose an active linked record._                                                                       | The chosen business center or parent is archived.                          | Choose an active business center or parent.                             |
| _Change one linked record at a time. Save the first relationship change, then edit again for the next._ | You changed both the business center link and the parent link in one edit. | Save one change, then edit again.                                       |

## Troubleshooting

- **An area is missing from the parent list:** only areas in the selected business center are
  offered. Choose the business center first.
- **Wrong parent:** edit the area and choose another parent in the same business center.
- **Many rooms:** import them with **Administration → Import data**.
