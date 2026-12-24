// Optional scheduled Worker for an operator-managed D1 deployment.
// Bind DB to the same database as the API and configure a Cron Trigger.
import { sweep } from './api.mjs';
export default {
  async scheduled(_event, env) {
    await sweep(env.DB);
  },
};
