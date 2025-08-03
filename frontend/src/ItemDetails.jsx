import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCoffee, updateCoffee, deleteCoffee } from "./utils/apis.js";
import reactImg from "./assets/react.svg";

const ItemDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [coffee, setCoffee] = useState(null);
    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCoffee = async () => {
            try {
                setLoading(true);
                const data = await getCoffee(id);
                setCoffee(data.Item);
            } catch (err) {
                setError("Failed to load coffee details");
                console.error("Error fetching coffee:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchCoffee();
    }, [id]);

    const toggleEditMode = () => {
        setEditMode(!editMode);
    }

    const handleUpdate = async () => {
        try {
            await updateCoffee(id, coffee);
            toggleEditMode();
        } catch (error) {
            alert("Error updating coffee: " + error.message);
        }
    };

    const handleDelete = async () => {
        if (window.confirm("Are you sure you want to delete this coffee?")) {
            try {
                await deleteCoffee(id);
                navigate("/");
            } catch (error) {
                alert("Error deleting coffee: " + error.message);
            }
        }
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;
    if (!coffee) return <p>Coffee not found</p>;

    return (
        <div className="container">
            <h1>{editMode ? "Edit Coffee" : coffee.name}</h1>
            {editMode ? (
                <>
                    <input className="styled-input" value={coffee.CoffeeId} readOnly />
                    <input className="styled-input" value={coffee.name} onChange={e => setCoffee({ ...coffee, name: e.target.value })} />
                    <input className="styled-input" type="number" value={coffee.price} onChange={e => setCoffee({ ...coffee, price: Number(e.target.value) })} />
                    <label>
                        <input type="checkbox" checked={coffee.available} onChange={e => setCoffee({ ...coffee, available: e.target.checked })} /> Available
                    </label>
                </>
            ) : (
                <>
                    <img src={reactImg} alt="coffee" />
                    <p>Price: ${coffee.price}</p>
                    <p>{coffee.available ? "Available" : "Not Available"}</p>
                </>

            )}
            <button onClick={editMode ? handleUpdate : toggleEditMode}>{editMode ? "Save" : "Edit"}</button>
            <button onClick={handleDelete}>Delete</button>
        </div>
    );
};

export default ItemDetails;