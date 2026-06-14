export default async function handler(req, res) {
    try {
        const timestamp = Date.now();

        const response = await fetch(
            `https://giavanglive.com/api/scrape_haihong.php?t=${timestamp}`
        );

        const data = await response.json();

        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Cache-Control", "no-store");

        return res.status(200).json({
            requestTime: timestamp,
            ...data
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
