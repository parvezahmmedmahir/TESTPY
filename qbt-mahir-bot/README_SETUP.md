# QBT X-MAHIR BOT PRO V3 - Setup Guide

## System Check Complete ✅

All files have been checked and the system is ready to run!

## What's in this project:

1. **Trading Signal Web App** (Flask + HTML/CSS/JS)
   - Real-time binary options trading signals
   - 5 trading strategies with 80-92% win rates
   - Live TradingView charts
   - Signal history tracking
   - Auto-trading mode

2. **qBittorrent Bot** (Python)
   - Automatic torrent management
   - Located in `app.py/qbt-mahir-bot/`

## How to Run the Trading Signal Server:

### Option 1: Double-click the batch file (Easiest)
```
Double-click: START_SERVER.bat
```

### Option 2: Command Line
```cmd
python server.py
```

### Option 3: Using Flask CLI
```cmd
flask --app server run --host 0.0.0.0 --port 5000
```

## Access the Application:

Once the server is running, open your web browser and go to:
```
http://localhost:5000
```

## Features Available:

- **5 Trading Strategies:**
  - X-MAHIR ULTIMATE (85% win rate)
  - QUANTUM PRECISION (82% win rate)
  - NEURAL MATRIX (80% win rate)
  - FUSION CORE (83% win rate)
  - SURE SHOT PRO (92% win rate)

- **Trading Options:**
  - Multiple currency pairs (EURUSD, GBPUSD, etc.)
  - Trade amounts: $1, $5, $10, $25
  - Multiple timeframes (M1, M5, M15, M30, H1)
  - Auto-trading mode (signals every 2 minutes)
  - Sure Shot Mode for maximum accuracy

- **Live Features:**
  - Real-time TradingView charts
  - Signal history with P/L tracking
  - Win rate statistics
  - Profit/Loss monitoring

## Requirements:

All dependencies are installed:
- ✅ Python 3.14.0
- ✅ Flask 2.3.3
- ✅ Werkzeug 2.3.7
- ✅ Jinja2 3.1.2

## File Structure:

```
qbt-mahir-bot/
├── server.py              # Main Flask application
├── START_SERVER.bat       # Easy server startup
├── requirements.txt       # Python dependencies
├── templates/
│   └── index.html        # Web interface
├── static/
│   └── style.css         # Styling
└── app.py/
    └── qbt-mahir-bot/    # Torrent bot (separate)
```

## Troubleshooting:

If the server doesn't start:
1. Make sure Python is installed: `python --version`
2. Install dependencies: `pip install -r requirements.txt`
3. Check if port 5000 is available
4. Try running with: `python server.py`

## Notes:

⚠️ **Risk Disclaimer**: This tool is for educational purposes only. Trading binary options involves significant risk. Only trade with money you can afford to lose.

📱 **Mobile Support**: The interface is fully responsive and works on mobile devices.

🔄 **Auto Mode**: Generates signals automatically every 2 minutes when enabled.

🎯 **Sure Shot Mode**: Activates the highest accuracy strategy (92% win rate).

## Support:

For updates and support, join the Telegram channel:
📲 @MAHIR_SIGNAL_ROBO

---

Made with ❤️ by MAHIR
"Trade Smart, Win Big" 🚀
