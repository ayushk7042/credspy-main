import cron from "node-cron";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

// Run daily at 12:00 AM IST (which is 18:30 UTC. node-cron runs in local timezone by default if timezone option is provided, or we can just specify the timezone)
cron.schedule("0 0 * * *", async () => {
    console.log("⏰ Running Daily Great.Cards Sync Cron Job...");
    try {
        // We can call our own local API endpoint to trigger the update
        const PORT = process.env.PORT || 5000;
        const response = await axios.post(`http://localhost:${PORT}/api/auth/greatcards/update`);
        console.log("✅ Daily Sync Completed:", response.data?.message || "Success");
    } catch (error) {
        console.error("🚨 Daily Sync Failed:", error.response?.data || error.message);
    }
}, {
    scheduled: true,
    timezone: "Asia/Kolkata"
});

console.log("🕰️ Daily sync cron job initialized (runs at 12 AM IST)");
