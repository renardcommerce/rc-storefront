# Tweestapsverificatie (2FA) aanzetten: klikpaden

Per dienst waar R 2FA aanzet. C zet zelf niets aan. Of 2FA ergens al aan staat, staat bewust niet hier: deze repo is openbaar. R heeft die stand in een lokaal bestand.

| Dienst | Waar |
|---|---|
| Coolify | Linksonder op de gebruikersnaam → **Profile** → **Two-factor authentication** → **Configure 2FA** |
| Medusa-admin | Zie `docs/ADMIN-MFA.md` in rc-medusa (zit in rc-medusa #44) |
| Namecheap | **Account** → **Profile** → **Security** → bij Access: Two-Factor Authentication → **Manage** → **TOTP** → **Enable** |
| Hetzner | accounts.hetzner.com → **Settings** → **Two-factor authentication** → **Enable 2-FA** |
| GitHub | Foto rechtsboven → **Settings** → **Password and authentication** → **Two-factor authentication** |
| Mollie | Icoon in de bovenhoek → **Settings** → **Security** → **Add authentication method** |
| Resend | **Profile** → **Enable MFA** |
| ChannelDock | Geen officiële uitleg gevonden; kijken bij het profiel of de accountinstellingen |
| Google | myaccount.google.com → **Beveiliging** → **2-stapsverificatie** en **Back-upcodes** |

- Bewaar de herstelcodes in de wachtwoordmanager, niet alleen op de telefoon.
- Test in een privévenster voordat het oude venster dichtgaat.

Bronnen, gelezen op 24-12-2026: [Mollie](https://help.mollie.com/hc/en-us/articles/360018584459), [Hetzner](https://docs.hetzner.com/general/security-and-identify/two-factor-authentication/), [Namecheap](https://www.namecheap.com/support/knowledgebase/article.aspx/9253/45/how-can-i-enable-twofactor-authentication-on-my-account/), [Resend](https://resend.com/docs/knowledge-base/how-can-i-add-mfa). Coolify en Google zijn op het scherm bekeken. GitHub komt uit eigen kennis; knoppen kunnen iets anders heten.
