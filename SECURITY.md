# Security Policy

## Supported versions

| Version | Supported |
|---------|-----------|
| latest 0.x minor | Yes (fixes and security patches) |
| older 0.x minors | No, upgrade to the latest minor |

## Reporting a vulnerability

Please do not open a public issue. Use GitHub's private vulnerability reporting
(Security tab of this repository, "Report a vulnerability"). Include the affected
version, a minimal reproduction and the impact. We aim to acknowledge reports within a few
days; this is a small project, so there is no formal SLA yet.

Dependency advisories are checked in CI (`npm audit --omit=dev` on the packed tarball).
