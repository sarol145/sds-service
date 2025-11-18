using sx.bsv.configuration.service.ConfigurationService as ConfigurationService from './ConfigurationService';

annotate ConfigurationService.Configuration with {
    configKey @title : '{i18n>configKey}';
    value @title : '{i18n>value}';
    descr @title : '{i18n>description}';
    name @title : '{i18n>name}';
};
