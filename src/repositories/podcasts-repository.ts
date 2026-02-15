import fs from "fs";
import path from "path";
import { PodcastModel } from "../models/podcast-model";

const pathData = path.join(process.cwd(), "src", "repositories", "podcasts.json");


export const repositoryPodcast = async (
    podcastName?: string
): Promise <PodcastModel[]> => {
    
    const language = "utf-8"
    const rawData = await fs.promises.readFile(pathData, language);
    let jsonFile: PodcastModel[] = JSON.parse(rawData);

    if (podcastName){
        jsonFile = jsonFile.filter(
            (podcast: PodcastModel) => podcast.podcastName === podcastName )
    }

    return jsonFile
}