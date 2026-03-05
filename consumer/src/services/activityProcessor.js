const mongoose = require("mongoose");
const crypto = require("crypto");
const activitySchema = new mongoose.Schema({

  id: { type: String, unique: true },

  userId: String,

  eventType: String,

  timestamp: Date,

  processedAt: {
    type: Date,
    default: Date.now
  },

  payload: Object

});

const Activity = mongoose.model("Activity", activitySchema);

module.exports = async function (data) {

  const activity = new Activity({

   id: crypto.randomUUID(),
    userId: data.userId,
    eventType: data.eventType,
    timestamp: data.timestamp,
    payload: data.payload

  });

  await activity.save();
};