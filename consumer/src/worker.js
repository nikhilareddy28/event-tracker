require("dotenv").config();

const amqp = require("amqplib");
const mongoose = require("mongoose");
const processActivity = require("./services/activityProcessor");

const QUEUE = "user_activities";

async function startWorker() {

  try {

    await mongoose.connect(process.env.DATABASE_URL);
    console.log("Connected to MongoDB");

    const connection = await amqp.connect(process.env.RABBITMQ_URL);
    const channel = await connection.createChannel();

    await channel.assertQueue(QUEUE, { durable: true });

    console.log("Worker started. Waiting for messages...");

    channel.consume(QUEUE, async (msg) => {

      if (msg !== null) {

        const data = JSON.parse(msg.content.toString());

        await processActivity(data);

        channel.ack(msg);
      }

    });

  } catch (error) {

    console.log("RabbitMQ not ready, retrying in 5 seconds...");
    setTimeout(startWorker, 5000);

  }

}

startWorker();