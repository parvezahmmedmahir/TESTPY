// footprint-renderer.js - Renders the footprint chart using a custom series

class FootprintSeries {
    constructor() {
        this._renderer = new FootprintRenderer();
        this._priceScale = null;
    }

    priceScale() {
        return this._priceScale;
    }

    coordinateToPrice(coordinate) {
        if (!this._priceScale) return null;
        return this._priceScale.coordinateToPrice(coordinate);
    }

    priceToCoordinate(price) {
        if (!this._priceScale) return null;
        return this._priceScale.priceToCoordinate(price);
    }

    setData(data) {
        this._renderer.setData(data);
    }

    update(data) {
        this._renderer.update(data);
    }

    renderer() {
        return this._renderer;
    }

    attachPrimitive(primitive) {}
    detachPrimitive(primitive) {}

    updateAllViews() {
        this._renderer.updateAllViews();
    }
}

class FootprintRenderer {
    constructor() {
        this._data = [];
        this._options = null;
        this._ctx = null;
        this._priceScale = null;
        this._requestUpdate = null;
    }

    setData(data) {
        this._data = data;
        this._requestUpdateIfNeeded();
    }

    update(data) {
        const lastItem = this._data.length > 0 ? this._data[this._data.length - 1] : null;
        if (lastItem && lastItem.time === data.time) {
            this._data[this._data.length - 1] = data;
        } else {
            this._data.push(data);
        }
        this._requestUpdateIfNeeded();
    }

    updateAllViews() {
        this._requestUpdateIfNeeded();
    }

    _requestUpdateIfNeeded() {
        if (this._requestUpdate) {
            this._requestUpdate();
        }
    }

    draw(ctx, priceScale, timeScale, options, requestUpdate) {
        this._ctx = ctx;
        this._priceScale = priceScale;
        this._options = options;
        this._requestUpdate = requestUpdate;

        const visibleRange = timeScale.visibleLogicalRange();
        if (!visibleRange || this._data.length === 0) return;

        const bars = this._data.filter(bar => bar.time >= timeScale.coordinateToTime(visibleRange.from) && bar.time <= timeScale.coordinateToTime(visibleRange.to));

        bars.forEach(bar => {
            if (!bar || !bar.time || !bar.open || !bar.high || !bar.low || !bar.close) return;
            this._drawCandle(bar, timeScale);
            this._drawFootprint(bar, timeScale);
        });
    }

    _drawCandle(bar, timeScale) {
        const x = timeScale.timeToCoordinate(bar.time);
        if (x === null) return;

        const openY = this._priceScale.priceToCoordinate(bar.open);
        const closeY = this._priceScale.priceToCoordinate(bar.close);
        const highY = this._priceScale.priceToCoordinate(bar.high);
        const lowY = this._priceScale.priceToCoordinate(bar.low);
        const barWidth = timeScale.barSpacing();

        // Draw wick
        this._ctx.beginPath();
        this._ctx.strokeStyle = bar.close >= bar.open ? this._options.upColor : this._options.downColor;
        this._ctx.lineWidth = 1;
        this._ctx.moveTo(x, highY);
        this._ctx.lineTo(x, lowY);
        this._ctx.stroke();

        // Draw body
        this._ctx.beginPath();
        this._ctx.fillStyle = bar.close >= bar.open ? 'rgba(38, 166, 154, 0.2)' : 'rgba(239, 83, 80, 0.2)';
        this._ctx.fillRect(x - barWidth / 2, Math.min(openY, closeY), barWidth, Math.abs(openY - closeY));
    }

    _drawFootprint(bar, timeScale) {
        const x = timeScale.timeToCoordinate(bar.time);
        if (x === null) return;

        const barWidth = timeScale.barSpacing();
        if (barWidth < 15) return; // Allow smaller bars

        // Use larger, bold font for better visibility
        this._ctx.font = 'bold 11px Arial';
        this._ctx.textAlign = 'center';
        this._ctx.textBaseline = 'middle';

        let maxVolume = 0;
        if (bar.priceLevels) {
            for (const level in bar.priceLevels) {
                const volume = bar.priceLevels[level].bid + bar.priceLevels[level].ask;
                if (volume > maxVolume) maxVolume = volume;
            }
        }
        if (maxVolume === 0) return;

        // Draw price levels with volume
        for (const priceStr in bar.priceLevels) {
            const price = parseFloat(priceStr);
            const y = this._priceScale.priceToCoordinate(price);

            const { bid, ask } = bar.priceLevels[priceStr];
            const totalVolume = bid + ask;
            const alpha = Math.min(0.95, (totalVolume / maxVolume) * 0.8 + 0.3); // Ensure visibility

            // Draw background box with imbalance color
            if (bid > ask * 1.3) { // Bid imbalance (Selling pressure)
                this._ctx.fillStyle = `rgba(239, 83, 80, ${alpha})`;
            } else if (ask > bid * 1.3) { // Ask imbalance (Buying pressure)
                this._ctx.fillStyle = `rgba(38, 166, 154, ${alpha})`;
            } else {
                this._ctx.fillStyle = `rgba(100, 100, 120, ${alpha * 0.7})`; // Neutral
            }
            
            // Draw box
            const boxHeight = 14;
            this._ctx.fillRect(x - barWidth / 2 + 2, y - boxHeight / 2, barWidth - 4, boxHeight);
            
            // Draw border for better visibility
            this._ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
            this._ctx.lineWidth = 0.5;
            this._ctx.strokeRect(x - barWidth / 2 + 2, y - boxHeight / 2, barWidth - 4, boxHeight);

            // Draw volume text
            if (barWidth > 30) {
                this._ctx.fillStyle = '#FFFFFF';
                this._ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
                this._ctx.shadowBlur = 3;
                const text = `${Math.round(bid)}×${Math.round(ask)}`;
                this._ctx.fillText(text, x, y);
                this._ctx.shadowBlur = 0;
            }
        }

        // Draw delta at the bottom with larger font and background
        const deltaY = this._priceScale.priceToCoordinate(bar.low) + 25;
        
        // Draw delta background
        const deltaText = `Δ ${bar.delta > 0 ? '+' : ''}${Math.round(bar.delta)}`;
        this._ctx.font = 'bold 13px Arial';
        const textWidth = this._ctx.measureText(deltaText).width;
        
        this._ctx.fillStyle = bar.delta >= 0 ? 'rgba(38, 166, 154, 0.8)' : 'rgba(239, 83, 80, 0.8)';
        this._ctx.fillRect(x - textWidth / 2 - 4, deltaY - 8, textWidth + 8, 16);
        
        // Draw delta border
        this._ctx.strokeStyle = bar.delta >= 0 ? '#26a69a' : '#ef5350';
        this._ctx.lineWidth = 1.5;
        this._ctx.strokeRect(x - textWidth / 2 - 4, deltaY - 8, textWidth + 8, 16);
        
        // Draw delta text
        this._ctx.fillStyle = '#FFFFFF';
        this._ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
        this._ctx.shadowBlur = 2;
        this._ctx.fillText(deltaText, x, deltaY);
        this._ctx.shadowBlur = 0;
    }
}
