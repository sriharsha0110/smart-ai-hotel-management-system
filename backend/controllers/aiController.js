exports.chat = async (req, res) => {
    const { message } = req.body;

    let reply = "Sorry, I didn’t understand.";

    if (message.toLowerCase().includes("room")) {
        reply = "We have Deluxe and Standard rooms available.";
    } else if (message.toLowerCase().includes("price")) {
        reply = "Rooms start from ₹2000 per night.";
    } else if (message.toLowerCase().includes("book")) {
        reply = "You can book a room from the booking section.";
    }

    res.json({ reply });
};