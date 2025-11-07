# 🚀 QBT X-MAHIR BOT V3 - OrderFlow Chart Guide

## ✅ NEW FEATURE: Automatic Rejection Detection!

Your system now has a **professional OrderFlow Chart** that automatically detects and marks rejections!

---

## 🎯 What You'll See:

### **Automatic Rejection Markers:**

1. **🟢 GREEN ARROW UP (Seller Rejection)**
   - Appears when sellers get rejected at the LOW
   - Long lower wick (60%+ of candle range)
   - Small body (less than 30% of range)
   - Strong buying volume at the low
   - **Signal: BUY / CALL**

2. **🔴 RED ARROW DOWN (Buyer Rejection)**
   - Appears when buyers get rejected at the HIGH
   - Long upper wick (60%+ of candle range)
   - Small body (less than 30% of range)
   - Strong selling volume at the high
   - **Signal: SELL / PUT**

### **Volume Display:**
- **Green boxes** = Buying pressure (Ask > Bid)
- **Red boxes** = Selling pressure (Bid > Ask)
- Numbers show volume strength

### **Delta Values:**
- **Positive (Green)** = More buying than selling
- **Negative (Red)** = More selling than buying

---

## 🚀 How to Open:

### **Option 1: Double-click (Easiest)**
```
Double-click: OPEN_ORDERFLOW_CHART.bat
```

### **Option 2: Direct**
```
Double-click: orderflow_chart.html
```

---

## 📊 How It Works:

### **Seller Rejection Detection (BUY Signal):**
1. System analyzes each completed candle
2. Checks if lower wick is > 60% of total range
3. Verifies body is < 30% of range (small body)
4. Calculates net buying volume at the low
5. If buying volume > 50, marks with 🟢 GREEN ARROW
6. Shows volume strength in the marker

### **Buyer Rejection Detection (SELL Signal):**
1. System analyzes each completed candle
2. Checks if upper wick is > 60% of total range
3. Verifies body is < 30% of range (small body)
4. Calculates net selling volume at the high
5. If selling volume > 50, marks with 🔴 RED ARROW
6. Shows volume strength in the marker

---

## 📈 Statistics Panel:

The chart shows real-time stats:
- **Total Candles**: Number of completed candles
- **Seller Rejections**: Count of BUY signals (green)
- **Buyer Rejections**: Count of SELL signals (red)
- **Current Delta**: Live delta value

---

## 🎮 How to Use for Trading:

### **Step 1: Watch for Markers**
- Wait for 🟢 GREEN ARROW (Seller Rejection) → Consider CALL
- Wait for 🔴 RED ARROW (Buyer Rejection) → Consider PUT

### **Step 2: Check Volume**
- Marker shows volume strength (e.g., "🟢 BUY (150)")
- Higher volume = stronger signal
- Look for volume > 100 for best signals

### **Step 3: Confirm with Delta**
- For BUY signals: Check if delta is turning positive
- For SELL signals: Check if delta is turning negative

### **Step 4: Execute Trade**
- Enter trade immediately after marker appears
- Use 1-minute expiry for M1 timeframe
- Set trade amount based on your risk management

---

## 💡 Pro Tips:

1. **Wait for Candle Close**
   - Rejections are detected AFTER candle completes
   - Don't trade mid-candle

2. **Volume Confirmation**
   - Stronger volume = more reliable signal
   - Look for volume > 100 for high confidence

3. **Multiple Rejections**
   - If same level gets rejected multiple times
   - That's a strong support/resistance level

4. **Combine with Other Signals**
   - Use with your trading signal generator
   - Double confirmation = higher win rate

5. **Watch the Delta**
   - Positive delta + Seller Rejection = Strong BUY
   - Negative delta + Buyer Rejection = Strong SELL

---

## 🔍 Understanding the Chart:

### **Candles:**
- **Green candle** = Price closed higher than open
- **Red candle** = Price closed lower than open
- **Wicks** = Price rejection areas

### **Volume Levels:**
- Each price level shows bid×ask volume
- Color intensity = volume strength
- Green = more buying
- Red = more selling

### **Rejection Patterns:**

**Seller Rejection (Hammer):**
```
     |  ← Small body
     |
     |
     |
     |  ← Long lower wick
    🟢  ← GREEN MARKER (BUY)
```

**Buyer Rejection (Shooting Star):**
```
    🔴  ← RED MARKER (SELL)
     |  ← Long upper wick
     |
     |
     |
     |  ← Small body
```

---

## ⚙️ Technical Details:

**Data Generation:**
- Tick interval: 150ms
- Candle timeframe: 1 minute (60 seconds)
- ~400 ticks per candle
- Base volume: 30 per tick

**Rejection Criteria:**
- Wick must be > 60% of total range
- Body must be < 30% of total range
- Volume at rejection point > 50

**Volume Calculation:**
- Net buying = Ask volume - Bid volume
- Net selling = Bid volume - Ask volume
- Aggregated at price levels

---

## 🆘 Troubleshooting:

### **No markers appearing?**
- Wait at least 2-3 minutes for candles to complete
- Rejections are detected after candle closes
- Check console (F12) for detection messages

### **Chart not loading?**
- Refresh the page
- Check internet connection (for chart library)
- Try a different browser

### **Markers not visible?**
- Zoom out on the chart
- Scroll to see earlier candles
- Check statistics panel for counts

---

## 📞 Support:

**Telegram:** @MAHIR_SIGNAL_ROBO

---

## 🎉 Quick Start:

1. **Open** `OPEN_ORDERFLOW_CHART.bat`
2. **Wait** 60 seconds for first candle
3. **Watch** for 🟢 GREEN or 🔴 RED markers
4. **Trade** based on rejection signals
5. **Profit!** 💰

---

**Made with ❤️ by MAHIR**

"Trade Smart, Win Big" 🚀

---

## 📝 Example Trading Scenario:

**Time: 10:15:00**
- Candle completes
- System detects long lower wick (65% of range)
- Small body (25% of range)
- Buying volume at low = 180
- **🟢 GREEN ARROW appears with "BUY (180)"**
- **Action: Enter CALL option for 1 minute**
- **Result: Price bounces up from rejection → WIN!**

---

**The OrderFlow Chart is now fully integrated and ready to use!** 📊✨
