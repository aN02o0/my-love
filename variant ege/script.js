const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');

let width, height, centerX, centerY, heartSize;
let progress = 0;
let animationFrameId;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    centerX = width / 2;
    centerY = height / 2;
    heartSize = Math.min(width, height) * 0.8;
}

function heartPoint(t) {
    const s = Math.sin(t);
    const x = 16 * s * s * s;
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) - 6;
    const scale = heartSize / 32;
    return { x: centerX + x * scale, y: centerY + y * scale };
}

function drawHeart() {
    ctx.clearRect(0, 0, width, height);
    
    // Рисуем сердечко постепенно
    const totalSegments = 500;
    const endSegment = Math.floor(totalSegments * progress);
    
    ctx.beginPath();
    for (let i = 0; i <= endSegment; i++) {
        const t = (i / totalSegments) * Math.PI * 2;
        const pt = heartPoint(t);
        if (i === 0) {
            ctx.moveTo(pt.x, pt.y);
        } else {
            ctx.lineTo(pt.x, pt.y);
        }
    }
    
    // Стиль линии
    ctx.strokeStyle = '#ff1493';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = '#ff69b4';
    ctx.shadowBlur = 20;
    ctx.stroke();
    
    // Светящаяся точка на конце
    if (progress > 0) {
        const tipT = progress * Math.PI * 2;
        const tip = heartPoint(tipT);
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.shadowBlur = 25;
        ctx.fill();
    }
    
    ctx.shadowBlur = 0;
    
    // Обновляем прогресс
    progress += 0.002;
    if (progress > 1) {
        progress = 0; // Сбрасываем для повторной анимации
    }
    
    animationFrameId = requestAnimationFrame(drawHeart);
}

window.addEventListener('resize', resize);
resize();
drawHeart();