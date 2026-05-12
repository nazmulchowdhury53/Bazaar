# Security Specification

## Data Invariants
- A user profile must have a valid `displayName`, `photoURL`, and `createdAt`.
- Private information for a user can only be read or written by that specific user.
- The `email` in private info must match the authenticated user's email.

## The Dirty Dozen Payloads (Rejection Tests)

1. **Identity Spoofing**: Attempt to create a user profile for a different UID.
2. **Shadow Fields**: Attempt to add an `isAdmin` field to a user profile.
3. **Ghost Update**: Attempt to update `createdAt` after creation.
4. **Invalid Type**: Send a number for `displayName`.
5. **Oversized String**: Send a 1MB string for `photoURL`.
6. **Self-Promotion**: Update `role` (if it existed) in user data.
7. **PII Leak**: Authenticated user B tries to read user A's private info.
8. **Email Mismatch**: User A tries to set private info with user B's email.
9. **Tampered Timestamp**: Client-provided timestamp instead of `request.time`.
10. **ID Poisoning**: User ID with special characters or excessive length.
11. **Blanket Read**: Unauthenticated request to list all profiles.
12. **Missing Field**: Create profile without `photoURL`.

## Test Runner
See `src/tests/firestore.rules.test.ts` (to be implemented if required for full TDD flow).
