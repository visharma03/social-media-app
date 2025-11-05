const router = require("express").Router();
const Conversation = require("../models/Conversation");

//new conv

router.post("/", async (req, res) => {
  const senderId = req.body.senderId;
  const receiverId = req.body.receiverId;

  try {
    const conv1 = await Conversation.find({
      members: [req.body.senderId, req.body.receiverId],
    });
    conv1.length > 0 && res.status(201).json();

    const conv2 = await Conversation.find({
      members: [req.body.receiverId, req.body.senderId],
    });
    conv2.length > 0 && res.status(201).json();

    const newConversation = new Conversation({
      members: [senderId, receiverId],
    });
    if (conv1.length === 0 && conv2.length === 0) {
      const savedConversation = await newConversation.save();
      res.status(200).json(savedConversation);
    }
  } catch (err) {
    res.status(500).json(err);
  }
});

//get conv of a user

router.get("/:userId", async (req, res) => {
  try {
    const conversation = await Conversation.find({
      members: { $in: [req.params.userId] },
    });
    res.status(200).json(conversation);
  } catch (err) {
    res.status(500).json(err);
  }
});

// get conv includes two userId

router.get("/find/:firstUserId/:secondUserId", async (req, res) => {
  try {
    const conversation = await Conversation.findOne({
      members: { $all: [req.params.firstUserId, req.params.secondUserId] },
    });
    res.status(200).json(conversation);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
