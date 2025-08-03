import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const tableName = process.env.tableName || "CoffeeShop";

const createResponse = (statusCode, body) => {
    const responseBody = JSON.stringify(body);
    return {
        statusCode,
        headers: { 
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token",
            "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS"
        },
        body: responseBody,
    };
};

export const createCoffee = async (event) => {
    const { body } = event;
    // Change coffeeId to CoffeeId here
    const { CoffeeId, name, price, available } = JSON.parse(body || "{}");

    console.log("values", CoffeeId, name, price, available);

    // Update validation to use CoffeeId
    if (!CoffeeId || !name || !price || available === undefined) {
        return createResponse(409, { error: "Missing required attributes for the item: CoffeeId, name, price, or available." });
    }

    const command = new PutCommand({
        TableName: tableName,
        Item: {
            CoffeeId, // Use correct key name
            name,
            price,
            available
        },
        ConditionExpression: "attribute_not_exists(CoffeeId)", // Use correct key name
    });

    try {
        const response = await docClient.send(command);
        return createResponse(201, { message: "Item Created Successfully!", response });
    }
    catch (err) {
        if (err.message === "The conditional request failed")
            return createResponse(409, { error: "Item already exists!" });
        else
            return createResponse(500, {
                error: "Internal Server Error!",
                message: err.message,
            });
    }
}