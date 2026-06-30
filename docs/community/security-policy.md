---
id: security-policy
title: Security Policy
sidebar_label: Security Policy
sidebar_position: 3
description: How to report a security vulnerability in php-ci and what to expect.
keywords: [php-ci, security, vulnerability, disclosure, CVE, php docker security]
---

import {FaCircleCheck, FaTriangleExclamation} from 'react-icons/fa6';

# Security Policy

We take the security of php-ci seriously. Because the image is used in CI/CD
pipelines that often hold credentials, we appreciate responsible disclosure.

## Supported versions

Security updates are provided for the actively maintained image lines:

| Image line | Supported |
| --- | --- |
| `:8.4` | <FaCircleCheck style={{color: '#2ea043', verticalAlign: 'middle'}} aria-label="Supported" /> Supported |
| `:8.3` | <FaCircleCheck style={{color: '#2ea043', verticalAlign: 'middle'}} aria-label="Supported" /> Supported |
| `:8.2` | <FaCircleCheck style={{color: '#2ea043', verticalAlign: 'middle'}} aria-label="Supported" /> Security fixes |
| `:8.1` | <FaTriangleExclamation style={{color: '#d29922', verticalAlign: 'middle'}} aria-label="Best-effort" /> Best-effort; upgrade recommended |

The underlying PHP runtime's own support window also applies — see the
[PHP version pages](../php-versions/php-83.md).

## Reporting a vulnerability

**Please do not open a public issue for security problems.**

Use GitHub's private vulnerability reporting:

1. Go to the [Security tab](https://github.com/himanshuramavat/php-ci/security) of
   the repository.
2. Click **Report a vulnerability**.
3. Provide:
   - A description of the issue and its impact.
   - The affected image tag(s).
   - Steps to reproduce, ideally with a minimal `docker run` command.
   - Any suggested remediation.

If you cannot use GitHub's reporting flow, open a minimal issue asking a
maintainer to contact you privately — without disclosing the vulnerability details.

## What to expect

- **Acknowledgement** within 3 business days.
- **Assessment & triage** within 7 business days, including a severity rating.
- **Fix & release** as quickly as practical for the affected tags, with a note in
  the [Changelog](../reference/changelog.md) and on the [blog](/blog).
- **Credit** to the reporter in the release notes, unless you prefer to remain
  anonymous.

## Scope

In scope:

- Vulnerabilities introduced by the image build (misconfiguration, exposed
  secrets, unnecessary privileges).
- Outdated bundled tools shipping known, exploitable CVEs.

Out of scope:

- Vulnerabilities in your own application code or dependencies.
- Issues already fixed upstream in PHP or the base OS that are resolved by a
  routine `docker pull` of the rebuilt tag.

## Hardening tips for users

- Pin images by [digest](../installation.md#pin-to-an-immutable-digest) for
  reproducible, auditable builds.
- Never bake secrets into images; inject them via CI environment variables.
- Regularly `docker pull` active tags to absorb upstream security rebuilds.
