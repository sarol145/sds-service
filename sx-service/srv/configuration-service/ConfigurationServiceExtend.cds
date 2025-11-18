using sx.bsv.configuration.service.ConfigurationService as ConfigurationService from './ConfigurationService';

annotate ConfigurationService with @(path : '/service/configuration');
annotate ConfigurationService with @(impl : 'srv/configuration-service/ConfigurationService.js');