# Something broke on marlbridge.com: roll back, then fix

One page for a bad change that has gone live. Follow it in order. The first
part puts the site back as it was in about a minute. The rest makes the fix
stick.

## How a change goes live

- A change is merged into `main` on GitHub only after the **validate** check
  passes (about 25 minutes; `.github/workflows/deploy.yml`).
- Cloudflare's Workers Builds then builds `main` and publishes it as a new
  **version** of the `mb` Worker. If that build fails, nothing is published
  and the site stays as it was.
- Cloudflare keeps the last 100 published versions. Any of them can be put
  back from the dashboard.

## 1. Put the site back (about a minute)

1. Sign in to the Cloudflare dashboard and open **Workers & Pages**.
2. Open the **mb** Worker, then the **Deployments** tab.
3. Find the version that was live before the bad change (the list shows when
   each one went live, newest first).
4. Select the three dots on its right and choose **Rollback**. Confirm.

The old version serves every visitor within a minute or two. Nothing is
rebuilt. A page someone already had open may need a reload.

What a rollback does **not** undo:

- **Stored data.** The search-demand database (D1), the enquiry limit store
  (KV), newsletter contacts in Resend, and emails already sent stay as they
  are. If the bad change altered a database's structure (a new file under
  `migrations/`), ask before rolling back: older code may not read the newer
  structure.
- **Settings and secrets** in the Cloudflare dashboard. The rollback uses
  the settings as they are now.

## 2. Undo the change on GitHub (before anything else is merged)

A rollback only changes what Cloudflare serves. `main` on GitHub still holds
the bad change, so **the next merge would publish it again**.

1. On GitHub, open the merged pull request that caused the problem.
2. Select **Revert**. GitHub makes a new pull request that undoes it.
3. Wait for its **validate** check to pass, then merge it.
4. Workers Builds publishes the reverted `main`. That new version replaces
   the rolled-back one, and the site and `main` agree again.

Do not merge any other pull request between step 1 of this page and the end
of this section.

## 3. A small urgent fix (hotfix) instead of a revert

Use this only when undoing the whole change would remove something you need
to keep, and the site is already rolled back (section 1).

1. Make a new branch from the latest `main` and change only what is broken.
2. Open a pull request. Say in its description what broke and how you
   checked the fix.
3. Wait for **validate** to pass, then merge. Workers Builds publishes it.

Do not skip the check to save time: the rollback has already made the site
safe, so the 25 minutes cost nothing to visitors.

## 4. Check it worked

- Open https://marlbridge.com/ and the page that was broken, in a private
  window.
- Send a test enquiry from https://marlbridge.com/contact/ if the forms were
  involved, and check it arrives.
- In the Worker's **Deployments** tab, the newest version is the one you
  expect.

## 5. Write it down

Add a short entry to `docs/decision-log.md`: what broke, when, how long it
was live, which version was rolled back to, and the pull request that fixed
it.
