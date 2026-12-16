# Host setup

1. Create an empty public GitHub repository named `the-first-commit` (or update the clone URL in README if you choose a different name).
2. Push all files in this folder using Git, or upload them via GitHub. Do not upload the ZIP itself. Keep `index.html` in the repository root.
3. Replace the demo cards with your own profile, keeping the first copyable block and comments intact. Remove the second demo if desired.
4. For the live website, go to Settings → Pages → Build and deployment → Source → Deploy from a branch. Select `main` and `/ (root)`, then save. Check that the page works before the session.
5. Ask attendees to create GitHub accounts and optionally install Git in advance. The web editor is a fallback.
6. Demonstrate the workflow using a separate test contribution. Review only the expected changes before merging.

## Handling shared-file merge conflicts

The shared HTML approach deliberately prioritizes simplicity. Concurrent insertions at the same place can conflict. For small groups, merge one or two PRs first, then have the next group sync their forks before editing. For a larger group, let everyone open a PR, merge clean PRs first, then work through conflicts together. In the GitHub conflict editor (if available), retain both blocks, remove conflict markers, and verify the page. Do not use automatic accept-current/incoming blindly. If a conflict needs local resolution, help the contributor merge the upstream main branch into their contribution branch, preserve all cards, commit, and push. This is an opportunity to demonstrate a real Git concept, but avoid making conflict resolution mandatory for every student.

## Before sharing

Check the repository name in the README clone URL. Confirm the license attribution if using a license. Check the public site and test a PR. This package requires no build, framework, Python, Node.js, or custom GitHub Actions workflow.
