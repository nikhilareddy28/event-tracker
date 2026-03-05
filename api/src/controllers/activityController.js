const amqp = require("amqplib");

const QUEUE = "user_activities";

let channel;

async function connectQueue() {

  try {

    const connection = await amqp.connect(process.env.RABBITMQ_URL);
    channel = await connection.createChannel();

    await channel.assertQueue(QUEUE, { durable: true });

    console.log("Connected to RabbitMQ");

  } catch (error) {

    console.log("RabbitMQ not ready, retrying in 5 seconds...");
    setTimeout(connectQueue, 5000);

  }
}

connectQueue();

exports.createActivity = async (req, res) => {

  const { userId, eventType, timestamp, payload } = req.body;

  if (!userId || !eventType || !timestamp || !payload) {
    return res.status(400).json({ error: "Invalid payload" });
  }

  try {

    const message = JSON.stringify(req.body);

    channel.sendToQueue(
      QUEUE,
      Buffer.from(message),
      { persistent: true }
    );

    return res.status(202).json({ message: "Event queued successfully" });

  } catch (error) {

    return res.status(500).json({ error: "RabbitMQ not connected yet" });

  }

};