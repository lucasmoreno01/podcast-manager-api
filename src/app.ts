import { getFilteredEpisodes, listEpisodes } from './controllers/podcasts_controller'
import { Routes } from './routes/routes';
import { HTTPMethods } from './utils/http_methods';
import * as http from 'http';

export const app = async (req: http.IncomingMessage, res: http.ServerResponse) => {

    const [baseURL, queryString] = req.url?.split('?') || [];

    if (req.method === HTTPMethods.GET && baseURL === Routes.LIST) {
        await listEpisodes(req, res);
    }
    if (req.method === HTTPMethods.GET && baseURL === Routes.EPISODES) {
        await getFilteredEpisodes(req, res);
    }
}