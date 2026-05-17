const express = require('express');
const cors = require('cors');
const jobsRouter = require('./routes/jobRoutes');
const { notFound, globalErrorHandler } = require('./middleware/errorMiddleware');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/jobs', jobsRouter);

app.get('/', (req, res) => {
  res.json({ message: 'Mini Service Request Board API' });
});

app.use(notFound);
app.use(globalErrorHandler);

module.exports = app;
