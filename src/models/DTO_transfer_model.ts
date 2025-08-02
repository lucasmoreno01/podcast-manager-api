import { PodcastModel } from "./podcasts_model";

export interface DTOTransferModel {
    statusCode: number;
    body : PodcastModel[];
}