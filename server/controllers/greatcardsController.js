import axios from 'axios';
import Card from '../models/Card.js';
import Bank from '../models/Bank.js';

const BASE_URL = 'https://uat-platform.bankkaro.com';
const X_API_KEY = '094c4e8783a8b9d08ba333b43e4bdc592f7ce056e755838123af913d75e6d2d7'; // Updated per user request

const getToken = async () => {
  const res = await axios.post(`${BASE_URL}/partner/token`, {
    'x-api-key': X_API_KEY
  });
  return res.data.data.jwttoken;
};

// 🔥 1. MAIN UPDATE - ALL APIs
export const updateGreatCardsData = async (req, res, next) => {
  try {
    console.log('🔥 Starting Great.Cards ALL APIs Sync...');
    const token = await getToken();

    let stats = { banks: 0, cards: 0, popular: 0 };

    // API 1: Health Check
    await axios.get(`${BASE_URL}/partner/health`, {
      headers: { 'partner-token': token }
    });
    console.log('✅ API 1: Health OK');

    // API 2: BANKS - init-bundle
    const initRes = await axios.get(`${BASE_URL}/partner/cardgenius/init-bundle`, {
      headers: { 'partner-token': token }
    });
    for (let bank of initRes.data?.data?.bank_data || []) {
      await Bank.findOneAndUpdate(
        { greatcards_id: bank.id },
        {
          name: bank.name,
          logo: bank.logo || '',
          greatcards_id: bank.id
        },
        { upsert: true }
      );
      stats.banks++;
    }
    console.log(`✅ API 2: ${stats.banks} Banks Synced`);

    // API 3: POPULAR CARDS
    try {
      const popularRes = await axios.get(`${BASE_URL}/partner/cardgenius/popular-cards`, {
        headers: { 'partner-token': token }
      });
      stats.popular = popularRes.data?.data?.length || 0;
      console.log(`✅ API 3: ${stats.popular} Popular Cards Detected`);
    } catch (popErr) {
      console.log('⚠️ API 3: Popular Cards Failed (Skipping non-critical)');
    }

    // API 4: ALL CARDS (GET)
    const cardsGetRes = await axios.get(`${BASE_URL}/partner/cardgenius/cards`, {
      headers: { 'partner-token': token }
    });

    // 🔥 UPDATE CARDS DATABASE using ONLY GET request data
    const allCardsData = cardsGetRes.data?.data || [];
    let updatedCount = 0;

    for (let apiCard of allCardsData) {
      // Validate card object
      if (!apiCard || !apiCard.id) continue;

      // await Card.findOneAndUpdate(
      //   { greatcards_id: apiCard.id },
      //   {
      //     greatcards_id: apiCard.id,
      //     title: apiCard.name || apiCard.title || 'Unknown Card',
      //     slug: apiCard.seo_card_alias || apiCard.alias || `card-${apiCard.id}`,
      //     bank: apiCard.bank_name || 'Unknown Bank',
      //     image: apiCard.image || '',
      //     fees: apiCard.annual_fee_text || '',
      //     annual_fee_text: apiCard.annual_fee_text,
      //     description: apiCard.description || apiCard.short_description || '',
      //     last_updated: new Date()
      //   },
      //   { upsert: true }
      // );



      await Card.findOneAndUpdate(
  { greatcards_id: apiCard.id },
  {
    greatcards_id: apiCard.id,

    title: apiCard.name || 'Unknown Card',
    slug: apiCard.seo_card_alias || `card-${apiCard.id}`,
    bank: apiCard.bank_name || 'Unknown Bank',
    image: apiCard.image || '',
    description: apiCard.description || '',

    nick_name: apiCard.nick_name,
    product_type: apiCard.product_type,
    card_type: apiCard.card_type,
    rating: apiCard.rating,
    user_rating_count: apiCard.user_rating_count,
    bank_id: apiCard.bank_id,

    commission: apiCard.commission,
    commission_type: apiCard.commission_type,
    bk_commission: apiCard.bk_commission,

    card_alias: apiCard.card_alias,
    card_bg_image: apiCard.card_bg_image,
    card_bg_gradient: apiCard.card_bg_gradient,

    min_age: apiCard.min_age,
    max_age: apiCard.max_age,

    income: apiCard.income,
    income_salaried: apiCard.income_salaried,
    income_self_emp: apiCard.income_self_emp,

    joining_fee_text: apiCard.joining_fee_text,
    annual_fee_text: apiCard.annual_fee_text,
    annual_fee_waiver: apiCard.annual_fee_waiver,

    reward_conversion_rate: apiCard.reward_conversion_rate,
    redemption_catalogue: apiCard.redemption_catalogue,

    exclusion_earnings: apiCard.exclusion_earnings,
    exclusion_spends: apiCard.exclusion_spends,

    network_url: apiCard.network_url,
    employment_type: apiCard.employment_type,

    tnc: apiCard.tnc,

    meta_title: apiCard.meta_title,
    meta_description: apiCard.meta_description,

    seo_blog: apiCard.seo_blog,

    status: apiCard.status,
    invite_only: apiCard.invite_only,
    commissionable: apiCard.commissionable,
    sourceable: apiCard.sourceable,
    redirectionFlag: apiCard.redirectionFlag,

    product_usps: apiCard.product_usps || [],
    faqs: apiCard.faqs || [],
  //  tags: apiCard.tags || [],

  tags: Array.isArray(apiCard.tags)
  ? apiCard.tags.map(t => t.seo_alias)
  : [],

    raw_api_data: apiCard,

    last_updated: new Date()
  },
  { upsert: true, new: true }
);


      updatedCount++;
    }

    stats.cards = updatedCount;
    console.log(`✅ TOTAL: ${stats.cards} Cards + ${stats.banks} Banks Successfully Saved`);

    res.json({
      success: true,
      message: `SUCCESS: ${stats.cards} Cards + ${stats.banks} Banks Updated!`,
      stats
    });

  } catch (error) {
    console.error('🚨 GreatCards ERROR:', error.response?.data || error.message);
    res.status(500).json({ success: false, error: 'Failed to update Data from GreatCards API', details: error.message });
  }
};

