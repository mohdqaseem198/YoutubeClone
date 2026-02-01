import React, { useEffect, useRef, useState } from "react";
import logo from "../Img/YouTube.svg";
import SingleComment from "./SingleComment";
import { useDispatch, useSelector } from "react-redux";
import { Add } from "../Store/SlicerSearchSuggestion";
import store from "../Store/ReduxStore";
import { apiKey } from "../Utils/constants";
import { AddResult } from "../Store/SlicerSearchResults";
import { useNavigate } from "react-router";
import { Toggle } from "../Store/SideMenubarSlicer";

const Navbar = () => {

    const deBouncingTime = useRef(null);
    const navigate = useNavigate();
    const [suggestionList, setSuggestionList] = useState([]);
    const dispatch = useDispatch();
    let storeData = useSelector((store) => store.ReduxStore);
    const {flag} = useSelector((store) => store.toggleSidebar) || false;
    
    let [SuggestionResult, setSuggestionResult] = useState({});
    const suggestionSimpleVariable = useSelector((store) => store.searchResult);    

    let keys;

    const SearchSuggestions = async(keywords) => {
        const api = await fetch(`https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q=${keywords}`);
        const data = await api.json();
        setSuggestionList(data[1]);
        dispatch(Add({key:data[0],value:data[1]}));
    };

    const handleSearch = (e) => {
        e.preventDefault();
        clearTimeout(deBouncingTime.current);
        let keywords = e.target.value;

        //Doing DeBouncing from here
        deBouncingTime.current = setTimeout(() => {
            keys = Object.keys(storeData.items);
                if(keys.includes(keywords)){
                    //Fetching from saved StoreData
                    setSuggestionList(storeData.items[keywords])
                }
                else{
                    SearchSuggestions(keywords);
                }
        } , 400);
    };

    const searchSelectApi = async(searched) => {
        const api = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&q=${searched}&type=video&key=${apiKey}`);
        const data = await api.json();
        dispatch(AddResult({key : [0] , value : data}));
    };

    const searchSelect = (e) => {
        const searched = e.target.innerText
        setSuggestionList('');
        searchSelectApi(searched);
        navigate('/');
    };

    const handleMenubarClicked = () => {
        dispatch(Toggle());
        console.log(flag);
    }

    useEffect(() => {
        setSuggestionResult(suggestionSimpleVariable);
        console.log(SuggestionResult);
    }, [suggestionSimpleVariable]);

    return(<div className="fixed  z-1 w-full" id="navbar">
        <div className=" bg-white grid grid-cols-5">

            {flag == true ? '' : <div className="col-span-1 flex flex-row">
                <svg onClick={() => handleMenubarClicked()} className="mx-5 cursor-pointer" width={30} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M104 112C90.7 112 80 122.7 80 136L80 184C80 197.3 90.7 208 104 208L152 208C165.3 208 176 197.3 176 184L176 136C176 122.7 165.3 112 152 112L104 112zM256 128C238.3 128 224 142.3 224 160C224 177.7 238.3 192 256 192L544 192C561.7 192 576 177.7 576 160C576 142.3 561.7 128 544 128L256 128zM256 288C238.3 288 224 302.3 224 320C224 337.7 238.3 352 256 352L544 352C561.7 352 576 337.7 576 320C576 302.3 561.7 288 544 288L256 288zM256 448C238.3 448 224 462.3 224 480C224 497.7 238.3 512 256 512L544 512C561.7 512 576 497.7 576 480C576 462.3 561.7 448 544 448L256 448zM80 296L80 344C80 357.3 90.7 368 104 368L152 368C165.3 368 176 357.3 176 344L176 296C176 282.7 165.3 272 152 272L104 272C90.7 272 80 282.7 80 296zM104 432C90.7 432 80 442.7 80 456L80 504C80 517.3 90.7 528 104 528L152 528C165.3 528 176 517.3 176 504L176 456C176 442.7 165.3 432 152 432L104 432z"/></svg>
                <svg width={40} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="#ee1111" d="M581.7 188.1C575.5 164.4 556.9 145.8 533.4 139.5C490.9 128 320.1 128 320.1 128C320.1 128 149.3 128 106.7 139.5C83.2 145.8 64.7 164.4 58.4 188.1C47 231 47 320.4 47 320.4C47 320.4 47 409.8 58.4 452.7C64.7 476.3 83.2 494.2 106.7 500.5C149.3 512 320.1 512 320.1 512C320.1 512 490.9 512 533.5 500.5C557 494.2 575.5 476.3 581.8 452.7C593.2 409.8 593.2 320.4 593.2 320.4C593.2 320.4 593.2 231 581.8 188.1zM264.2 401.6L264.2 239.2L406.9 320.4L264.2 401.6z"/></svg>
            </div>}

            {flag && <div className={`bg-gray-200 col-span-1 flex flex-row  `}>
                <svg onClick={() => handleMenubarClicked()} className="mx-5 cursor-pointer" width={30} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M104 112C90.7 112 80 122.7 80 136L80 184C80 197.3 90.7 208 104 208L152 208C165.3 208 176 197.3 176 184L176 136C176 122.7 165.3 112 152 112L104 112zM256 128C238.3 128 224 142.3 224 160C224 177.7 238.3 192 256 192L544 192C561.7 192 576 177.7 576 160C576 142.3 561.7 128 544 128L256 128zM256 288C238.3 288 224 302.3 224 320C224 337.7 238.3 352 256 352L544 352C561.7 352 576 337.7 576 320C576 302.3 561.7 288 544 288L256 288zM256 448C238.3 448 224 462.3 224 480C224 497.7 238.3 512 256 512L544 512C561.7 512 576 497.7 576 480C576 462.3 561.7 448 544 448L256 448zM80 296L80 344C80 357.3 90.7 368 104 368L152 368C165.3 368 176 357.3 176 344L176 296C176 282.7 165.3 272 152 272L104 272C90.7 272 80 282.7 80 296zM104 432C90.7 432 80 442.7 80 456L80 504C80 517.3 90.7 528 104 528L152 528C165.3 528 176 517.3 176 504L176 456C176 442.7 165.3 432 152 432L104 432z"/></svg>
                <svg width={40} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="#ee1111" d="M581.7 188.1C575.5 164.4 556.9 145.8 533.4 139.5C490.9 128 320.1 128 320.1 128C320.1 128 149.3 128 106.7 139.5C83.2 145.8 64.7 164.4 58.4 188.1C47 231 47 320.4 47 320.4C47 320.4 47 409.8 58.4 452.7C64.7 476.3 83.2 494.2 106.7 500.5C149.3 512 320.1 512 320.1 512C320.1 512 490.9 512 533.5 500.5C557 494.2 575.5 476.3 581.8 452.7C593.2 409.8 593.2 320.4 593.2 320.4C593.2 320.4 593.2 231 581.8 188.1zM264.2 401.6L264.2 239.2L406.9 320.4L264.2 401.6z"/></svg>
            </div>}

            <div className="relative mt-3 w-auto lg:w-150 col-span-3 flex flex-row" id="searchBar">
                {/* <input className="outline-none border w-full h-10 border-gray-500 rounded-2xl px-2" type="text"
                    onChange={(e) => handleSearch(e)}
                ></input>
                <div className="">
                    <svg className="absolute right-0 border rounded-r-2xl hover:rounded-r-2xl  hover:bg-gray-300" width={40} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z"/></svg>
                </div> */}

                <input className="outline-none border border-gray-500 h-10 px-3 w-full  rounded-l-2xl  border-r-0" type="text" onChange={(e) => handleSearch(e)} />
                <button className="w-12 h-10 flex items-center justify-center border border-gray-500 rounded-r-2xl bg-gray-200 hover:bg-gray-300">
                  <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z"/>
                  </svg>
                </button>

                {suggestionList.length == 0 ? '' :
                    <div className="absolute top-12 z-2 bg-white w-full">
                        <ul>
                            {suggestionList.map((single, index) => {
                                return<li onClick={(e) => searchSelect(e)} className="cursor-pointer p-3 rounded-3xl hover:bg-gray-300" key={index}>{single}</li>
                            })}
                        </ul>
                </div>}
            </div>

            <div className="col-span-1 mt-3 flex flex-row justify-end gap-3">
                <svg className="outline-none  border-none p-2 rounded-full hover:bg-gray-200" width={45} height={45} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320 64C306.7 64 296 74.7 296 88L296 97.7C214.6 109.3 152 179.4 152 264L152 278.5C152 316.2 142 353.2 123 385.8L101.1 423.2C97.8 429 96 435.5 96 442.2C96 463.1 112.9 480 133.8 480L506.2 480C527.1 480 544 463.1 544 442.2C544 435.5 542.2 428.9 538.9 423.2L517 385.7C498 353.1 488 316.1 488 278.4L488 263.9C488 179.3 425.4 109.2 344 97.6L344 87.9C344 74.6 333.3 63.9 320 63.9zM488.4 432L151.5 432L164.4 409.9C187.7 370 200 324.6 200 278.5L200 264C200 197.7 253.7 144 320 144C386.3 144 440 197.7 440 264L440 278.5C440 324.7 452.3 370 475.5 409.9L488.4 432zM252.1 528C262 556 288.7 576 320 576C351.3 576 378 556 387.9 528L252.1 528z"/></svg>
                <svg className="mr-5 outline-none  border-none p-2 rounded-full hover:bg-gray-200" width={45} height={45} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M240 192C240 147.8 275.8 112 320 112C364.2 112 400 147.8 400 192C400 236.2 364.2 272 320 272C275.8 272 240 236.2 240 192zM448 192C448 121.3 390.7 64 320 64C249.3 64 192 121.3 192 192C192 262.7 249.3 320 320 320C390.7 320 448 262.7 448 192zM144 544C144 473.3 201.3 416 272 416L368 416C438.7 416 496 473.3 496 544L496 552C496 565.3 506.7 576 520 576C533.3 576 544 565.3 544 552L544 544C544 446.8 465.2 368 368 368L272 368C174.8 368 96 446.8 96 544L96 552C96 565.3 106.7 576 120 576C133.3 576 144 565.3 144 552L144 544z"/></svg>
            </div>
        </div>
    </div>)
};

export default Navbar;