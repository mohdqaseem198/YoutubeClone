import { useEffect, useState } from "react";
import { channelAPI, TimeAgo, ViewsUnit } from "./Card";


const RecommendVideoCard = (data) => {
    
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

            return(<div className="" id="recommended-card">
                <div className="flex flex-row cursor-pointer hover:bg-gray-200 rounded-2xl" id="Card">        
                    <div className="overflow-hidden mr-2 rounded-2xl w-[inherit">
                        <img src={url} className="w-[188px] h-[94px] rounded-2xl scale-135" alt="img" />
                    </div>
                    <div className="flex items-start justify-center">
                        {/* <div className="mr-5 w-[50px] h-[50px] my-1 rounded-full overflow-hidden flex-shrink-0">
                          <img
                            className="w-full h-full object-cover rounded-full"
                            src={ChannlDPUrl}
                            alt="ChannelDpUrl"/>
                        </div> */}

                        <div>
                          <h2 className="font-bold text-[15px] leading-tight">
                            {title.length > 60 ? `${title.slice(0, 40)}...` : title}
                          </h2>
                          <span className="text-gray-600 font-medium block">{channelTitle}</span>
                          <div className="text-gray-600 text-sm">
                            <span>{`${ViewsUnit(viewCount)} views`} · </span>
                            <span>{TimeAgo(publishedAt)}</span>
                          </div>
                        </div>
                    </div>
            </div>
        </div>)
};

export default RecommendVideoCard;