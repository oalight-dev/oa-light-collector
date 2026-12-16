# O&A Light schedule collector test
A standalone collector for the first eight regions. The manual GitHub Actions workflow validates official schedules without uploading output, publishing graphs, modifying Cloudflare, or sending notifications.

The test requires the approved control map for ordinary public address-based operator lookups; provide it only in the repository secret `TOE_CONTROL_JSON`. Do not commit the control map, run results, credentials or cached state. No cron is enabled.
