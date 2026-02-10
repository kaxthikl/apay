# Specification

## Summary
**Goal:** Make the APAY workspace fully runnable and exportable as an Internet Computer app (Motoko single-actor backend + React frontend), with quotes persisted across upgrades and reliably selectable by stable quote IDs.

**Planned changes:**
- Complete/fix the workspace so all required Internet Computer project files are present and the app builds/runs end-to-end (React frontend + Motoko backend).
- Implement stable-state persistence for quotes (and the quote ID counter) in `backend/main.mo` so saved quotes survive canister upgrades; add `backend/migration.mo` only if required by the existing upgrade policy.
- Ensure quote listing returns persistent `quoteId` values and update the frontend quote list navigation to load/view/edit quotes by `quoteId` (not by UI array index).

**User-visible outcome:** Users can create quotes, see a list of saved quotes, and open the correct quote for viewing/editing; saved quotes remain available after a canister upgrade, and the project is exportable (ZIP/Git).
