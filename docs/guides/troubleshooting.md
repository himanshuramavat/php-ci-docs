---
id: troubleshooting
title: Troubleshooting
sidebar_label: Troubleshooting
sidebar_position: 5
description: Fix common php-ci Docker and CI errors — pull failures, permissions, extensions and Composer issues.
keywords: [php-ci, php docker not working, common php ci errors, docker troubleshooting, php ci pipeline errors]
---

# Troubleshooting

Solutions for issues that come up most often when adopting php-ci in local runs
or CI pipelines.

## Cannot pull the image

**Symptom:** `Error response from daemon: pull access denied` or timeout.

**Fix:**

- Use the full name: `himanshuramavat/php-ci:8.3`
- Try GHCR: `ghcr.io/himanshuramavat/php-ci:8.3`
- Check [Docker Tags](../reference/docker-tags.md) for valid tags

## Permission denied on `vendor/` or cache

**Symptom:** Composer or PHPUnit cannot write inside the mounted volume.

**Fix:** Run with your host UID/GID:

```bash
docker run --rm -u "$(id -u):$(id -g)" -v "$(pwd):/app" -w /app \
  himanshuramavat/php-ci:8.3 composer install
```

In CI, the default container user is usually fine because the workspace is
ephemeral.

## Missing PHP extension

**Symptom:** `could not find driver` or `ext-xyz is missing`.

**Fix:**

1. Verify the extension is in [PHP Extensions](../reference/php-extensions.md)
2. Enable it in your app's `composer.json` `require`/`config.platform` only if
   Composer checks extensions — the `.so` must exist in the image
3. If you need a custom extension, extend the image (see
   [Multi-Stage Builds](./multi-stage-builds.md))

## Composer out of memory

**Symptom:** `Fatal error: Allowed memory size exhausted`

**Fix:**

```bash
COMPOSER_MEMORY_LIMIT=-1 composer install
```

Or in CI:

```yaml
- run: COMPOSER_MEMORY_LIMIT=-1 composer install --no-interaction
```

## PHPUnit not found

**Symptom:** `./vendor/bin/phpunit: No such file or directory`

**Fix:** Install dev dependencies — php-ci does not ship project-specific
PHPUnit. Run `composer install` (not `--no-dev`) before tests.

## GitHub Actions checkout + container

**Symptom:** Files owned by root, or git safe.directory warnings.

**Fix:** Use `actions/checkout@v4` **inside** the job that sets `container:`.
Avoid mixing host PHP steps with container steps in the same job.

## Still stuck?

- Compare your workflow with [GitHub Actions](../ci-providers/github-actions.md)
  examples
- Open an issue on
  [GitHub](https://github.com/himanshuramavat/php-ci/issues) with the image tag,
  CI provider and full error log
