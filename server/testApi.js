import axios from 'axios';

const BASE_URL = 'https://uat-platform.bankkaro.com';
const TOKEN_ID_USER = '094c4e8783a8b9d08ba333b43e4bdc592f7ce056e755838123af913d75e6d2d7';

async function testApi() {
    try {
        const res2 = await axios.post(`${BASE_URL}/partner/token`, {
            'x-api-key': TOKEN_ID_USER
        });

        if (res2.data?.data?.jwttoken) {
            const token = res2.data.data.jwttoken;
            console.log("Token Acquired");

            console.log("\nTesting POST cards...");
            const cardsPost = await axios.post(`${BASE_URL}/partner/cardgenius/cards`, {
                slug: "best-fuel-credit-card",
                banks_ids: [],
                card_networks: [],
                annualFees: "",
                credit_score: "",
                sort_by: "",
                free_cards: "",
                eligiblityPayload: {
                    pincode: "110001",
                    inhandIncome: "50000",
                    empStatus: "salaried"
                },
                cardGeniusPayload: {
                    tag_id: "1",
                    fuel: "100"
                }
            }, { headers: { 'partner-token': token } });
            console.log("POST Cards Type:", typeof cardsPost.data?.data);
            console.log("POST Cards Returns Array?", Array.isArray(cardsPost.data?.data));
            console.log("POST Cards sample:", JSON.stringify(cardsPost.data).substring(0, 500));
        }

    } catch (err) {
        console.log('New Key Tests Error:', err.response?.data || err.message);
    }
}

testApi();
