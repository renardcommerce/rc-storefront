# Healthcheck rc-storefront (voorstel voor Coolify)

Endpoint: `GET /api/health` geeft `200` met `{"status":"ok","uptime":<sec>}`.
Het endpoint roept Medusa niet aan. Valt de backend even weg, dan blijft de
storefront gezond en herstart Coolify hem niet onnodig.

## Instellen in Coolify (rc-storefront > Configuration > Healthcheck)

| Veld | Waarde |
| --- | --- |
| Enabled | aan |
| Method | GET |
| Scheme | http |
| Host | localhost |
| Port | 8000 (de poort van `next start -p 8000`) |
| Path | /api/health |
| Return code | 200 |
| Interval | 30 s |
| Timeout | 5 s |
| Retries | 3 |
| Start period | 30 s |

Let op: Coolify voert de check ín de container uit met `curl` of `wget`.
Staat geen van beide in het image, dan faalt de check en wordt de container
als ongezond gemarkeerd. Controleer daarom na het aanzetten of de status op
"healthy" komt; zo niet, eerst weer uitzetten.

Handmatig controleren: `curl -i https://shop.rcchoice.nl/api/health`.
