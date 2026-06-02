require('dotenv').config();

const fs = require('fs');
const https = require('https');
const path = require('path');
const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const { initializeDatabase } = require('./config/db');
const indexRoutes = require('./routes/index.routes');
const graphRoutes = require('./routes/graph.routes');
const algorithmRoutes = require('./routes/algorithm.routes');
const historyRoutes = require('./routes/history.routes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

initializeDatabase();

const app = express();
const port = Number(process.env.PORT || 3000);
const httpsPort = Number(process.env.HTTPS_PORT || 3443);
let httpsOptions = null;

if (process.env.SSL_KEY && process.env.SSL_CERT) {
  try {
    httpsOptions = {
      key: fs.readFileSync(process.env.SSL_KEY),
      cert: fs.readFileSync(process.env.SSL_CERT),
      ca: process.env.SSL_CA ? fs.readFileSync(process.env.SSL_CA) : undefined
    };
  } catch (error) {
    console.error('No se pudo cargar SSL_KEY/SSL_CERT:', error.message);
    httpsOptions = null;
  }
}

const useHttps = Boolean(httpsOptions) && (process.env.USE_HTTPS === 'true' || process.env.FORCE_HTTPS === 'true');
const forceHttps = process.env.FORCE_HTTPS === 'true';
const httpsPortMatchesHttp = useHttps && httpsPort === port;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api', indexRoutes);
app.use('/api/graph', graphRoutes);
app.use('/api/algorithms', algorithmRoutes);
app.use('/api/history', historyRoutes);

app.use('/api', notFound);

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use(errorHandler);

if (useHttps) {
  https.createServer(httpsOptions, app).listen(httpsPort, () => {
    console.log(`GeoRutas GraphGPS disponible en https://localhost:${httpsPort}`);
  });

  if (forceHttps) {
    const redirectApp = express();
    redirectApp.use((req, res) => {
      const host = req.headers.host ? req.headers.host.replace(/:\d+$/, '') : 'localhost';
      res.redirect(`https://${host}:${httpsPort}${req.url}`);
    });
    redirectApp.listen(port, () => {
      console.log(`Redirigiendo HTTP a HTTPS en http://localhost:${port}`);
    });
  } else if (!httpsPortMatchesHttp) {
    app.listen(port, () => {
      console.log(`GeoRutas GraphGPS disponible en http://localhost:${port}`);
    });
  }
} else {
  app.listen(port, () => {
    console.log(`GeoRutas GraphGPS disponible en http://localhost:${port}`);
  });
}
