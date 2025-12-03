const express = require('express');
const routerAPI = require('./Routes/rutas')
const setupSwagger = require('./swagger');
const { logErrors, errorHandler } = require('./middlewares/errorHandler');

const app = express();
const port = 3000;

app.use(express.json());

routerAPI(app);
setupSwagger(app);
app.use(logErrors);
app.use(errorHandler);

app.listen(port, () => {
  console.log("Mi puerto trabaja en: " + port);
});
