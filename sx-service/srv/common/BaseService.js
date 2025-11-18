const cds = require('@sap/cds');
const DBHelpers = require('sds-utils').DBHelpers;

class BaseService extends cds.ApplicationService {
  async init() {
    await super.init();
    // Custom initialization logic
    this.before('*', (req) => {
      if (cds.context !== undefined) {
        cds.context.correlationId = req?.headers?.['x-correlation-id'] || req?.context?.headers?.['x-correlation-id'] || req?.context?.ctContext?.cid || req?.headers?.['x-correlationId'] || '';
      }
    });
    this.db = await cds.connect.to('db');
    this.dbHelper = new DBHelpers();
  }
}

module.exports = BaseService;
