import 'dotenv/config';
import * as http from 'http';
import { app } from './app';


const server = http.createServer(app);

const port = Number(process.env.PORT) || 3333;

server.listen(port, () => {
    console.log(`Servidor iniciado na porta ${port}`)
});
