// data.js - Simulates a real-time forex data feed for the footprint chart

let lastPrice = 1.0752;
const baseVolume = 25; // Increased base volume for better visibility
let trend = 0; // -1 for downtrend, 0 for ranging, 1 for uptrend
let trendCounter = 0;

function generateRandomTick() {
    // Change trend occasionally
    trendCounter++;
    if (trendCounter > 50) {
        trend = Math.random() > 0.5 ? (Math.random() > 0.5 ? 1 : -1) : 0;
        trendCounter = 0;
    }
    
    // Simulate a price change with trend bias
    let direction;
    if (trend === 1) {
        direction = Math.random() > 0.3 ? 1 : -1; // 70% up
    } else if (trend === -1) {
        direction = Math.random() > 0.3 ? -1 : 1; // 70% down
    } else {
        direction = Math.random() > 0.5 ? 1 : -1; // 50/50
    }
    
    const priceChange = (Math.random() * 0.00015 + 0.00005) * direction;
    lastPrice += priceChange;
    
    // Keep price in reasonable range
    if (lastPrice > 1.0850) lastPrice = 1.0850;
    if (lastPrice < 1.0650) lastPrice = 1.0650;

    // Simulate bid/ask volume with more variation
    const volumeMultiplier = 0.5 + Math.random() * 1.5; // 0.5x to 2x
    let bidVolume, askVolume;
    
    if (direction === 1) {
        // Price going up - more ask (buy) volume
        askVolume = Math.round(baseVolume * volumeMultiplier * (1.2 + Math.random() * 0.8));
        bidVolume = Math.round(baseVolume * volumeMultiplier * (0.3 + Math.random() * 0.5));
    } else {
        // Price going down - more bid (sell) volume
        bidVolume = Math.round(baseVolume * volumeMultiplier * (1.2 + Math.random() * 0.8));
        askVolume = Math.round(baseVolume * volumeMultiplier * (0.3 + Math.random() * 0.5));
    }
    
    // Occasionally create volume spikes (imbalances)
    if (Math.random() > 0.9) {
        if (Math.random() > 0.5) {
            askVolume *= 2.5; // Strong buying
        } else {
            bidVolume *= 2.5; // Strong selling
        }
    }

    return {
        price: lastPrice,
        bidVolume: bidVolume,
        askVolume: askVolume,
        timestamp: new Date().getTime()
    };
}

function startDataSimulator(callback, interval = 150) {
    // This function will call the callback with a new random tick
    // at the specified interval, simulating a real-time data feed.
    console.log('📊 Starting footprint data simulator...');
    console.log('🔄 Generating ticks every', interval, 'ms');
    
    setInterval(() => {
        const tick = generateRandomTick();
        callback(tick);
    }, interval);
}