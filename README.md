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

## Weekly Brief automation
A scheduled Claude task runs every Sunday at about 12:45 SAST. It researches key developments in water, land, human settlements and governance, then opens a **pull request** with a draft Weekly Brief. Review it on GitHub. Merge it to publish, edit it first, or close it to discard it. Nothing is published without your merge.
The drafter's rules are in `AUTOMATION.md`, and you can change them at any time.
