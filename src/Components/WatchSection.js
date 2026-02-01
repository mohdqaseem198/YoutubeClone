import { useEffect, useState } from "react";
import { apiKey } from "../Utils/constants";
import { useParams } from "react-router";
import { useSearchParams } from "react-router-dom";
import { channelAPI, ViewsUnit } from "./Card";
import { ViewsUnit } from "./Card";
import VideoComments from "./VideoComments";
import RecommendedVideos from "./RecommendedVideos";

const WatchSection = () => {

    const [url] = useSearchParams();
    const videoId = url.get("v");
    const [videoData, setVideoData] = useState();
    const [channelData, setChannelData] = useState({});

    const {id, snippet, statistics } = videoData || {} ;
    const {categoryId, channelId, title} = snippet || {};
    const {commentCount, likeCount, viewCount} = statistics || {};

    const {title: channelTitle, thumbnails} = channelData?.items?.[0]?.snippet || {};
    const {url: ChannelUrl} = thumbnails?.default || {};
    const {subscriberCount} = channelData?.items?.[0]?.statistics || {};

    useEffect(() => {

        const videoApi = async() => {
            const api = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&maxResults=10&regionCode=IN&id=${videoId}&key=${apiKey}`);
            const data = await api.json();
            setVideoData(data.items[0]);
        };

        const ChannelDataFetching = async() => {
            const channel = await channelAPI(channelId);
            setChannelData(channel);
        };

        videoApi();
        ChannelDataFetching();
    }, [channelId, videoId]);

    return(<div className="pt-15" id="watch-section">
    <div className="grid grid-cols-1 lg:grid lg:grid-cols-3">
        <div className="mr-2 col-span-1 w-[inherit] lg:col-span-2 xl:w-[740px]"> 
            {/* //w-[740px] */}
            <iframe className="rounded-2xl w-full h-[400px]  lg:h-[416px] xl:w-[740px]"  src={`https://www.youtube.com/embed/${videoId}`} title="Why Your Coding Consistency SUCKS (Here&#39;s Your Fix)"
             frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen>
            </iframe>

            {videoData && channelData &&
                <div>
                    <div>
                    <h2 className="font-bold text-[22px]">{title}</h2>
                    <div className="flex flex-col  lg:flex lg:flex-row lg:justify-between" id="like-section">
                        <div className="gap-4 flex flex-row lg:justify-center items-center lg:gap-1">
                            {/* //Channel data here */}
                            <div className=" w-[50px] h-[50px] my-1 rounded-full overflow-hidden">
                                <img
                                    className="w-full h-full object-cover rounded-full"
                                    src={ChannelUrl}
                                    alt="ChannelDpUrl"/>
                            </div>
                            <div className="">
                                <p className="text-gray-800 font-bold">{channelTitle}</p>
                                <p className="text-gray-500">{ViewsUnit(subscriberCount)}</p>
                            </div>
                            <div className="cursor-pointer font-bold h-10 px-4 py-2 rounded-3xl text-white bg-black">
                                <button className="cursor-pointer">Subscibers</button>
                            </div>
                        </div>
                        <div className="flex flex-col align-middle gap-2 sm:justify-around  sm:flex-row items-center sm:gap-1">
                            {/* Like and DisLike */}
                            <div className="w-48 sm:w-40 md:w-48 flex items-center justify-center bg-gray-200 rounded-3xl ">
                                <button className="w-full flex items-center gap-1 px-3 py-2 rounded-l-3xl hover:bg-gray-300">
                                    <span className="">
                                        <svg className="w-5 sm:w-4 md:w-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M235.5 102.8C256.3 68 300.5 54 338 71.6L345.2 75.4C380 96.3 394 140.5 376.4 178L376.4 178L362.3 208L472 208L479.4 208.4C515.7 212.1 544 242.8 544 280C544 293.2 540.4 305.4 534.2 316C540.3 326.6 543.9 338.8 544 352C544 370.3 537.1 386.8 526 399.5C527.3 404.8 528 410.3 528 416C528 441.1 515.1 463 495.8 475.9C493.9 511.4 466.4 540.1 431.4 543.6L424 544L319.9 544C301.9 544 284 540.6 267.3 534.1L260.2 531.1L259.5 530.8L252.9 527.6L252.2 527.3L240 520.8C227.7 514.3 216.7 506.1 207.1 496.7C203 523.6 179.8 544.1 151.8 544.1L119.8 544.1C88.9 544.1 63.8 519 63.8 488.1L64 264C64 233.1 89.1 208 120 208L152 208C162.8 208 172.9 211.1 181.5 216.5L231.6 110L232.2 108.8L234.9 103.8L235.5 102.9zM120 256C115.6 256 112 259.6 112 264L112 488C112 492.4 115.6 496 120 496L152 496C156.4 496 160 492.4 160 488L160 264C160 259.6 156.4 256 152 256L120 256zM317.6 115C302.8 108.1 285.3 113.4 276.9 127L274.7 131L217.9 251.9C214.4 259.4 212.4 267.4 211.9 275.6L211.8 279.8L211.8 392.7L212 400.6C214.4 433.3 233.4 462.7 262.7 478.3L274.2 484.4L280.5 487.5C292.9 493.1 306.3 496 319.9 496L424 496L426.4 495.9C438.5 494.7 448 484.4 448 472L447.8 469.4C447.7 468.5 447.6 467.7 447.4 466.8C444.7 454.7 451.7 442.6 463.4 438.8C473.1 435.7 480 426.6 480 416C480 411.7 478.9 407.8 476.9 404.2C470.6 393.1 474.1 379 484.9 372.2C491.7 367.9 496.1 360.4 496.1 352C496.1 344.9 493 338.5 487.9 334C482.7 329.4 479.7 322.9 479.7 316C479.7 309.1 482.7 302.6 487.9 298C493 293.5 496.1 287.1 496.1 280L496 277.6C494.9 266.3 485.9 257.3 474.6 256.2L472.2 256.1L324.7 256.1C316.5 256.1 308.9 251.9 304.5 245C300.1 238.1 299.5 229.3 303 221.9L333 157.6C340 142.6 334.4 124.9 320.5 116.6L317.6 115z"/></svg>
                                    </span>
                                    <span>{`${ViewsUnit(likeCount)}`}</span>
                                </button>
                                <span className="text-gray-600 ">|</span>
                                <button className=" w-full flex items-center px-3 py-2 rounded-r-3xl hover:bg-gray-300">
                                    <span>
                                        <svg className="w-5 sm:w-4 md:w-6"  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M424 96L431.4 96.4C466.4 100 493.9 128.6 495.8 164.1C513.6 175.9 525.9 195.5 527.8 218L528 224C528 229.7 527.3 235.2 526 240.5C536.2 252 542.8 266.8 543.8 283.2L544 288C544 301.2 540.4 313.4 534.2 324C539.1 332.4 542.4 341.9 543.5 352L543.9 360C543.9 397.3 515.6 427.9 479.3 431.6L471.9 432L362.2 432L376.3 462L379.4 469.6C391.9 505.3 377.6 545.1 345.2 564.6L338 568.5C300.5 586.1 256.3 572.1 235.4 537.3L234.8 536.4L232.1 531.4L231.5 530.2L201.4 466.2C192 484 173.4 496.1 151.9 496.1L119.9 496.1C89 496.1 63.9 471 63.9 440.1L64 216C64 185.1 89.1 160 120 160L152 160C164.4 160 175.9 164.1 185.2 171C198.4 149.6 217.2 131.6 240.2 119.4L252.4 112.9L253.1 112.6L259.7 109.4L260.4 109.1L267.5 106.1C284.2 99.5 302 96.2 320.1 96.2L424 96zM319.9 144C307.9 144 296 146.3 284.8 150.6L280.1 152.6L274.8 155.2L274.8 155.2L262.6 161.7C233.4 177.2 214.3 206.6 211.9 239.3L211.7 247.3L211.7 360.2L211.8 364.3C212.3 372.5 214.3 380.5 217.8 388L274.6 508.9L276.7 512.7C285.1 526.4 302.7 531.8 317.5 524.9L320.4 523.3C333.4 515.5 339.1 499.6 334.1 485.3L332.9 482.3L302.7 418.1C299.2 410.7 299.8 402 304.2 395C308.6 388 316.2 383.9 324.4 383.9L471.9 383.9L474.3 383.8C485.6 382.7 494.6 373.7 495.7 362.4L495.8 359.9C495.8 352.8 492.7 346.4 487.6 341.9C482.4 337.3 479.4 330.8 479.4 323.9C479.4 317 482.4 310.5 487.6 305.9C492 302 495 296.6 495.6 290.6L495.8 287.9C495.8 279.5 491.4 272 484.6 267.7C473.9 260.8 470.4 246.8 476.6 235.7C478.1 233.1 479.1 230.1 479.5 227.1L479.7 223.9C479.7 213.3 472.8 204.3 463.1 201.1C451.4 197.3 444.4 185.2 447.1 173.1C447.3 172.2 447.4 171.3 447.5 170.5L447.7 167.9C447.7 155.5 438.2 145.3 426.1 144.1L424 144L319.9 144zM120 208C115.6 208 112 211.6 112 216L112 440C112 444.4 115.6 448 120 448L152 448C156.4 448 160 444.4 160 440L160 216C160 211.6 156.4 208 152 208L120 208z"/></svg>
                                    </span>
                                </button>
                            </div>

                            <div className="w-40 md:w-auto text-center bg-gray-200 rounded-3xl hover:bg-gray-300">
                                <button className="cursor-pointer  h-full px-4 py-2 rounded-3xl">
                                    <svg className="inline-block" width={30} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M371.8 82.4C359.8 87.4 352 99 352 112L352 192L240 192C142.8 192 64 270.8 64 368C64 481.3 145.5 531.9 164.2 542.1C166.7 543.5 169.5 544 172.3 544C183.2 544 192 535.1 192 524.3C192 516.8 187.7 509.9 182.2 504.8C172.8 496 160 478.4 160 448.1C160 395.1 203 352.1 256 352.1L352 352.1L352 432.1C352 445 359.8 456.7 371.8 461.7C383.8 466.7 397.5 463.9 406.7 454.8L566.7 294.8C579.2 282.3 579.2 262 566.7 249.5L406.7 89.5C397.5 80.3 383.8 77.6 371.8 82.6z"/></svg>
                                    <span>Share</span>
                                </button>
                            </div>

                            <div className="w-40 h-12 md:w-auto text-center bg-gray-200 rounded-3xl flex hover:bg-gray-300">
                                <button className="cursor-pointer m-auto px-4 py-2">
                                    Ask AI
                                </button>
                            </div>

                            <div className="w-40 h-12  md:w-auto text-center bg-gray-200 rounded-full flex hover:bg-gray-300">
                                <button className="cursor-pointer m-auto px-4 py-2 ">
                                    •••
                                </button>
                            </div>
                        </div>
                        
                    </div>
                </div>
                <VideoComments videoId = {videoId}/>
            </div>
            }
        </div>

        <div className="lg:col-span-1">
            <RecommendedVideos videoId= {videoId} />
        </div>

        </div>
    </div>)
};

export default WatchSection;