# Shutdown switch: undo everything

This switch removes Thoughts and everything connected to it. **It cannot be undone.** If you want to keep your subscribers or posts, export them first (see "Before you start").

## How to flip the switch (any one of these)
1. **In the Claude session** that runs this site, type: `SHUTDOWN THOUGHTS`
2. **In Claude's scheduled tasks**, run the task named **"Thoughts SHUTDOWN switch"**.
3. **By email:** from your own Gmail account, send an email to yourself with the subject `SHUTDOWN THOUGHTS`. It is picked up at the next daily check (about 16:17 SAST). Only an email you actually sent from your own account counts.

## What the switch does automatically
1. Stops and deletes every scheduled task (Weekly Brief, daily topic watch, approvals).
2. Closes any drafts waiting for approval, so nothing more is ever published.
3. Moves every "[Thoughts]" approval email to your Gmail Bin, then sends you one last email with the steps below.
4. Deletes the GitHub repository, which takes the website offline. If GitHub refuses, it empties the site instead so the page no longer shows, and the last email tells you how to delete the repository yourself.
5. Removes Claude's access to your Gmail through Composio.
6. Deletes the private preview copy of the site on Claude.
7. Deletes all local copies of the site and drafts from the Claude workspace, then closes the Claude session.

## What only you can do (about 5 minutes)
These need your own sign-in, so no automation can do them for you:
1. **GitHub** (only if the last email says the repository still exists): open the repository's Settings, scroll to "Danger Zone", and choose "Delete this repository".
2. **Substack:** sign in, open your publication's Settings, and delete the publication. This removes your subscriber list too.
3. **Claude's Gmail access:** on claude.ai, open Settings, then Connectors, find Gmail and click Disconnect.
4. **Google account access:** open https://myaccount.google.com/connections and remove access for Composio and Claude.
5. **Claude environment:** in Claude Code on the web, delete the environment named "Thoughts".
6. **Composio** (optional): if you no longer use it, delete your account in the Composio dashboard.

## Before you start (optional)
- **Subscribers:** in Substack, open Subscribers and choose Export.
- **Posts:** download the repository as a ZIP from GitHub (Code, then Download ZIP).
