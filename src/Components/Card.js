import { useEffect, useState } from "react";
import { apiKey } from "../Utils/constants";

  export function ViewsUnit(number){
        if(number > 1000 && number <=1000000) return `${number/1000}k`;
        if(number > 1000000) return `${Math.floor(number/1000000)}M`;
        if(number > 0 && number <= 1000) return `${number}`;
    };

  export async function channelAPI(channelIds){
            const response = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${channelIds}&key=${apiKey}`);
            const data = await response.json();
            return (data);
      };

  export function TimeAgo(publishedDate){
        const publishedAt = new Date(publishedDate);
        const currentDate = new Date();

        const diffMs = currentDate - publishedAt;   

        const seconds = diffMs/1000;
        const minutes = seconds/60;
        const hours = minutes/60;
        const days = hours/24;
        const year = days/365;

        if(year > 1) return `${Math.floor(year)} years ago`;
        if(days >= 1 || days <365 ) return `${Math.floor(days) >= 2 ? `${Math.floor(days)} days ago` : `${Math.floor(days)} day ago`}`;
        if(hours > 1 || hours < 24) return `${Math.floor(hours)} hours ago`;
        if(minutes > 1 || minutes < 60) return `${Math.floor(minutes)} minutes ago`;
        if(seconds > 1 || seconds < 60) return `just now`;

    };

const Card = (data) => {

    const {id = 0 ,snippet = [] , statistics = []} = data.data || [];
    const {title = '' , channelId ,channelTitle = '' , thumbnails = [], publishedAt} = snippet || {} ;
    const { high = [], default = []} = thumbnails;
    const {url} = high;
    const [channelData, setChannelData] = useState('');
    let ChannlDPUrl;
    const {viewCount, likeCount, commentCount} = statistics;

    useEffect(() => {
        async function fetchingChannelApi() {
            const resp = await channelAPI(channelId);
            setChannelData(resp);
        }
        fetchingChannelApi();
        
    }, []);

    if(channelData) {ChannlDPUrl = channelData?.items?.[0]?.snippet?.thumbnails?.default?.url;}

    return(<div className="w-full  cursor-pointer hover:bg-gray-200 rounded-2xl" id="Card">
            <div className=" overflow-hidden rounded-2xl ">
                <img src={url} className="w-full  h-auto md:w-[360px] md:h-[250px] scale-135" alt="img" />
            </div>
            
            <div className="flex items-start justify-center">
                <div className="mr-5 w-[50px] h-[50px] my-1 rounded-full overflow-hidden flex-shrink-0">
                  <img
                    className="w-full h-full object-cover rounded-full"
                    src={ChannlDPUrl}
                    alt="ChannelDpUrl"/>
                </div>

                <div>
                  <h2 className="font-bold text-[15px] leading-tight">
                    {title.length > 60 ? `${title.slice(0, 50)}...` : `${title} ...........`}
                  </h2>
                  <span className="text-gray-600 font-medium block">{channelTitle}</span>
                  <div className="text-gray-600 text-sm">
                    <span>{`${ViewsUnit(viewCount)} views`} · </span>
                    <span>{TimeAgo(publishedAt)}</span>
                  </div>
                </div>
            </div>
    </div>)
};

export default Card;