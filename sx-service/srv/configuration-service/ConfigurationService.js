const BaseService = require('../common/BaseService');

class ConfigurationService extends BaseService {
  async init() {
    await super.init();
    this.configuration = this.entities.Configuration;
    this.before('READ', this.configuration, async (req) => await this.onBeforeRead(req));
  }
  async onBeforeRead(req) {
    const rows = await this.dbHelper.selectAll(this.configuration);
    if (rows.length === 0) {
      this.dbHelper.addEntries(this.configuration, [{
        name: 'First Configuration',
        descr: 'First dummy configuration',
        configKey:  'key1',
        value: 'Value1'
      }, {
        name: 'Second Configuration',
        descr: 'Second dummy configuration',
        configKey:  'key2',
        value: 'Value2'
      }]);
    }
  }
}

module.exports = ConfigurationService;
