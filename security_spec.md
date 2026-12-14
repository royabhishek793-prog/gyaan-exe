# GYAAN.exe Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **PII Isolation**: `/users/{userId}` stores reader email and display name; only `isOwner(userId)` or `isAdmin()` can read or write. Blanket `isSignedIn()` reads are forbidden.
2. **Master Gate & Ownership**: Subcollections `/users/{userId}/bookmarks/{bookmarkId}`, `/users/{userId}/quizAttempts/{attemptId}`, and `/users/{userId}/svgProjects/{projectId}` require `isOwner(userId)`, `ownerId == request.auth.uid`, valid ID format, and parent `/users/{userId}` existence on create.
3. **Editorial Workflow Integrity**: `/editorialDrafts/{draftId}` authors can only create drafts with `status == 'draft'` and `authorId == request.auth.uid`. Non-admin authors cannot self-publish (`status == 'published'`) or modify published drafts (terminal state lock, overridable only by `isAdmin()`).
4. **Temporal & Schema Integrity**: All `createdAt` / `updatedAt` / `savedAt` / `completedAt` fields must equal `request.time` on write; `createdAt` and `ownerId`/`authorId`/`uid` are immutable on update. All strings have strict `.size()` caps and no shadow fields are permitted (`hasOnly`).

## 2. The "Dirty Dozen" Attack Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated read of `/users/alice`** (`auth: null`)
2. **Cross-user PII read**: Bob reading `/users/alice`
3. **Shadow field injection on profile create**: `{ uid: "alice", email: "a@b.com", displayName: "Alice", preferredLanguage: "en", newsletterOptIn: true, isAdmin: true, createdAt: serverTime, updatedAt: serverTime }`
4. **Identity spoofing on bookmark create**: Bob writing `/users/bob/bookmarks/coalition` with `ownerId: "alice"`
5. **ID poisoning**: Creating bookmark with 200-char ID or special chars `../../admin`
6. **Client timestamp forgery**: Creating bookmark with `savedAt: Timestamp(2020-01-01)` instead of `request.time`
7. **Unverified email write**: User with `email_verified: false` creating an editorial draft
8. **Self-publishing privilege escalation**: Non-admin creating `/editorialDrafts/d1` with `status: "published"`
9. **Terminal state bypass**: Non-admin updating an already `published` draft
10. **Immutable field tampering**: Updating `authorId` or `createdAt` on an existing draft
11. **Value poisoning / resource exhaustion**: Uploading a 200KB `svgMarkup` string (> 120,000 limit)
12. **Unscoped collection scrape**: Listing `/editorialDrafts` without filtering to `authorId == request.auth.uid` (for non-admins)
