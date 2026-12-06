---
'@oaknational/oak-agent-skills': patch
---

`oak-skills validate` counts each skill's description once against the 8,000-character description budget. Cursor and GitHub Copilot list each synced skill once, so counting them twice made the cap stricter than it needed to be.
