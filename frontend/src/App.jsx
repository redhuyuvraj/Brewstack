// App.js

import { useAuth } from "react-oidc-context";
import Home from "./Home";
import { deleteAccessToken } from "./utils/apis";

function App() {
    const auth = useAuth();

    console.log("auth", auth);


    const signOutRedirect = () => {
    const clientId = "7ckucfga6dc8ut6uo86ijvqbbl";
    const logoutUri = "http://d1fqxous9im8t3.cloudfront.net";
    const cognitoDomain = "https://eu-north-1tl455nio0.auth.eu-north-1.amazoncognito.com";
    window.location.href = `${cognitoDomain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(logoutUri)}`;
  };
    if (auth.isLoading) {
        return <div>Loading...</div>;
    }

    if (auth.error) {
        return <div>Encountering error... {auth.error.message}</div>;
    }

    if (auth.isAuthenticated) {
        return (
            <>
                <button onClick={() => signOutRedirect()} >Sign out</button>
                <Home />
            </>

        );
    }

    return (
        <div style={{ width: "100vw", height: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
            <button onClick={() => auth.signinRedirect()}>Sign in</button>
        </div>
    );
}

export default App;