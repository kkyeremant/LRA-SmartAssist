exports.chat = async (req, res) => {
    const { message } = req.body;

    res.json({
        success: true,
        reply: `You said: ${message}`
    });
};