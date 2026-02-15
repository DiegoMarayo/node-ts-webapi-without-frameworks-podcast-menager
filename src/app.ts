import * as http from 'http';
import { getFilterEpisodes, getListEpisodes } from './controllers/pocasts-controller'
import { Routes } from './routes/routes'
import { HttpMethod } from './utils/http-methods';
import { StatusCode } from './utils/status-code';
import { ContentType } from './utils/content-type';

const defaultContent = { "content-type": ContentType.JSON };


export const app = async (request: http.IncomingMessage, response: http.ServerResponse ) => {

    const baseUrl = request.url?.split("?")[0];

    if(request.method === HttpMethod.GET && baseUrl === Routes.LIST){
        return await getListEpisodes(request, response);
    }

    if (request.method === HttpMethod.GET && baseUrl === Routes.EPISODE){
        return await getFilterEpisodes(request, response);
    }


    response.writeHead(StatusCode.NotFound, defaultContent);
    response.write(JSON.stringify({ message: 'Route not found' }));
    response.end();
};
