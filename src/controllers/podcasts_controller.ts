import { IncomingMessage, ServerResponse } from 'http'

import { serviceFilterEpisodes, serviceListEpisodes } from '../services/podcasts_service';
import { HTTPStatusCodes } from '../utils/http_status_code';
import { ContentTypes } from '../utils/content_types';


export const listEpisodes = async (req: IncomingMessage, res: ServerResponse) => {
    const content = await serviceListEpisodes();
    res.writeHead(HTTPStatusCodes.OK, { 'Content-Type': ContentTypes.JSON });
    res.write(JSON.stringify(content.body));

    res.end()
}
export const getFilteredEpisodes = async (req: IncomingMessage, res: ServerResponse) => {

    const content = await serviceFilterEpisodes(req.url ?? '');
    res.writeHead(content.statusCode, { 'Content-Type': ContentTypes.JSON });
    res.write(JSON.stringify(content.body));

    res.end()
}