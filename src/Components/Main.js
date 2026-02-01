import CardSection from "./CardSection";
import SuggestingButtons from "./SuggestingButtons";

const Main = () => {
    return(<div id="Main">
        <div className="fixed mt-14 z-1 bg-white w-full">
            <SuggestingButtons />
        </div>

        <div className="pt-25">
            <CardSection />
        </div>
        
    </div>)
};

export default Main;