namespace sx.bsv.configuration.service;

using { sx.bsv.configuration as model } from 'sx-model';

service ConfigurationService { 
	entity Configuration as projection on model.Configuration;
};

