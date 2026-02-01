import { useEffect, useState } from "react";
import { apiKey } from "../Utils/constants";
import RecommendVideoCard from "./RecommendVideoCard";
import { Link } from "react-router-dom";

const RecommendedVideos = (videoId) => {

    const [recommendedData, setRecommendedData] = useState([]);

    const recommendedVideoApi = async() => {
        const api = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&chart=mostPopular&regionCode=IN&maxResults=20&key=${apiKey}`);
        const data = await api.json();
        setRecommendedData(data.items);
    };

    useEffect(() => {
        recommendedVideoApi();
    }, []);


    return(<div>{recommendedData && recommendedData.map((single) => {
        return(
            <Link to={`/watch?v=${single.id}`} key={single.id}>
                <div className="my-3"   id="recommendedVideos">
                    <RecommendVideoCard data = {single} />
                </div>
            </Link>
        )
    })
        }
    </div>)
};

export default RecommendedVideos;