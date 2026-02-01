import { useEffect, useState } from "react";
import { apiKey } from "../Utils/constants";
import { useSearchParams } from "react-router-dom";
import SingleComment from "./SingleComment";

const VideoComments = (videoId) =>{
    const Id = videoId.videoId;
    const [commentsData, setCommentsData] = useState([]);


    const commentsApi = async() => {
        const url = await fetch(`https://www.googleapis.com/youtube/v3/commentThreads?part=snippet,replies&videoId=${Id}&maxResults=50&key=${apiKey}`);
        const data = await url.json();
        //setCommentsData(data?.items[0]);
        setCommentsData(data?.items);
    }
    
    useEffect(() => {

        videoId !== null ? commentsApi() : "";

    }, [videoId]);

    return(<div className="mt-5" id="video-comments">
        <div className="font-bold">
            <h3>Comments : </h3>
        </div>
        {commentsData && commentsData.map((single) => {
            return(<div className="my-5" key={single.id}>
                <SingleComment data = {single} />
            </div>);
        })}
    </div>)
};

export default VideoComments;