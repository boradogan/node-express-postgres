import express, {type Application} from 'express';
import cors from 'cors'
import router from './routes'


const app: Application = express();
// Adjust this for cors rules
app.use(cors());
app.use(express.json());

app.use('/', router);

export default app;