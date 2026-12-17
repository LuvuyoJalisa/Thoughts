# Thoughts by Luvuyo Jalisa

Live site: https://luvuyojalisa.github.io/Thoughts/

This is a Substack-style site for weekly opinions and essays on water, land, human settlements and governance, plus a "Learn research" hub covering methodologies, research and systematic reviews.

It's plain HTML, CSS and JavaScript: no build step and no database.

## Files
- `content.js`: **the only file you need to edit.** It holds your name, tagline, sections and posts.
- `index.html`, `styles.css`, `app.js`: the layout and the engine behind it.

## Publish a new post
1. Open `content.js`.
2. Copy an existing post object `{ ... },` and paste it at the top of the `POSTS` list.
3. Change `id` (short, lowercase, use dashes), `section`, `title`, `dek` (subtitle), `date` (YYYY-MM-DD) and `body`.
4. Optional: add `featured: true` to show the post as the big story on the homepage.

Formatting help is at the top of `content.js`.

## Make it yours
Edit the `SITE` block at the top of `content.js` to set your title, initials, name, bio and newsletter link. To change the colours, edit `--accent` and `--earth` at the top of `styles.css`.

## Hosting
The site is served by GitHub Pages from the `main` branch of this repository. Every commit to `main` goes live in about a minute.

## Newsletter
The subscribe box doesn't store emails itself. Create a free list on Substack, Buttondown or Mailchimp, then paste its signup link into `SITE.subscribeUrl`.

## Who can edit
Only the owner of this GitHub repository (LuvuyoJalisa) can change the site. Visitors can only read it. Don't add collaborators unless you want them to be able to edit.

To write a post from your phone or browser, open `content.js` on GitHub, tap the pencil icon, add your post, and commit. The site updates in about a minute.

## Shutdown switch
To undo everything (automation, email access, the site and your data), see `SHUTDOWN.md`.

## Automation and approval
- **Weekly Brief:** every Sunday at about 12:45 SAST a scheduled Claude task drafts the brief on water, land, human settlements and governance, plus new research.
- **Topic updates:** a daily check drafts a short update on any theme (including methods, research and systematic reviews) only when significant new information appears.
- **Approval by email:** each draft is opened as a pull request and emailed to Luvuyo for approval. Reply APPROVE to publish, REJECT to discard, or reply with changes. Merging on GitHub also works. Nothing is published without approval.
The drafter's rules are in `AUTOMATION.md`, and you can change them at any time.
