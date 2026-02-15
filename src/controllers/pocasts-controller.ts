import { IncomingMessage, ServerResponse } from 'http';
import { serviceListeEpisodes } from '../services/list-episodes-service'
import { serviceFilterEpisodes } from '../services/filter-episodes-service';
import { ContentType } from '../utils/content-type';
import { PodcastTransferModel } from '../models/podcast-transfer-model';
import { StatusCode } from '../utils/status-code';

const defaulContent = {"content-type": ContentType.JSON}

export const getListEpisodes = async (
    req: IncomingMessage,
    res: ServerResponse
) => {
    try {

        const content: PodcastTransferModel = await serviceListeEpisodes();

        if (content.statusCode === StatusCode.NoContent) {
            res.writeHead(StatusCode.NoContent);
            return res.end();
        }

        res.writeHead(content.statusCode, defaulContent);
        res.write(JSON.stringify(content.body));
        res.end();


    } catch (error) {

        res.writeHead(StatusCode.InternalServerError, defaulContent);
        res.write(JSON.stringify({ message: "Internal Server Error" }));
        res.end();
    }
};

export const getFilterEpisodes = async (
    req: IncomingMessage,
    res: ServerResponse
) => {
    try {

        const host = req.headers.host || "localhost:3333";
        const url = new URL(req.url || "", `http://${host}`);
        const podcastName = url.searchParams.get("p");

        if (!podcastName) {
            res.writeHead(StatusCode.BadRequest, defaulContent);
            res.write(JSON.stringify(
                { message: "Query parameter 'p' is required" }));
            return res.end();
        }

        const content: PodcastTransferModel =
            await serviceFilterEpisodes(podcastName);
        
        if (content.statusCode === StatusCode.NoContent) {
            res.writeHead(StatusCode.NoContent);
            return res.end();
        }

        res.writeHead(content.statusCode, defaulContent);
        res.write(JSON.stringify(content.body));
        res.end();

    } catch (error) {

        res.writeHead(StatusCode.InternalServerError, defaulContent);
        res.write(JSON.stringify({ message: "Internal Server Error" }));
        res.end();
    }
};


