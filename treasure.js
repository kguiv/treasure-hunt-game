// 模拟宝藏地图API
class TreasureMap {
    static getInitialClue() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve("在古老的图书馆里找到了第一个线索...");
            }, 1000);
        });
    }

    static decodeAncientScript(clue) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (!clue) {
                    reject("没有线索可以解码!");
                }
                resolve("解码成功!宝藏在一座古老的神庙中...");
            }, 1500);
        });
    }

    static searchTemple(location) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const random = Math.random();
                if (random < 0.5) {
                    reject("糟糕!遇到了神庙守卫!");
                }
                resolve("找到了一个神秘的箱子...");
            }, 2000);
        });
    }

    static openTreasureBox() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve("恭喜!你找到了传说中的宝藏!");
            }, 1000);
        });
    }

    // 新增寻宝情节
    static findMapFragment() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve("在古书堆中发现了一张地图碎片...");
            }, 1200);
        });
    }

    static solvePuzzle() {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const success = Math.random() > 0.3;
                if (success) {
                    resolve("成功解开了古老谜题!获得了关键线索...");
                } else {
                    reject("谜题太难了，需要更多时间思考...");
                }
            }, 1800);
        });
    }
}

// 动画管理器
class AnimationManager {
    constructor() {
        this.stepCount = 0;
        this.totalSteps = 6;
    }

    updateAnimation(step, message, isSuccess = true) {
        this.stepCount++;
        this.updateProgressBar();
        this.addStepMessage(step, message, isSuccess);
        this.moveCharacter();
        this.highlightLandmark(this.stepCount);
    }

    updateProgressBar() {
        const progress = (this.stepCount / this.totalSteps) * 100;
        document.getElementById('progress').style.width = `${progress}%`;
    }

    addStepMessage(step, message, isSuccess) {
        const stepsContainer = document.getElementById('steps-container');
        const stepElement = document.createElement('div');
        stepElement.className = `step ${isSuccess ? 'success' : 'error'}`;
        
        const stepNumber = this.stepCount;
        stepElement.innerHTML = `
            <span class="step-number">${stepNumber}</span>
            <strong>${step}:</strong> ${message}
            ${isSuccess ? '✅' : '❌'}
        `;
        
        stepsContainer.appendChild(stepElement);
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
    }

    moveCharacter() {
        const adventurer = document.getElementById('adventurer');
        const mapWidth = document.querySelector('.treasure-map').offsetWidth;
        const newLeft = (mapWidth - 40) * (this.stepCount / this.totalSteps) + 20;
        adventurer.style.left = `${Math.min(newLeft, mapWidth - 40)}px`;
    }

    highlightLandmark(stepNumber) {
        const landmarks = ['library', 'puzzle', 'temple', 'treasure'];
        if (stepNumber <= landmarks.length) {
            const landmark = document.getElementById(landmarks[stepNumber - 1]);
            if (landmark) {
                landmark.classList.add('active');
                setTimeout(() => {
                    landmark.classList.remove('active');
                }, 1000);
            }
        }
    }

    reset() {
        this.stepCount = 0;
        document.getElementById('progress').style.width = '0%';
        document.getElementById('adventurer').style.left = '20px';
        document.getElementById('steps-container').innerHTML = '';
        document.getElementById('result').textContent = '';
    }
}

// 创建动画管理器实例
const animationManager = new AnimationManager();

// 使用async/await重写寻宝过程
async function findTreasureWithAsyncAwait() {
    try {
        // 新增情节：寻找地图碎片
        const fragment = await TreasureMap.findMapFragment();
        animationManager.updateAnimation("寻找地图碎片", fragment);
        
        // 获取初始线索
        const clue = await TreasureMap.getInitialClue();
        animationManager.updateAnimation("获取线索", clue);
        
        // 新增情节：解开谜题
        const puzzleResult = await TreasureMap.solvePuzzle();
        animationManager.updateAnimation("解开谜题", puzzleResult);
        
        // 解码古代文字
        const location = await TreasureMap.decodeAncientScript(clue);
        animationManager.updateAnimation("解码文字", location);
        
        // 搜索神庙
        const box = await TreasureMap.searchTemple(location);
        animationManager.updateAnimation("搜索神庙", box);
        
        // 打开宝箱
        const treasure = await TreasureMap.openTreasureBox();
        animationManager.updateAnimation("打开宝箱", treasure);
        
        document.getElementById('result').textContent = "🎉 寻宝成功! 获得了传说中的宝藏! 🎉";
        return "寻宝成功!";
    } catch (error) {
        animationManager.updateAnimation("遇到问题", `任务失败: ${error}`, false);
        document.getElementById('result').textContent = "😞 寻宝失败! 下次再试试吧!";
        return "寻宝失败!";
    }
}

// 页面初始化
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('start-btn').addEventListener('click', async () => {
        const startBtn = document.getElementById('start-btn');
        startBtn.disabled = true;
        
        await findTreasureWithAsyncAwait();
        
        startBtn.disabled = false;
    });

    document.getElementById('reset-btn').addEventListener('click', () => {
        animationManager.reset();
    });
});