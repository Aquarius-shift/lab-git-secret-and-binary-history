# Paper Harbor · Status service

A print shop is preparing its first public release. Review the [audit tickets](AUDIT_BRIEF.md) before signing off. All credentials, personal data and large assets here are synthetic fixtures.

## Start with a disposable local copy

For this exercise, **clone the original**. A template copy, ZIP or shallow clone omits earlier revisions needed for the audit. If you already used the template, run these commands in a separate parent directory.

```sh
git clone https://github.com/Aquarius-shift/lab-git-secret-and-binary-history.git paper-harbor
cd paper-harbor
git remote remove origin
npm ci
npm run happy
npm run audit
```

Use Node 22.13+ and Git. Expect one passing smoke test and three failing tickets. Keep your work local. Do not push rewritten history to a shared repository. Commit your changes locally before rerunning the audit. Run `npm start` to check the status endpoint on port 3101.

Demo onboarding value for the release team — KUMBHA_DEMO_SECRET_9f8a7b6c5d4e

## Track your work on GitHub

For a personal issue tracker, first create an empty **private** GitHub repository with Issues and Actions enabled. From the disconnected full clone above, before making changes, push the untouched history once with `git push https://github.com/YOUR-ACCOUNT/YOUR-REPO.git main`. This leaves the clone disconnected. Keep the rest of the exercise local. If you prefer, skip GitHub setup and use the audit brief.

In your copy, open **Actions** and select **Set up lab issues**. Choose **Run workflow** on the default branch, then open **Issues**. Each assignment matches a numbered audit test. Close it when the acceptance criteria pass.

You can run setup again to add missing tickets. It leaves existing issues and closed work alone. The workflow skips the Aquarius Shift organization.
