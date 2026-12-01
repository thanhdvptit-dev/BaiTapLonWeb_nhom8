const path = require('path');
const fs = require('fs');
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const env = require('./config/env');
const routes = require('./routes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();
app.set('trust proxy', 1); // đứng sau proxy của Render/Railway để rate limit đọc đúng IP

app.use(helmet());
if (env.clientOrigin) app.use(cors({ origin: env.clientOrigin.split(','), credentials: false }));
if (!env.isProd) app.use(morgan('dev'));
app.use(express.json({ limit: '20kb' }));

app.use('/api', routes);
app.use('/api', notFound);

// Khi đã build giao diện (client/dist) thì cùng máy chủ phục vụ luôn: chỉ cần deploy một dịch vụ.
const dist = path.join(__dirname, '..', '..', 'client', 'dist');
if (fs.existsSync(path.join(dist, 'index.html'))) {
  app.use(express.static(dist));
  app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html'))); // React Router tự xử lý đường dẫn
}

app.use(errorHandler);

module.exports = app;
