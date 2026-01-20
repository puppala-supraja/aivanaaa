import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";
import type { User, InsertUser, ContactFormData, Contact } from "@shared/schema";
import type { IStorage } from "./storage";

const client = new DynamoDBClient({
  region: process.env.AWS_REGION || "us-east-1",
});

const docClient = DynamoDBDocumentClient.from(client);

const CONTACTS_TABLE = process.env.CONTACTS_TABLE || "vanaaai-contacts";
const USERS_TABLE = process.env.USERS_TABLE || "vanaaai-users";

export class DynamoDBStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await docClient.send(new ScanCommand({
      TableName: USERS_TABLE,
      FilterExpression: "id = :id",
      ExpressionAttributeValues: { ":id": id },
    }));
    
    if (result.Items && result.Items.length > 0) {
      return result.Items[0] as User;
    }
    return undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await docClient.send(new ScanCommand({
      TableName: USERS_TABLE,
      FilterExpression: "username = :username",
      ExpressionAttributeValues: { ":username": username },
    }));
    
    if (result.Items && result.Items.length > 0) {
      return result.Items[0] as User;
    }
    return undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = {
      id: uuidv4(),
      username: insertUser.username,
      password: insertUser.password,
    };

    await docClient.send(new PutCommand({
      TableName: USERS_TABLE,
      Item: user,
    }));

    return user;
  }

  async createContactSubmission(data: ContactFormData): Promise<Contact> {
    const now = new Date();
    const contact: Contact = {
      id: uuidv4(),
      name: data.name,
      email: data.email,
      company: data.company || null,
      service: data.service,
      message: data.message,
      createdAt: now,
    };

    const dynamoItem = {
      ...contact,
      createdAt: now.toISOString(),
    };

    await docClient.send(new PutCommand({
      TableName: CONTACTS_TABLE,
      Item: dynamoItem,
    }));

    return contact;
  }

  async getContactSubmissions(): Promise<Contact[]> {
    const result = await docClient.send(new ScanCommand({
      TableName: CONTACTS_TABLE,
    }));

    return (result.Items || []).map(item => ({
      ...item,
      createdAt: new Date(item.createdAt as string),
    })) as Contact[];
  }
}

export const dynamoStorage = new DynamoDBStorage();
