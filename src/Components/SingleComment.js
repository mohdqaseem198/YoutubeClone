import { TimeAgo } from "./Card";

const SingleComment = (data) => {
    
    const {channelId, topLevelComment} = data?.data?.snippet || {};
    const {publishedAt, textDisplay, textOriginal, authorProfileImageUrl, authorDisplayName } = topLevelComment?.snippet || {};

    return(<div id="single-comment">
        { data && 
        <div>
        <div className="flex flex-row">
            <div className=" w-[40px] h-[40px] m-2 rounded-full overflow-hidden">
                <img
                    className="w-full h-full object-cover rounded-full"
                    src={authorProfileImageUrl}
                    alt="ChannelDpUrl"/>
            </div>
            <div>
            <div className="flex flex-row justify-start">
                <div>
                    <p className="text-gray-700 font-bold">{authorDisplayName} </p>
                </div>
                <div className="text-gray-600">
                    <p>. {TimeAgo(publishedAt)}</p>
                </div>
            </div>
            <p>{textDisplay}</p>
            </div>
        </div>
            
        </div>
        }
    </div>)
};

export default SingleComment;