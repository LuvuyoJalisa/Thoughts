# Ground Truth: your publication website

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

## Put it online for free
- **Netlify Drop:** drag this folder onto https://app.netlify.com/drop.
- **GitHub Pages:** push this folder to a repository, then go to Settings → Pages → Deploy from branch.

## Newsletter
The subscribe box doesn't store emails itself. Create a free list on Substack, Buttondown or Mailchimp, then paste its signup link into `SITE.subscribeUrl`.
