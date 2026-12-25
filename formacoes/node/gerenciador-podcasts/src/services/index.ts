import type { PodCastTransferModel } from "../models/podcast-transfer-model";
import { repoPodcast } from "../repositories/podcasts-repository";
import { StatusCode } from "../utils/status-code";

export const serviceListEpisodes = async (): Promise<PodCastTransferModel> => {
  try {
    const data = await repoPodcast();

    return {
      statusCode: StatusCode.OK,
      body: data,
    };

  } catch (error) {
    return {
      statusCode: StatusCode.InternalServerError,
      body: { message: "Erro inesperado no servidor" },
    };
  }
};

export const serviceFilterEpisodes = async (
  podcastName: string | undefined,
): Promise<PodCastTransferModel> => {
  try {
    const data = await repoPodcast(podcastName);

    return {
      statusCode: StatusCode.OK,
      body: data,
    };

  } catch (error) {
    return {
      statusCode: StatusCode.InternalServerError,
      body: { message: "Erro inesperado no servidor" },
    };
  }
};
