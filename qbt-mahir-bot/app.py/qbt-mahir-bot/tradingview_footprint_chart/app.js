// app.js - Logic for the TradingView Footprint Chart

// Footprint chart data structure
let footprintData = {}; // Stores data for each 1-minute candle
let currentCandleTime = null;

// --- Self-contained helper functions to prevent scope errors ---
function get(id) {
    const element = document.getElementById(id);
    return element ? element.value : null;
}

function display(id, msg) {
    const element = document.getElementById(id);
    if (element) {
        element.innerHTML = msg;
    } else {
        console.error(`Element with id "${id}" not found for display.`);
    }
}

function log(msg) {
    const logBox = document.getElementById("log");
    if (logBox) {
        const timestamp = new Date().toLocaleTimeString();
        logBox.innerHTML += `
[${timestamp}] ${msg}`;
        logBox.scrollTop = logBox.scrollHeight;
    } else {
        console.error("Log box not found.");
    }
}


document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Initializing Footprint Chart Application...');
    
    // --- Footprint Chart Initialization ---
    const footprintChartContainer = document.getElementById('footprint-chart-container');
    if (footprintChartContainer) {
        console.log('✅ Footprint chart container found');
        console.log('📐 Container size:', footprintChartContainer.clientWidth, 'x', footprintChartContainer.clientHeight);
        
        const footprintChart = LightweightCharts.createChart(footprintChartContainer, {
            width: footprintChartContainer.clientWidth,
            height: footprintChartContainer.clientHeight,
            layout: {
                backgroundColor: '#1e222d',
                textColor: '#d1d4dc',
            },
            grid: {
                vertLines: {
                    color: '#2a2e39',
                    style: 1,
                },
                horzLines: {
                    color: '#2a2e39',
                    style: 1,
                },
            },
            crosshair: {
                mode: LightweightCharts.CrosshairMode.Normal,
                vertLine: {
                    color: '#00f0ff',
                    width: 1,
                    style: 3,
                },
                horzLine: {
                    color: '#00f0ff',
                    width: 1,
                    style: 3,
                },
            },
            timeScale: {
                timeVisible: true,
                secondsVisible: true,
                borderColor: '#2a2e39',
            },
            rightPriceScale: {
                borderColor: '#2a2e39',
            },
        });

        console.log('📊 Creating footprint series...');
        const footprintSeries = footprintChart.addCustomSeries(new FootprintSeries(), {
            upColor: '#26a69a',
            downColor: '#ef5350',
        });

        console.log("✅ Footprint chart created successfully!");
        console.log("🔄 Starting real-time data simulator...");

        let tickCount = 0;
        // Start the data simulator
        startDataSimulator((tick) => {
            tickCount++;
            if (tickCount % 20 === 0) {
                console.log(`📈 Processed ${tickCount} ticks - Price: ${tick.price.toFixed(5)}, Bid: ${tick.bidVolume}, Ask: ${tick.askVolume}`);
            }
            processTickData(tick, footprintSeries);
        });

        // Handle resizing
        new ResizeObserver(entries => {
            if (entries.length === 0 || !entries[0].target || entries[0].target.clientWidth === 0 || entries[0].target.clientHeight === 0) {
                return;
            }
            const newWidth = entries[0].target.clientWidth;
            const newHeight = entries[0].target.clientHeight;
            footprintChart.applyOptions({ width: newWidth, height: newHeight });
            console.log('📐 Chart resized to:', newWidth, 'x', newHeight);
        }).observe(footprintChartContainer);

        // Fit content after initial data
        setTimeout(() => {
            footprintChart.timeScale().fitContent();
            console.log('✅ Chart content fitted');
        }, 2000);

    } else {
        console.error("❌ Footprint chart container not found! Check HTML element ID.");
    }
});

