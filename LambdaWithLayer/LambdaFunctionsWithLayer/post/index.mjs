import { docClient, PutCommand, createResponse } from '/opt/nodejs/utils.mjs'; // Import from Layer

const tableName = process.env.tableName || "CoffeeShop";

export const createCoffee = async (event) => {
    const { body } = event;
    const { CoffeeId, name, price, available } = JSON.parse(body || "{}");

    console.log("values", CoffeeId, name, price, available);

    if (!CoffeeId || !name || !price || available === undefined) {
        return createResponse(409, { error: "Missing required attributes for the item: CoffeeId, name, price, or available." });
    }

    const command = new PutCommand({
        TableName: tableName,
        Item: {
            CoffeeId,
            name,
            price,
            available
        },
        ConditionExpression: "attribute_not_exists(CoffeeId)",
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