// 🔥 2. Single Card by Alias
export const getCardByAlias = async (req, res, next) => {
  try {
    const token = await getToken();
    const { alias } = req.params;

    const apiRes = await axios.get(`${BASE_URL}/partner/cardgenius/cards/${alias}`, {
      headers: { 'partner-token': token }
    });

    res.json(apiRes.data);
  } catch (error) {
    console.error('getCardByAlias ERROR:', error.response?.data || error.message);
    next(error);
  }
};

// 🔥 3. Calculate Rewards
export const calculateRewards = async (req, res, next) => {
  try {
    const token = await getToken();
    const calcRes = await axios.post(`${BASE_URL}/partner/cardgenius/calculate`, req.body, {
      headers: {
        'partner-token': token,
        'Content-Type': 'application/json'
      }
    });
    res.json(calcRes.data);
  } catch (error) {
    console.error('calculateRewards ERROR:', error.response?.data || error.message);
    next(error);
  }
};

// 🔥 4. Get GreatCards Only
export const getGreatCards = async (req, res, next) => {
  try {
    // Safe body check
    if (!req.body) req.body = {};

    const cards = await Card.find({ greatcards_id: { $exists: true } })
      .populate('category', 'name')
      .sort({ last_updated: -1 })
      .limit(50);

    const banks = await Bank.countDocuments({ greatcards_id: { $exists: true } });

    res.json({
      success: true,
      cards,
      stats: { banks, total: cards.length }
    });
  } catch (error) {
    console.error('Get GreatCards ERROR:', error);
    res.status(500).json({ error: error.message });
  }
};
