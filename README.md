![ayushsinghxworks · Project portfolio](./portfolio.svg)

## [Recall](https://github.com/ayushsinghxworks/recall) · A local-first task manager

**Where did I leave off?** Recall lets you mark a task as partially done or blocked, leave a note, and pick it up again in a one-card check-in.

`JavaScript` `Progressive Web App` `Service Worker` `localStorage`

[Run locally](https://github.com/ayushsinghxworks/recall#quick-start) · [Browse the repository](https://github.com/ayushsinghxworks/recall) · [View all public projects](https://github.com/ayushsinghxworks?tab=repositories)

### Inside the code

| Feature | Implementation |
| --- | --- |
| Resume a task | [Check-in flow](https://github.com/ayushsinghxworks/recall/blob/main/app.js) handles the queue, reminders and undo. |
| Keep data on the device | [Storage module](https://github.com/ayushsinghxworks/recall/blob/main/storage.js) validates JSON backups and restores saved tasks. |
| Reopen offline | [Service worker](https://github.com/ayushsinghxworks/recall/blob/main/sw.js) caches the app shell. |

<details>
<summary><strong>Try a one-minute walkthrough</strong></summary>

After [starting Recall](https://github.com/ayushsinghxworks/recall#quick-start), add a task such as “Review a pull request.” Mark it partially done and leave a note about the next file to check. Reload the page and resume from that note.

Tasks live in the current browser. Export a JSON backup before switching devices or clearing site data.

</details>