function processTickData(tick, series) {
    const timeInSeconds = Math.floor(tick.timestamp / 1000);
    const candleTime = timeInSeconds - (timeInSeconds % 60); // 1-minute candle time
    const price = parseFloat(tick.price);

    if (!currentCandleTime || candleTime > currentCandleTime) {
        // Finalize the previous candle before starting a new one
        if (currentCandleTime && footprintData[currentCandleTime]) {
            console.log(`📊 Candle completed at ${new Date(currentCandleTime * 1000).toLocaleTimeString()}`);
            console.log(`   Price: O:${footprintData[currentCandleTime].open.toFixed(5)} H:${footprintData[currentCandleTime].high.toFixed(5)} L:${footprintData[currentCandleTime].low.toFixed(5)} C:${footprintData[currentCandleTime].close.toFixed(5)}`);
            console.log(`   Volume: Bid:${Math.round(footprintData[currentCandleTime].totalBidVolume)} Ask:${Math.round(footprintData[currentCandleTime].totalAskVolume)} Delta:${Math.round(footprintData[currentCandleTime].delta)}`);
            detectRejection(footprintData[currentCandleTime]);
        }

        currentCandleTime = candleTime;
        footprintData[currentCandleTime] = {
            time: currentCandleTime,
            open: price,
            high: price,
            low: price,
            close: price,
            totalBidVolume: 0,
            totalAskVolume: 0,
            delta: 0,
            priceLevels: {}
        };
        console.log(`🕐 New candle started at ${new Date(currentCandleTime * 1000).toLocaleTimeString()}`);
    }

    const currentCandle = footprintData[currentCandleTime];

    // Update OHLC
    currentCandle.high = Math.max(currentCandle.high, price);
    currentCandle.low = Math.min(currentCandle.low, price);
    currentCandle.close = price;
    
    // Update volumes
    currentCandle.totalBidVolume += tick.bidVolume;
    currentCandle.totalAskVolume += tick.askVolume;
    currentCandle.delta = currentCandle.totalAskVolume - currentCandle.totalBidVolume;

    // Round price to create price levels (use 4 decimals for better grouping)
    const priceLevel = price.toFixed(4);
    if (!currentCandle.priceLevels[priceLevel]) {
        currentCandle.priceLevels[priceLevel] = { bid: 0, ask: 0 };
    }
    currentCandle.priceLevels[priceLevel].bid += tick.bidVolume;
    currentCandle.priceLevels[priceLevel].ask += tick.askVolume;

    // Update the series with current candle data
    series.update(currentCandle);
}

function detectRejection(candle) {
    const bodySize = Math.abs(candle.open - candle.close);
    const upperWick = candle.high - Math.max(candle.open, candle.close);
    const lowerWick = Math.min(candle.open, candle.close) - candle.low;
    const totalRange = candle.high - candle.low;

    if (totalRange === 0) return;

    // --- Seller Rejection (Hammer - Potential BUY) ---
    if (lowerWick > totalRange * 0.6 && bodySize < totalRange * 0.3) {
        let volumeAtLow = 0;
        for (const priceStr in candle.priceLevels) {
            if (parseFloat(priceStr) <= candle.low + lowerWick * 0.3) {
                volumeAtLow += candle.priceLevels[priceStr].ask - candle.priceLevels[priceStr].bid;
            }
        }

        if (volumeAtLow > 20) {
            const signalMsg = `🟢 BUY SIGNAL (Seller Rejection)\n` +
                              `━━━━━━━━━━━━━━━━━━━━━━\n` +
                              `Detected strong buying pressure at the low of the candle.`;
            display("output", signalMsg);
            log(`✅ Generated BUY signal for ${get('pair')} - Seller Rejection`);
        }
    }

    // --- Buyer Rejection (Shooting Star - Potential SELL) ---
    if (upperWick > totalRange * 0.6 && bodySize < totalRange * 0.3) {
        let volumeAtHigh = 0;
        for (const priceStr in candle.priceLevels) {
            if (parseFloat(priceStr) >= candle.high - upperWick * 0.3) {
                volumeAtHigh += candle.priceLevels[priceStr].ask - candle.priceLevels[priceStr].bid;
            }
        }

        if (volumeAtHigh < -20) {
            const signalMsg = `🔴 SELL SIGNAL (Buyer Rejection)\n` +
                              `━━━━━━━━━━━━━━━━━━━━━━\n` +
                              `Detected strong selling pressure at the high of the candle.`;
            display("output", signalMsg);
            log(`✅ Generated SELL signal for ${get('pair')} - Buyer Rejection`);
        }
    }
}
