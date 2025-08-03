import { DynamoDBDocumentClient, GetCommand, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const tableName = process.env.tableName || "CoffeeShop";

const createResponse = (statusCode, body) => {
    const responseBody = JSON.stringify(body);
    return {
        statusCode,
        headers: { "Content-Type": "application/json" },
        body: responseBody,
    };
};

export const getCoffee = async (event) => {
    console.log("Event received:", JSON.stringify(event));
    
    const { pathParameters } = event;
    const id = pathParameters?.id || "c123";

    console.log("Path parameters:", pathParameters);
    console.log("ID:", id);

    try {
        let command;
        if (id) {
            console.log("Creating GetCommand for ID:", id);
            command = new GetCommand({
                TableName: tableName,
                Key: {
                    "CoffeeId": id,
                },
            });
        }
        else {
            console.log("Creating ScanCommand");
            command = new ScanCommand({
                TableName: tableName,
            });
        }
        
        console.log("Sending command to DynamoDB...");
        const response = await docClient.send(command);
        console.log("DynamoDB response:", response);
        
        return createResponse(200, response);
    }
    catch (err) {
        console.error("Error details:", err);
        console.error("Error message:", err.message);
        console.error("Error stack:", err.stack);
        return createResponse(500, { 
            error: "Internal Server Error", 
            message: err.message,
            details: err.toString()
        });
    }
} 