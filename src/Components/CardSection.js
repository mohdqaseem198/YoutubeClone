import { useEffect, useState } from "react";
import {apiKey} from "../Utils/constants";
import Card from "./Card";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const CardSection = () => {

    const [listData, setListData] = useState([]);
    //subscribing to store
    const ResultStoreData = useSelector((store) => store.searchResult);

    useEffect(() => {

        const callApi = async() => {
            const response = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&maxResults=10&regionCode=IN&key=${apiKey}`);
            const data = await response.json();
            //setListData(data.items);
            return data;
        }
        
        async function gettingData() {
            const defaultData = await callApi();
            ResultStoreData?.data[0]?.items?.length > 0 ? setListData(ResultStoreData.data[0].items) : setListData(defaultData.items)
        }
        
        gettingData();
        
    }, [ResultStoreData]);

    return listData.length === 0 ? ("Loading") :(
    // <div className={`flex w-full flex-col items-center
    // md:flex-wrap md:flex-row md:gap-2 md:justify-around`}
    // id="CardSection">
    <div
  id="CardSection"
  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 w-full">
        {listData.map((single) => {
            return<Link className="w-full my-3"
            to={`/watch?v=${single.id?.videoId || single.id }`} key = { single.id?.videoId || single?.id}> 
                <Card data = {single}/>
            </Link>
        })}
     </div>)
};

export default CardSection;