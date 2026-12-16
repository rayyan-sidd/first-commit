# The First Commit

> Every journey starts with a commit.

A beginner-friendly open-source practice repository. Add your name to the contributor wall and learn the fork → branch → commit → pull request workflow. No frameworks, dependencies or programming experience required.

## Make your first contribution

1. Fork this repository using the **Fork** button on GitHub.
2. Clone **your fork** (replace `YOUR_USERNAME` with your GitHub username):

   ```bash
   git clone https://github.com/YOUR_USERNAME/the-first-commit.git
   cd the-first-commit
   git switch -c add-my-profile
   ```

3. Open `index.html` in your editor. Find the first `PROFILE START` and `PROFILE END` comments. Copy the entire `<article>...</article>` block.
4. Paste the copy on a new line immediately below `ADD YOUR PROFILE HERE` (inside the profile grid, before its closing `</div>`).
5. Change only the name inside `<h3>`. Use your preferred public name or alias. Do not add private information or edit another contributor's card.

   ```html
   <article class="profile-card">
     <div class="avatar" aria-hidden="true">&lt;/&gt;</div>
     <h3>Your Name</h3>
     <span class="badge">✦ First contribution</span>
   </article>
   ```

6. Save and open `index.html` in a browser to see your new card. No server is needed.
7. Commit and push:

   ```bash
   git add index.html
   git commit -m "Add my contributor profile"
   git push -u origin add-my-profile
   ```

8. On GitHub, open your fork and select **Compare & pull request**. Check that the base repository is the original repository, the base branch is `main` and the compare branch is your new branch. Create the pull request.
9. Wait for the maintainer to review your pull request. If changes are requested, update the same branch and push again. Once merged, your card joins the wall!

### No Git installed?

Fork the repo, create a branch in your fork using the branch selector, open `index.html` and use the pencil icon to edit. Commit to your branch and open a pull request into the original repository. This is a fallback; the terminal workflow teaches Git itself.

### A note on conflicts

Everyone edits the same HTML file. If several people add profiles in the same spot, their pull requests may conflict. Sync your fork before starting and ask the maintainer for help if a conflict appears. When resolving a conflict, keep both contributors' cards and remove all conflict markers. Never overwrite someone else's profile.

## Files

- `index.html` -> page and contributor cards
- `style.css` -> responsive design
- `script.js` -> search and live profile count

## About

This is a learning repository, not a claim of a substantive software contribution. Please be respectful and only add your own profile. The two demo cards are fictional and can be replaced by the host.
