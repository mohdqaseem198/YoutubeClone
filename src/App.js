import { createBrowserRouter , Outlet, RouterProvider} from "react-router-dom";
import Aside from "./Components/Aside";
import CardSection from "./Components/CardSection";
import Main from "./Components/Main";
import Navbar from "./Components/Navbar";
import WatchSection from "./Components/WatchSection";
import Body from "./Components/Body";
import { Provider } from "react-redux";
import store from "./Store/ReduxStore";
import { Toaster } from "react-hot-toast";


const App = () => {

    const router = createBrowserRouter([
        {path:'/' , element : <Body />,
            children : [{path : '/' , element : <Main />},
            {path : '/watch' , element : <WatchSection />},
            ]
        },
    ]);

    return <Provider store={store}>
                <Toaster position="top-center" reverseOrder={false} />
                <RouterProvider router={router} />
           </Provider>
};

export default App;