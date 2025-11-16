import React from "react";
import UserProfile from "./components/UserProfile";

const App = () => {
    return (
        <div style={{ padding: "30px" }}>
            <h1>Асинхронний компонент UserProfile</h1>
            <UserProfile />
        </div>
    );
};

export default App;
