const API_BASE_URL = import.meta.env.VITE_API_URL

const getAccessToken = () => {
    const sessionStoragKeys = Object.keys(sessionStorage);
    const oidcKey = sessionStoragKeys.find(key => key.startsWith("oidc.user:https://cognito-idp."));
    const oidcContext = JSON.parse(sessionStorage.getItem(oidcKey) || "{}");
    const accessToken = oidcContext?.access_token;
    return accessToken;
};

export const deleteAccessToken = () => {
    const sessionStoragKeys = Object.keys(sessionStorage);
    const oidcKey = sessionStoragKeys.find(key => key.startsWith("oidc.user:https://cognito-idp."));
    sessionStorage.removeItem(oidcKey);
}

const handleResponse = async (response) => {
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }
    return response.json();
};

export const fetchCoffees = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/coffee`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getAccessToken()}`,
            },
        });
        return handleResponse(response);
    } catch (error) {
        console.error("Error fetching coffees:", error);
        throw error;
    }
};

export const getCoffee = async (id) => {
    try {
        const response = await fetch(`${API_BASE_URL}/coffee/${id}`,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${getAccessToken()}`,
                },
            },
        );
        return handleResponse(response);
    } catch (error) {
        console.error("Error fetching coffee:", error);
        throw error;
    }
};

export const createCoffee = async (coffee) => {
    try {
        const response = await fetch(`${API_BASE_URL}/coffee`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getAccessToken()}`
            },
            body: JSON.stringify(coffee),
        });
        return handleResponse(response);
    } catch (error) {
        console.error("Error creating coffee:", error);
        throw error;
    }
};

export const updateCoffee = async (id, coffee) => {
    try {
        const response = await fetch(`${API_BASE_URL}/coffee/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getAccessToken()}`
            },
            body: JSON.stringify(coffee),
        });
        return handleResponse(response);
    } catch (error) {
        console.error("Error updating coffee:", error);
        throw error;
    }
};

export const deleteCoffee = async (id) => {
    try {
        const response = await fetch(`${API_BASE_URL}/coffee/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getAccessToken()}`
            },
        });
        return handleResponse(response);
    } catch (error) {
        console.error("Error deleting coffee:", error);
        throw error;
    }
};