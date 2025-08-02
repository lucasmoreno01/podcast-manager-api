import { DTOTransferModel } from "../models/DTO_transfer_model";
import { repositoryPodcasts } from "../repositories/podcasts_repository";
import { HTTPStatusCodes } from "../utils/http_status_code";

export const serviceListEpisodes = async (): Promise<DTOTransferModel> => {

    let responseFormat: DTOTransferModel = {
        statusCode: 0,
        body: []
    }
    const data = await repositoryPodcasts();

    responseFormat.statusCode = data.length > 0 ? HTTPStatusCodes.OK : HTTPStatusCodes.NO_CONTENT;
    responseFormat.body = data


    return responseFormat
}

export const serviceFilterEpisodes = async (podcastName: string): Promise<DTOTransferModel> => {

    let responseFormat: DTOTransferModel = {
        statusCode: 0,
        body: []
    }
    const queryString = podcastName.split('?p=')[1];

    const data = await repositoryPodcasts(queryString);

    responseFormat.statusCode = data.length > 0 ? HTTPStatusCodes.OK : HTTPStatusCodes.NO_CONTENT;
    responseFormat.body = data
    return responseFormat;
}