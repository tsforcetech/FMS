---
id: assets.transfer
title: Transfer an asset to another area
module: Assets & Inventory
category: maintenance
audience: public
apps: [admin]
roles: [owner, admin]
version: '0.8'
reviewed: '2026-11-15'
owner: Assets
description: Move an asset between areas or business centers with a permanent transfer record that captures the date, reason, condition on arrival and receiving employee.
routes: [/assets, /asset-transfers]
prerequisites:
  - An asset that is not archived
  - An active destination area
permissions:
  - Company owner or admin
screenshots:
  [admin-asset-transfers.png, phase4-04-asset-qr.png, admin-assets.png]
diagrams: [wf-17]
related: [assets.register, assets.qr, setup.audit, maintenance.asset-history]
sources:
  - apps/admin-web/src/management/Assets.tsx
  - apps/admin-web/src/management/store.ts
  - firebase/firestore.rules
keywords:
  [
    transfer,
    move asset,
    relocate,
    transfer log,
    condition on arrival,
    received by,
    movement history,
  ]
---

Assets move only through **Transfer**, never by editing the area. Each transfer is permanent
and cannot be edited, so the asset's movement history is always complete.

![The Assets → Asset register screen](screens/admin-assets.png)

## Before you start

- The destination business center must have an active area to receive the asset.
- Agree the reason and, if someone signs for it, who receives it.

## Steps

1. Open the asset in **Assets → Asset register** and select **Transfer**.
2. The drawer **Transfer asset** shows **1 From** — the current business center and area.
3. Under **2 To**, choose the **Destination business center** and **Destination area**.
4. Under **3 Details**, enter the **Transfer date**, the **Condition on arrival**, the **Reason**
   (for example _Relocated to new office_) and, optionally, **Received by** with the
   **Receiving employee** and **Notes**.
5. Select **Confirm transfer**. The message _<asset name> transferred._ appears.
6. Review all moves in **Assets → Asset transfers** (the transfer log) or on the asset's
   **Transfers** tab.

![The asset transfer log](screens/admin-asset-transfers.png)

{{diagram wf-17}}

## Expected result

- The asset shows its new business center, area and condition.
- The transfer log lists the asset, **From**, **To**, **Date**, **Condition** and **Reason**.
- The transfer appears in **Administration → Audit history** under _Asset transfers_.

## Common errors

| Message                                                              | Why                                                         | What to do                                          |
| -------------------------------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------- |
| _Choose the destination business center and area._                   | A destination field is empty.                               | Choose both.                                        |
| _Enter the transfer date._                                           | The date is empty.                                          | Enter the date.                                     |
| _Enter a reason for the transfer._                                   | The reason is empty.                                        | Describe why the asset moved.                       |
| _Choose a different destination area._                               | The destination is the current area.                        | Choose another area.                                |
| _Choose an active area in the destination business center._          | The area is archived or belongs to another business center. | Choose an active area of that business center.      |
| _A area no longer exists._                                           | The area was removed while the form was open.               | Reload and choose again.                            |
| _Archived assets cannot be transferred._                             | The asset is archived.                                      | Reactivate it first if it really moved.             |
| _Choose an active employee to acknowledge receipt._                  | The receiving employee is not active.                       | Choose an active employee or clear **Received by**. |
| _This asset changed. Close the form and reload before transferring._ | Someone changed the asset while the form was open.          | Close, reload and transfer again.                   |

## Troubleshooting

- **The area field is greyed out in the edit form:** that is deliberate — use **Transfer**.
- **A transfer was recorded by mistake:** transfers cannot be edited or deleted. Record a new
  transfer back to the correct area with a reason such as _Correction of transfer on …_.
- **No transfers recorded yet:** the log is empty until the first transfer.

![The asset page with the Transfer button](screens/phase4-04-asset-qr.png)
