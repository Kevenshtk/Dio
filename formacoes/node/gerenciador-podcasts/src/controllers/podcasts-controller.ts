import { IncomingMessage, ServerResponse } from "http";
import { serviceListEpisodes, serviceFilterEpisodes } from "../services/";
import { StatusCode } from "../utils/status-code";

export const getListEpisodes = async (
  req: IncomingMessage,
  res: ServerResponse,
) => {
  const content = await serviceListEpisodes();

  res.writeHead(content.statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(content.body));
};

export const getFilterEpisodes = async (
  req: IncomingMessage,
  res: ServerResponse,
) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const podcastName = url.searchParams.get("p");

  if (!podcastName?.trim()) {
    res.writeHead(StatusCode.BadRequest, {
      "Content-Type": "application/json",
    });
    res.end(JSON.stringify({ message: "Não informou o nome do podcast" }));

    return;
  }

  const content = await serviceFilterEpisodes(podcastName);

  res.writeHead(content.statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(content.body));
};
