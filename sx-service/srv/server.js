const cds = require('@sap/cds');
const helmet = require('helmet');

cds.on('bootstrap', (app) => {
	app.use(helmet.noSniff());
	app.use(helmet.hidePoweredBy());
	app.use(helmet.xssFilter());
	app.use((req, _res, next) => {
		next();
	});
	app.get('/health-check', (_req, res) => {
		const healthCheck = {
			uptime: process.uptime(),
			status: 'OK',
			timestamp: new Date().toUTCString()
		};
		res.setHeader('Content-Security-Policy', 'frame-ancestors "self" *.hana.ondemand.com');
		try {
			res.status(200).send(healthCheck);
		} catch (e) {
			healthCheck.message = e;
			res.status(503).send(healthCheck);
		}
	});
});

module.exports = cds.server;