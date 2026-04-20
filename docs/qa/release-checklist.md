# Release Checklist

## Pre-Deploy

- feature acceptance criteria reviewed
- migrations reviewed
- audit logging exists for trust-sensitive admin actions
- auth / RBAC regression risk assessed
- env variables verified

## Validation

- lint passed
- typecheck passed
- tests passed
- staging smoke test passed

## Post-Deploy

- health endpoint returns success
- admin login works
- monitoring shows no startup exceptions

