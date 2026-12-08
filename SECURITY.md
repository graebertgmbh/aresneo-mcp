# Security

Please report security problems privately to Graebert GmbH, not in a public issue: use GitHub's **Report a vulnerability** button on this repository (Security tab), or contact Graebert support and ask for the security team.

Include what you found, how to reproduce it and which assistant you used. Never include passwords, tokens or session IDs in a report.

## How the integration handles your account

- Sign-in uses OAuth 2.1 with PKCE through your normal ARES Neo sign-in. Assistants never see your password.
- Access tokens expire after 30 minutes; refresh tokens rotate on every use, and a sign-in stops working 90 days after it was made.
- A connection reads only, unless you allowed changes when you connected it (or created a personal access token with Read and write access).
- Every tool runs with your own ARES Neo permissions.
- Personal access tokens are shown once, work only for the MCP address, and can be revoked at any time.
- You can disconnect an assistant at any time under **Settings → Connected apps** in ARES Neo.
