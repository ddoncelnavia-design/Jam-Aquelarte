# Security Specification: Aquelarte CMS & Admin RBAC

## 1. Data Invariants
1. **Public Read-Only CMS Content**: Public visitors may read `site_sections`, `work_lines`, `experiences`, `noticias`, `allies`, `stimuli`, `archive_items`, and `media_assets` without signing in, and these collections must never store user PII.
2. **Verified Admin Writes Only**: Only verified Google-authenticated users (`email_verified == true`) who are either the bootstrapped owner (`ddoncelnavia@gmail.com`) or listed in `/admins/{request.auth.uid}` may create, update, or delete any CMS content or `media_assets`.
3. **Strict PII Isolation for `admins` & `admin_invites`**:
   - Public visitors and uninvited authenticated users can never `list` or `get` other users' emails in `admins` or `admin_invites`.
   - `admin_invites` list queries are strictly enforced via `resource.data.email == request.auth.token.email` for non-admin users.
4. **Zero Privilege Escalation**:
   - A non-admin user can only create `/admins/{uid}` when `uid == request.auth.uid`, `role == 'editor'`, `email == request.auth.token.email`, `email_verified == true`, and `exists(/databases/$(database)/documents/admin_invites/$(incoming().inviteId))` verifies an active invite matching `request.auth.token.email`.
   - Only the root admin (`ddoncelnavia@gmail.com`) can grant `'owner'` role, update `/admins/{uid}`, or remove another admin.
5. **Anti-Update-Gap & Payload Bounding**:
   - Every write enforces `isValidId()` (`^[a-zA-Z0-9_\\-]+$`), strict `keys().hasAll(...)` + `keys().hasOnly(...)`, type/length limits on every string/array/map, and server timestamp checks (`request.time`).

## 2. Adversarial "Dirty Dozen" Test Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Write to `site_sections/hero`**: Anonymous visitor attempts `setDoc` on `site_sections/hero`.
2. **Unverified Email Spoof**: User with `email: 'ddoncelnavia@gmail.com'` and `email_verified: false` attempts write on `experiences/jam-poetico`.
3. **Shadow Field Injection on `noticias`**: Admin/Attacker includes ghost field `isVerified: true` on `noticias/conv-1`.
4. **Privilege Escalation in `admins/{uid}`**: Signed-in non-invited user tries `setDoc('/admins/attackerUid', { role: 'owner', ... })`.
5. **Forged Invite Self-Claim**: Signed-in user passes a non-existent `inviteId: 'fake_inv'` to `/admins/{uid}`.
6. **Cross-Email Invite Claim**: User B tries claiming User A's valid `inviteId`.
7. **PII Scraping on `admin_invites`**: Non-admin signed-in user executes `getDocs(collection(db, 'admin_invites'))` without matching `email`.
8. **ID Poisoning**: Attacker writes `/experiences/../../etc` or a 500-char document ID.
9. **Oversized `media_assets` Blob**: Attacker/Editor tries storing a 900KB string exceeding `300000` chars in `media_assets`.
10. **Forged `updatedBy` Spoofing**: Editor A attempts setting `updatedBy: 'otherUid'` on `allies/ally_1`.
11. **Backdated Timestamp**: Admin passes `updatedAt: Timestamp.fromDate(new Date('2020-01-01'))` instead of `serverTimestamp()`.
12. **Root Admin Self-Deletion or Non-Root Admin Deletion**: Editor attempts deleting `/admins/ownerUid` or `admin_invites`.
