/* Tower of Hanoi — The 20-Minute Challenge!
   Application logic: i18n, Stack ADT, game state, timer,
   recursive solver, learning mode, rendering and interaction. */
// ============== I18N (EN / ZH) ==============
const I18N = {
    en: {
        'doc.title': 'Tower of Hanoi: The 20-Minute Challenge!',
        'start.title': '🏛️ Tower of Hanoi: The 20-Minute Challenge!',
        'start.subtitle': 'A classic puzzle teaching Stacks (LIFO), Recursion, and Algorithm Complexity.<br>Complete puzzles within the continuous 20-minute countdown!',
        'start.statLevels': 'Difficulty Levels',
        'start.statTime': 'Challenge Time',
        'start.statMoves': 'Minimal Moves',
        'start.selectDiff': 'Select Starting Difficulty:',
        'start.diff3': '3 Disks (7 moves)',
        'start.diff4': '4 Disks (15 moves)',
        'start.diff5': '5 Disks (31 moves)',
        'start.startBtn': '🚀 Start Challenge!',
        'start.learnBtn': '📚 Enter Learning Mode (No Timer)',
        'header.title': '🏛️ Tower of Hanoi Challenge',
        'header.subtitle': 'Master Stacks • Recursion • Complexity Analysis',
        'stats.moves': 'Moves',
        'stats.optimal': 'Optimal',
        'stats.hints': 'Hints Used',
        'stats.puzzles': 'Puzzles Done',
        'diff.label': 'Difficulty:',
        'diff.3': '3 Disks',
        'diff.4': '4 Disks',
        'diff.5': '5 Disks',
        'peg.A': 'Peg A (Source)',
        'peg.B': 'Peg B (Spare)',
        'peg.C': 'Peg C (Target)',
        'ctrl.undo': '↩️ Undo',
        'ctrl.hint': '💡 Hint',
        'ctrl.restart': '🔄 Restart',
        'ctrl.learn': '📖 Learning Mode',
        'ctrl.home': '🏠 Home',
        'learn.title': '📚 Step-by-Step Learning Mode',
        'learn.desc': 'Watch the optimal solution unfold! The timer continues running in the background.',
        'learn.prev': '⏮️ Previous',
        'learn.next': '⏭️ Next',
        'learn.autoplay': '▶️ Autoplay',
        'learn.autoplayPause': '⏸️ Pause',
        'learn.exit': '✖️ Exit',
        'theory.box': '<strong>💡 Theory:</strong> Each peg is a <span class="formula">Stack</span> (LIFO). The minimal number of moves is <span class="formula">2ⁿ − 1</span>, where n = number of disks. Recursive formula: <span class="formula">T(n) = 2T(n−1) + 1</span>, with base case <span class="formula">T(1) = 1</span>.',
        'side.log': '📜 Move History Log',
        'side.logEmpty': 'No moves yet. Click a peg to begin!',
        'side.hint': '💡 Hint / Next Move',
        'side.hintEmpty': 'Press "Hint" to see the optimal next move.',
        'side.state': '📊 Current Stack State',
        'side.stateLoading': 'Loading...',
        'side.rules': '📋 Rules',
        'side.rulesList': '<li>Only move the <strong>top disk</strong> from a peg</li><li>Only <strong>one disk</strong> at a time</li><li><strong>Larger disks</strong> cannot go on <strong>smaller ones</strong></li><li>Move all disks from <strong>Peg A</strong> to <strong>Peg C</strong></li>',
        'footer.text': 'Tower of Hanoi — Data Structures & Algorithms Assignment | Stacks • Recursion • Complexity',
        'modal.congrats': '🎉 Congratulations!',
        'modal.yourMoves': 'Your Moves',
        'modal.optimalMoves': 'Optimal Moves',
        'modal.efficiency': 'Efficiency',
        'modal.puzzles': 'Puzzles Done',
        'modal.continue': 'Continue',
        'modal.victoryTitle': '🎉 Puzzle Complete!',
        'modal.perfectTitle': '🏆 Perfect Solution!',
        'modal.msgPerfect': 'You achieved the mathematical optimal solution! Outstanding work!',
        'modal.msgGreat': 'Great job! Close to the optimal solution.',
        'modal.msgGood': 'Good progress! Try to optimize your moves next time.',
        'modal.nextChallenge': '⚡ Next Challenge (Continue Timer)',
        'modal.increaseDiff': '🔼 Increase Difficulty',
        'modal.close': '✕ Close',
        'modal.timeUpTitle': "⏰ Time's up!",
        'modal.timeUpMsg': "20-minute challenge has ended. Here's your final summary!",
        'modal.returnHome': '🏠 Return to Home',
        'toast.started': '🚀 Challenge started! 20 minutes on the clock.',
        'toast.diffSet': '🎯 Difficulty set to {n} disks ({m} optimal moves)',
        'toast.useLearningControls': '📚 Use Learning Mode controls to step through',
        'toast.timeUpGameOver': '⏰ Time is up! Game over.',
        'toast.sourceEmpty': '❌ Source peg contains no disks.',
        'toast.selectedPeg': '📍 Selected Peg {peg} — click destination.',
        'toast.deselected': 'Deselected.',
        'toast.illegalMove': '❌ Illegal move! Disk {d} (larger) cannot be placed on Disk {d2} (smaller).',
        'toast.moved': '✅ Moved Disk {d} from Peg {from} → Peg {to}',
        'toast.undoDisabled': '❌ Undo is disabled in Learning Mode.',
        'toast.nothingToUndo': '⚠️ Nothing to undo.',
        'toast.timeUp': '⏰ Time is up!',
        'toast.undid': '↩️ Undid: Disk {d} from Peg {to} → Peg {from}',
        'toast.learningAllSteps': '📚 In Learning Mode, all steps are shown automatically.',
        'toast.alreadySolved': '🎉 Puzzle already solved!',
        'toast.hintMove': '💡 Hint: Move Disk {d} from Peg {from} to Peg {to}',
        'toast.noHint': '💡 No hint available right now.',
        'toast.restarted': '🔄 Puzzle restarted. Timer continues.',
        'toast.nextPuzzle': '🚀 Next puzzle starting! Timer still running.',
        'toast.fiveMin': '⚠️ 5 minutes remaining!',
        'toast.oneMin': '🚨 ONLY 1 MINUTE REMAINING!',
        'toast.learnEntered': '📚 Learning Mode entered (no timer)',
        'toast.learnEnteredTimer': '📚 Learning Mode — Challenge timer continues in background!',
        'toast.exitedLearn': '📕 Exited Learning Mode.',
        'toast.allStepsComplete': '🎉 All steps complete!',
        'toast.atStepZero': '⚠️ Already at step 0.',
        'toast.stepDone': '📚 Step {n}: Move Disk {d} from Peg {from} → Peg {to}',
        'toast.autoplayPaused': '⏸️ Autoplay paused.',
        'toast.resetToReplay': '⚠️ Reset to replay.',
        'toast.autoplayComplete': '🎉 Autoplay complete!',
        'toast.autoplayStarted': '▶️ Autoplay started.',
        'hint.move': 'Move Disk <strong>{d}</strong> from <strong>Peg {from}</strong> to <strong>Peg {to}</strong>',
        'learn.info': 'Learning Mode: {n} optimal steps',
        'learn.stepReady': 'Step 0 / {total} — Ready to begin!',
        'learn.stepProgress': 'Step {step} / {total}',
        'learn.stepNext': ' — Next: Disk {d} from Peg {from} → Peg {to}',
        'learn.stepDone': ' — Done! 🎉',
        'disk.label': 'Disk {n}',
        'state.peg': 'Peg {peg}: ',
        'state.empty': '(empty)',
        'log.moveNum': 'Move {n}:',
        'log.moveDesc': 'Disk {d} • {from} → {to}'
    },
    zh: {
        'doc.title': '汉诺塔：20 分钟挑战赛！',
        'start.title': '🏛️ 汉诺塔：20 分钟挑战赛！',
        'start.subtitle': '一个通过经典谜题讲解 <strong>栈（LIFO）</strong>、<strong>递归</strong> 与 <strong>算法复杂度</strong> 的教学应用。<br>在连续的 20 分钟倒计时内完成尽可能多的谜题！',
        'start.statLevels': '难度等级',
        'start.statTime': '挑战时长',
        'start.statMoves': '最少步数',
        'start.selectDiff': '选择初始难度：',
        'start.diff3': '3 个圆盘（7 步）',
        'start.diff4': '4 个圆盘（15 步）',
        'start.diff5': '5 个圆盘（31 步）',
        'start.startBtn': '🚀 开始挑战！',
        'start.learnBtn': '📚 进入教学模式（不计时）',
        'header.title': '🏛️ 汉诺塔挑战',
        'header.subtitle': '掌握 栈 • 递归 • 复杂度分析',
        'stats.moves': '步数',
        'stats.optimal': '最优步数',
        'stats.hints': '已用提示',
        'stats.puzzles': '已完成',
        'diff.label': '难度：',
        'diff.3': '3 盘',
        'diff.4': '4 盘',
        'diff.5': '5 盘',
        'peg.A': 'A 柱（起点）',
        'peg.B': 'B 柱（暂存）',
        'peg.C': 'C 柱（目标）',
        'ctrl.undo': '↩️ 撤销',
        'ctrl.hint': '💡 提示',
        'ctrl.restart': '🔄 重新开始',
        'ctrl.learn': '📖 教学模式',
        'ctrl.home': '🏠 主页',
        'learn.title': '📚 分步教学模式',
        'learn.desc': '观看最优解的逐步演示！计时器会在后台继续运行。',
        'learn.prev': '⏮️ 上一步',
        'learn.next': '⏭️ 下一步',
        'learn.autoplay': '▶️ 自动播放',
        'learn.autoplayPause': '⏸️ 暂停',
        'learn.exit': '✖️ 退出',
        'theory.box': '<strong>💡 原理：</strong>每根柱子都是一个 <span class="formula">栈</span>（后进先出 LIFO）。最少移动次数为 <span class="formula">2ⁿ − 1</span>，其中 n 为圆盘数量。递归公式：<span class="formula">T(n) = 2T(n−1) + 1</span>，基础情况 <span class="formula">T(1) = 1</span>。',
        'side.log': '📜 移动历史',
        'side.logEmpty': '还没有移动，点击一根柱子开始吧！',
        'side.hint': '💡 提示 / 下一步',
        'side.hintEmpty': '点击「提示」查看最优的下一步。',
        'side.state': '📊 当前栈状态',
        'side.stateLoading': '加载中...',
        'side.rules': '📋 规则',
        'side.rulesList': '<li>每次只能移动柱子最<strong>顶部</strong>的圆盘</li><li>一次只能移动<strong>一个圆盘</strong></li><li><strong>大圆盘</strong>不能放在<strong>小圆盘</strong>上面</li><li>把所有圆盘从 <strong>A 柱</strong> 移到 <strong>C 柱</strong></li>',
        'footer.text': '汉诺塔 —— 数据结构与算法课程作业 | 栈 • 递归 • 复杂度',
        'modal.congrats': '🎉 恭喜！',
        'modal.yourMoves': '你的步数',
        'modal.optimalMoves': '最优步数',
        'modal.efficiency': '效率',
        'modal.puzzles': '完成谜题',
        'modal.continue': '继续',
        'modal.victoryTitle': '🎉 通关！',
        'modal.perfectTitle': '🏆 完美解法！',
        'modal.msgPerfect': '你达成了数学最优解！非常出色！',
        'modal.msgGreat': '干得漂亮！非常接近最优解。',
        'modal.msgGood': '继续加油！下次尝试优化你的步数。',
        'modal.nextChallenge': '⚡ 下一题（计时继续）',
        'modal.increaseDiff': '🔼 提高难度',
        'modal.close': '✕ 关闭',
        'modal.timeUpTitle': '⏰ 时间到！',
        'modal.timeUpMsg': '20 分钟挑战结束，以下是你的最终成绩！',
        'modal.returnHome': '🏠 返回主页',
        'toast.started': '🚀 挑战开始！20 分钟倒计时启动。',
        'toast.diffSet': '🎯 难度已设为 {n} 个圆盘（最优 {m} 步）',
        'toast.useLearningControls': '📚 请使用教学模式的按钮分步播放',
        'toast.timeUpGameOver': '⏰ 时间到！游戏结束。',
        'toast.sourceEmpty': '❌ 起始柱上没有圆盘。',
        'toast.selectedPeg': '📍 已选中 {peg} 柱 —— 请点击目标柱。',
        'toast.deselected': '已取消选择。',
        'toast.illegalMove': '❌ 非法移动！大圆盘 {d} 不能放在小圆盘 {d2} 上。',
        'toast.moved': '✅ 已将圆盘 {d} 从 {from} 柱移到 {to} 柱',
        'toast.undoDisabled': '❌ 教学模式下无法撤销。',
        'toast.nothingToUndo': '⚠️ 没有可撤销的操作。',
        'toast.timeUp': '⏰ 时间到！',
        'toast.undid': '↩️ 已撤销：圆盘 {d} 从 {to} 柱移回 {from} 柱',
        'toast.learningAllSteps': '📚 教学模式下所有步骤会自动展示。',
        'toast.alreadySolved': '🎉 谜题已完成！',
        'toast.hintMove': '💡 提示：将圆盘 {d} 从 {from} 柱移到 {to} 柱',
        'toast.noHint': '💡 当前没有可用的提示。',
        'toast.restarted': '🔄 谜题已重置，计时继续。',
        'toast.nextPuzzle': '🚀 下一题开始！计时仍在继续。',
        'toast.fiveMin': '⚠️ 还剩 5 分钟！',
        'toast.oneMin': '🚨 只剩 1 分钟了！',
        'toast.learnEntered': '📚 已进入教学模式（不计时）',
        'toast.learnEnteredTimer': '📚 已进入教学模式 —— 挑战计时在后台继续！',
        'toast.exitedLearn': '📕 已退出教学模式。',
        'toast.allStepsComplete': '🎉 所有步骤已完成！',
        'toast.atStepZero': '⚠️ 已经在第 0 步了。',
        'toast.stepDone': '📚 第 {n} 步：将圆盘 {d} 从 {from} 柱移到 {to} 柱',
        'toast.autoplayPaused': '⏸️ 自动播放已暂停。',
        'toast.resetToReplay': '⚠️ 已重置，可以重新播放。',
        'toast.autoplayComplete': '🎉 自动播放完成！',
        'toast.autoplayStarted': '▶️ 自动播放开始。',
        'hint.move': '将圆盘 <strong>{d}</strong> 从 <strong>{from} 柱</strong> 移到 <strong>{to} 柱</strong>',
        'learn.info': '教学模式：共 {n} 步最优解',
        'learn.stepReady': '第 0 步 / 共 {total} 步 —— 准备开始！',
        'learn.stepProgress': '第 {step} 步 / 共 {total} 步',
        'learn.stepNext': ' —— 下一步：圆盘 {d} 从 {from} 柱移到 {to} 柱',
        'learn.stepDone': ' —— 完成！🎉',
        'disk.label': '圆盘 {n}',
        'state.peg': '{peg} 柱：',
        'state.empty': '（空）',
        'log.moveNum': '第 {n} 步：',
        'log.moveDesc': '圆盘 {d} • {from} → {to}'
    }
};

let currentLang = 'en';

function t(key, vars) {
    const dict = I18N[currentLang] || I18N.en;
    let s = dict[key];
    if (s === undefined) s = I18N.en[key];
    if (s === undefined) return key;
    if (vars) {
        for (const k in vars) s = s.replaceAll('{' + k + '}', vars[k]);
    }
    return s;
}

function applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    document.title = t('doc.title');
}

function updateLangButtons() {
    document.querySelectorAll('.lang-switch button').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-lang') === currentLang);
    });
}

// Refresh texts that are generated by JavaScript
function refreshDynamicText() {
    if (gameState.learningMode) {
        document.getElementById('hintDisplay').textContent = t('learn.info', { n: gameState.learningSolution.length });
    } else if (gameState.currentHint) {
        document.getElementById('hintDisplay').innerHTML = t('hint.move', gameState.currentHint);
    } else if (gameState.moveHistory.length === 0) {
        document.getElementById('hintDisplay').textContent = t('side.hintEmpty');
        document.getElementById('hintDisplay').classList.add('hint-empty');
    }
    renderPegs();
    updateSidebar();
    if (gameState.learningMode) updateLearningDisplay();
    const autoBtn = document.getElementById('autoplayBtn');
    if (autoBtn && gameState.autoplayInterval) autoBtn.textContent = t('learn.autoplayPause');
}

function setLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    try { localStorage.setItem('hanoi-lang', lang); } catch (e) {}
    document.documentElement.lang = (lang === 'zh') ? 'zh-CN' : 'en';
    applyI18n();
    updateLangButtons();
    refreshDynamicText();
    // Drop any visible toast so a message in the previous language never lingers
    document.getElementById('toast')?.classList.remove('show');
}

function initLanguage() {
    let saved = null;
    try { saved = localStorage.getItem('hanoi-lang'); } catch (e) {}
    setLanguage(saved === 'zh' ? 'zh' : 'en');
}

// ============== STACK DATA STRUCTURE (ADT) ==============
class Stack {
    constructor(name = '') {
        this.name = name;
        this.items = [];
    }
    push(item) { this.items.push(item); }                  // O(1)
    pop() { return this.items.pop(); }                     // O(1)
    peek() { return this.items.length > 0 ? this.items[this.items.length - 1] : null; } // O(1)
    isEmpty() { return this.items.length === 0; }          // O(1)
    size() { return this.items.length; }                   // O(1)
    getItems() { return [...this.items]; }                 // copy, bottom → top
}

// Each peg IS a Stack instance (LIFO). The game never touches raw arrays directly.
function createPegs() {
    return { A: new Stack('A'), B: new Stack('B'), C: new Stack('C') };
}

// ============== GAME STATE ==============
let gameState = {
    difficulty: 3,
    pegs: createPegs(),                 // Each peg is a Stack (LIFO), [bottom...top]
    moves: 0,
    hintsUsed: 0,
    moveHistory: [],                    // {from, to, disk}
    selectedPeg: null,                  // Currently selected source peg
    currentHint: null,                  // Last hint {from, to, d}
    totalPuzzlesDone: 0,
    challengeStarted: false,
    challengeTimeLeft: 20 * 60,         // seconds
    timerInterval: null,
    challengeActive: false,
    // Learning mode
    learningMode: false,
    learningStep: 0,
    learningSolution: [],               // Sequence of moves {from, to}
    autoplayInterval: null,
};

let startDifficulty = 3;

// ============== INITIALIZATION ==============
function selectStartDiff(n) {
    startDifficulty = n;
    document.querySelectorAll('#startScreen .diff-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
}

function startChallenge() {
    gameState.challengeActive = true;
    gameState.challengeStarted = true;
    gameState.difficulty = startDifficulty;
    initPegs();
    resetChallengeTimer();
    startTimer();
    document.getElementById('startScreen').classList.add('hidden');
    document.getElementById('mainContent').style.display = 'block';
    updateUI();
    showToast(t('toast.started'), 'info');
}

function enterLearningModeFromStart() {
    gameState.challengeActive = false;
    gameState.difficulty = 3;
    initPegs();
    gameState.learningMode = true;
    gameState.learningStep = 0;
    gameState.learningSolution = generateOptimalSolution(3);
    document.getElementById('startScreen').classList.add('hidden');
    document.getElementById('mainContent').style.display = 'block';
    document.getElementById('learningPanel').style.display = 'block';
    document.getElementById('stepInfo').textContent = t('learn.stepReady', { total: gameState.learningSolution.length });
    updateUI();
}

function backToStart() {
    stopTimer();
    stopAutoplay();
    location.reload();
}

function initPegs() {
    gameState.pegs = createPegs();
    for (let i = gameState.difficulty; i >= 1; i--) {
        gameState.pegs.A.push(i); // [n, n-1, ..., 1] — bottom first
    }
    gameState.moves = 0;
    gameState.moveHistory = [];
    gameState.selectedPeg = null;
    gameState.currentHint = null;
    gameState.learningMode = false;
    gameState.learningStep = 0;
    stopAutoplay();
    const hintEl = document.getElementById('hintDisplay');
    hintEl.classList.add('hint-empty');
    hintEl.textContent = t('side.hintEmpty');
    renderPegs();
    updateSidebar();
    updateControls();
}

function setDifficulty(n) {
    gameState.difficulty = n;
    document.getElementById('diffBtn3').classList.toggle('active', n === 3);
    document.getElementById('diffBtn4').classList.toggle('active', n === 4);
    document.getElementById('diffBtn5').classList.toggle('active', n === 5);
    initPegs();
    document.getElementById('optimalMoves').textContent = Math.pow(2, n) - 1;
    showToast(t('toast.diffSet', { n, m: Math.pow(2, n) - 1 }), 'info');
}

// ============== RENDERING ==============
function renderPegs() {
    for (const pegName of ['A', 'B', 'C']) {
        const container = document.getElementById('stack' + pegName);
        const pegEl = container.querySelector('.peg');
        // Clear existing disks
        container.querySelectorAll('.disk').forEach(d => d.remove());
        const disks = gameState.pegs[pegName].getItems();
        disks.forEach((diskSize, idx) => {
            const div = document.createElement('div');
            const pos = gameState.difficulty - 1 - idx; // bottom disk at pos 0
            div.className = `disk size-${diskSize} pos-${pos}`;
            div.textContent = t('disk.label', { n: diskSize });
            div.dataset.peg = pegName;
            div.dataset.size = diskSize;
            div.dataset.index = idx;
            // Highlight top if selected source
            if (gameState.selectedPeg === pegName && idx === disks.length - 1) {
                div.classList.add('selected-top');
            }
            container.insertBefore(div, pegEl);
        });
        // Click handlers on disks and pegs
        container.onclick = () => onPegClick(pegName);
        pegEl.onclick = (e) => { e.stopPropagation(); onPegClick(pegName); };
    }
    // Apply selected class on peg
    document.querySelectorAll('.peg').forEach(p => p.classList.remove('selected'));
    if (gameState.selectedPeg) {
        document.querySelector(`.peg[data-peg="${gameState.selectedPeg}"]`)?.classList.add('selected');
    }
}

// ============== INTERACTION ==============
function onPegClick(pegName) {
    if (gameState.learningMode || !gameState.challengeActive) {
        // In learning mode, still allow clicking if not autoplaying
        if (gameState.learningMode && !gameState.autoplayInterval) {
            // In learning mode we are stepping through pre-solved solution
            showToast(t('toast.useLearningControls'), 'info');
        }
        return;
    }
    
    if (gameState.challengeTimeLeft <= 0) {
        showToast(t('toast.timeUpGameOver'), 'error');
        return;
    }
    
    // First click: select source peg
    if (gameState.selectedPeg === null) {
        if (gameState.pegs[pegName].isEmpty()) {
            showToast(t('toast.sourceEmpty'), 'error');
            return;
        }
        gameState.selectedPeg = pegName;
        showToast(t('toast.selectedPeg', { peg: pegName }), 'info');
    } else {
        // Second click: try to move from selectedPeg to pegName
        if (gameState.selectedPeg === pegName) {
            gameState.selectedPeg = null;
            showToast(t('toast.deselected'), 'info');
            renderPegs();
            return;
        }
        attemptMove(gameState.selectedPeg, pegName);
        gameState.selectedPeg = null;
    }
    renderPegs();
}

function attemptMove(from, to) {
    const fromPeg = gameState.pegs[from];
    const toPeg = gameState.pegs[to];
    
    // Source check
    if (fromPeg.isEmpty()) {
        showToast(t('toast.sourceEmpty'), 'error');
        return;
    }
    
    const topDisk = fromPeg.peek();
    const destTop = toPeg.peek();
    
    // Destination check: LIFO rule - larger cannot go on smaller
    if (destTop !== null && destTop < topDisk) {
        showToast(t('toast.illegalMove', { d: topDisk, d2: destTop }), 'error');
        return;
    }
    
    // Perform move through the Stack ADT — pop from source, push onto destination
    fromPeg.pop();
    toPeg.push(topDisk);
    
    gameState.moves++;
    gameState.moveHistory.push({ from, to, disk: topDisk });
    gameState.currentHint = null;
    
    showToast(t('toast.moved', { d: topDisk, from, to }), 'success');
    
    updateUI();
    
    // Check win
    if (gameState.pegs.C.size() === gameState.difficulty) {
        onPuzzleComplete();
    }
}

function undoMove() {
    if (gameState.learningMode) {
        showToast(t('toast.undoDisabled'), 'error');
        return;
    }
    if (gameState.moveHistory.length === 0) {
        showToast(t('toast.nothingToUndo'), 'warning');
        return;
    }
    if (gameState.challengeActive && gameState.challengeTimeLeft <= 0) {
        showToast(t('toast.timeUp'), 'error');
        return;
    }
    
    const last = gameState.moveHistory.pop();
    gameState.pegs[last.to].pop();
    gameState.pegs[last.from].push(last.disk);
    gameState.moves = Math.max(0, gameState.moves - 1);
    gameState.currentHint = null;
    
    showToast(t('toast.undid', { d: last.disk, to: last.to, from: last.from }), 'info');
    gameState.selectedPeg = null;
    renderPegs();
    updateSidebar();
    updateControls();
}

function showHint() {
    if (gameState.learningMode) {
        showToast(t('toast.learningAllSteps'), 'info');
        return;
    }
    if (gameState.pegs.C.size() === gameState.difficulty) {
        showToast(t('toast.alreadySolved'), 'success');
        return;
    }
    const solution = generateOptimalSolution(gameState.difficulty);
    // Show first unsolved step from the optimal solution
    let hint = solution.find((s) => {
        return !gameState.moveHistory.some(h => h.from === s.from && h.to === s.to);
    });
    
    if (hint) {
        gameState.hintsUsed++;
        document.getElementById('hintsUsed').textContent = gameState.hintsUsed;
        const d = getTopDiskSize(hint.from);
        gameState.currentHint = { from: hint.from, to: hint.to, d };
        showToast(t('toast.hintMove', { d, from: hint.from, to: hint.to }), 'info');
        const hintEl = document.getElementById('hintDisplay');
        hintEl.classList.remove('hint-empty');
        hintEl.innerHTML = t('hint.move', { d, from: hint.from, to: hint.to });
        updateUI();
    } else {
        showToast(t('toast.noHint'), 'warning');
    }
}

function getTopDiskSize(peg) {
    const top = gameState.pegs[peg].peek();
    return top === null ? 0 : top;
}

function restartPuzzle() {
    if (gameState.challengeActive && gameState.challengeTimeLeft <= 0) {
        showToast(t('toast.timeUp'), 'error');
        return;
    }
    initPegs();
    showToast(t('toast.restarted'), 'warning');
}

// ============== WIN CHECK ==============
function onPuzzleComplete() {
    const optimal = Math.pow(2, gameState.difficulty) - 1;
    const efficiency = optimal > 0 ? Math.round((optimal / gameState.moves) * 100) : 100;
    const perfect = gameState.moves === optimal;
    
    if (gameState.challengeActive) {
        gameState.totalPuzzlesDone++;
    }
    
    document.getElementById('modalTitle').textContent = perfect ? t('modal.perfectTitle') : t('modal.victoryTitle');
    document.getElementById('modal').className = 'modal victory';
    document.getElementById('modalMoves').textContent = gameState.moves;
    document.getElementById('modalOptimal').textContent = optimal;
    document.getElementById('modalEfficiency').textContent = efficiency + '%';
    document.getElementById('modalPuzzles').textContent = gameState.totalPuzzlesDone;
    document.getElementById('modalMessage').textContent = perfect 
        ? t('modal.msgPerfect')
        : efficiency > 70 
            ? t('modal.msgGreat')
            : t('modal.msgGood');
    document.getElementById('modalActions').innerHTML = '';
    
    if (gameState.challengeActive && gameState.challengeTimeLeft > 0) {
        const btn = document.createElement('button');
        btn.className = 'btn btn-success';
        btn.textContent = t('modal.nextChallenge');
        btn.onclick = () => {
            closeModal();
            initPegs();
            // Stay at same difficulty, move counter resets
            showToast(t('toast.nextPuzzle'), 'info');
        };
        document.getElementById('modalActions').appendChild(btn);
        
        const upgradeBtn = document.createElement('button');
        upgradeBtn.className = 'btn btn-primary';
        upgradeBtn.textContent = t('modal.increaseDiff');
        upgradeBtn.onclick = () => {
            closeModal();
            const next = Math.min(5, gameState.difficulty + 1);
            setDifficulty(next);
        };
        document.getElementById('modalActions').appendChild(upgradeBtn);
    }
    
    const closeBtn = document.createElement('button');
    closeBtn.className = 'btn btn-secondary';
    closeBtn.textContent = t('modal.close');
    closeBtn.onclick = closeModal;
    document.getElementById('modalActions').appendChild(closeBtn);
    
    openModal();
    updateUI();
}

// ============== TIMER ==============
function resetChallengeTimer() {
    gameState.challengeTimeLeft = 20 * 60;
    document.getElementById('timerDisplay').textContent = '20:00';
    document.getElementById('timerDisplay').className = 'timer-display timer-normal';
}

function startTimer() {
    stopTimer();
    gameState.timerInterval = setInterval(() => {
        gameState.challengeTimeLeft--;
        updateTimerDisplay();
        
        if (gameState.challengeTimeLeft === 300) { // 5:00
            showToast(t('toast.fiveMin'), 'warning');
        }
        if (gameState.challengeTimeLeft === 60) { // 1:00
            showToast(t('toast.oneMin'), 'error');
        }
        
        if (gameState.challengeTimeLeft <= 0) {
            stopTimer();
            stopAutoplay();
            gameState.challengeTimeLeft = 0;
            updateTimerDisplay();
            onTimeUp();
        }
    }, 1000);
}

function stopTimer() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
        gameState.timerInterval = null;
    }
}

function updateTimerDisplay() {
    const m = Math.floor(gameState.challengeTimeLeft / 60);
    const s = gameState.challengeTimeLeft % 60;
    document.getElementById('timerDisplay').textContent = 
        `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    
    const timerEl = document.getElementById('timerDisplay');
    if (gameState.challengeTimeLeft <= 60) {
        timerEl.className = 'timer-display timer-danger';
    } else if (gameState.challengeTimeLeft <= 300) {
        timerEl.className = 'timer-display timer-warning';
    } else {
        timerEl.className = 'timer-display timer-normal';
    }
}

function onTimeUp() {
    gameState.challengeActive = false;
    document.getElementById('modalTitle').textContent = t('modal.timeUpTitle');
    document.getElementById('modal').className = 'modal timeup';
    document.getElementById('modalMoves').textContent = gameState.moves;
    document.getElementById('modalOptimal').textContent = Math.pow(2, gameState.difficulty) - 1;
    const eff = Math.pow(2, gameState.difficulty) - 1 > 0 
        ? Math.round((Math.pow(2, gameState.difficulty) - 1) / Math.max(1, gameState.moves) * 100) : 0;
    document.getElementById('modalEfficiency').textContent = eff + '%';
    document.getElementById('modalPuzzles').textContent = gameState.totalPuzzlesDone;
    document.getElementById('modalMessage').textContent = t('modal.timeUpMsg');
    document.getElementById('modalActions').innerHTML = '';
    
    const homeBtn = document.createElement('button');
    homeBtn.className = 'btn btn-primary';
    homeBtn.textContent = t('modal.returnHome');
    homeBtn.onclick = backToStart;
    document.getElementById('modalActions').appendChild(homeBtn);
    
    openModal();
}

// ============== LEARNING MODE ==============
function enterLearningMode() {
    gameState.learningMode = true;
    gameState.learningStep = 0;
    gameState.learningSolution = generateOptimalSolution(gameState.difficulty);
    // Reset board for learning
    initPegs();
    // Build initial state for learning (reset pegs)
    gameState.pegs = createPegs();
    for (let i = gameState.difficulty; i >= 1; i--) gameState.pegs.A.push(i);
    gameState.moveHistory = [];
    gameState.moves = 0;
    
    document.getElementById('learningPanel').style.display = 'block';
    document.getElementById('hintDisplay').textContent = t('learn.info', { n: gameState.learningSolution.length });
    document.getElementById('stepInfo').textContent = t('learn.stepReady', { total: gameState.learningSolution.length });
    
    renderPegs();
    updateSidebar();
    
    if (!gameState.challengeActive) {
        showToast(t('toast.learnEntered'), 'info');
    } else {
        showToast(t('toast.learnEnteredTimer'), 'info');
    }
}

function exitLearningMode() {
    stopAutoplay();
    gameState.learningMode = false;
    document.getElementById('learningPanel').style.display = 'none';
    showToast(t('toast.exitedLearn'), 'info');
}

function nextStep() {
    if (!gameState.learningMode) return;
    if (gameState.learningStep >= gameState.learningSolution.length) {
        showToast(t('toast.allStepsComplete'), 'success');
        return;
    }
    const step = gameState.learningSolution[gameState.learningStep];
    executeLearningMove(step);
    gameState.learningStep++;
    updateLearningDisplay();
}

function prevStep() {
    if (!gameState.learningMode) return;
    if (gameState.learningStep <= 0) {
        showToast(t('toast.atStepZero'), 'warning');
        return;
    }
    stopAutoplay();
    document.getElementById('autoplayBtn').textContent = t('learn.autoplay');
    gameState.learningStep--;
    const step = gameState.learningSolution[gameState.learningStep];
    // Reverse the move: put the disk back from `to` onto `from`
    const disk = gameState.pegs[step.to].pop();
    gameState.pegs[step.from].push(disk);
    step.disk = disk;
    gameState.moves = Math.max(0, gameState.learningStep);
    updateLearningDisplay();
    renderPegs();
    updateSidebar();
}

function executeLearningMove(step) {
    const { from, to } = step;
    const disk = gameState.pegs[from].pop();
    gameState.pegs[to].push(disk);
    step.disk = disk;
    gameState.moves = gameState.learningStep + 1;
    renderPegs();
    updateSidebar();
    showToast(t('toast.stepDone', { n: gameState.learningStep + 1, d: disk, from, to }), 'info');
}

function updateLearningDisplay() {
    const sol = gameState.learningSolution;
    const step = gameState.learningStep;
    let text = t('learn.stepProgress', { step: step, total: sol.length });
    if (step < sol.length) {
        text += t('learn.stepNext', { d: sol[step].disk || '?', from: sol[step].from, to: sol[step].to });
    } else {
        text += t('learn.stepDone');
    }
    document.getElementById('stepInfo').textContent = text;
}

let autoplayInterval = null;
function toggleAutoplay() {
    if (!gameState.learningMode) return;
    if (gameState.autoplayInterval) {
        stopAutoplay();
        document.getElementById('autoplayBtn').textContent = t('learn.autoplay');
        showToast(t('toast.autoplayPaused'), 'info');
    } else {
        if (gameState.learningStep >= gameState.learningSolution.length) {
            showToast(t('toast.resetToReplay'), 'warning');
            // Reset pegs
            gameState.pegs = createPegs();
            for (let i = gameState.difficulty; i >= 1; i--) gameState.pegs.A.push(i);
            gameState.learningStep = 0;
            gameState.moves = 0;
            renderPegs();
        }
        gameState.autoplayInterval = setInterval(() => {
            if (gameState.learningStep >= gameState.learningSolution.length) {
                stopAutoplay();
                document.getElementById('autoplayBtn').textContent = t('learn.autoplay');
                showToast(t('toast.autoplayComplete'), 'success');
                return;
            }
            const step = gameState.learningSolution[gameState.learningStep];
            executeLearningMove(step);
            gameState.learningStep++;
            updateLearningDisplay();
        }, 1200);
        document.getElementById('autoplayBtn').textContent = t('learn.autoplayPause');
        showToast(t('toast.autoplayStarted'), 'success');
    }
}

function stopAutoplay() {
    if (gameState.autoplayInterval) {
        clearInterval(gameState.autoplayInterval);
        gameState.autoplayInterval = null;
    }
}

// ============== OPTIMAL SOLUTION GENERATOR (Recursive) ==============
function generateOptimalSolution(n) {
    const moves = [];
    function solve(n, from, to, via) {
        if (n === 1) {
            moves.push({ from, to, disk: 1 });
        } else {
            solve(n - 1, from, via, to);
            moves.push({ from, to, disk: n });
            solve(n - 1, via, to, from);
        }
    }
    solve(n, 'A', 'C', 'B');
    return moves;
}

// ============== UI UPDATE ==============
function updateUI() {
    renderPegs();
    updateSidebar();
    updateControls();
    document.getElementById('moveCount').textContent = gameState.moves;
    document.getElementById('optimalMoves').textContent = Math.pow(2, gameState.difficulty) - 1;
    document.getElementById('hintsUsed').textContent = gameState.hintsUsed;
    document.getElementById('puzzlesDone').textContent = gameState.totalPuzzlesDone;
}

function updateSidebar() {
    // Move log
    const log = document.getElementById('moveLog');
    if (gameState.moveHistory.length === 0) {
        log.innerHTML = '<div style="color: var(--text-muted); font-style: italic; font-size: 0.8rem; text-align: center; padding: 1rem;">'
            + t('side.logEmpty') + '</div>';
    } else {
        log.innerHTML = gameState.moveHistory.map((h, i) => 
            `<div class="log-entry">
                <span class="move-num">${t('log.moveNum', { n: i + 1 })}</span>
                <span class="move-desc">${t('log.moveDesc', { d: h.disk, from: h.from, to: h.to })}</span>
            </div>`
        ).join('');
        log.scrollTop = log.scrollHeight;
    }
    
    // Stack state (ASCII visualization)
    const state = document.getElementById('stackStateDisplay');
    const lines = ['A', 'B', 'C'].map(peg => {
        const stack = gameState.pegs[peg];
        return t('state.peg', { peg }) + (stack.isEmpty() ? t('state.empty') : stack.getItems().join(' → '));
    });
    state.innerHTML = lines.join('<br>');
}

function updateControls() {
    // Nothing extra needed right now
}

// ============== TOAST ==============
let toastTimer = null;
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.className = `toast ${type} show`;
    toast.textContent = message;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ============== MODAL ==============
function openModal() {
    document.getElementById('modalOverlay').classList.add('show');
}
function closeModal() {
    document.getElementById('modalOverlay').classList.remove('show');
}

// ============== KEYBOARD SHORTCUTS ==============
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
    if (gameState.challengeActive && gameState.challengeTimeLeft > 0 && !gameState.learningMode) {
        if (e.key === 'z' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); undoMove(); }
    }
    if (gameState.learningMode) {
        if (e.key === 'ArrowRight') nextStep();
        if (e.key === 'ArrowLeft') prevStep();
        if (e.key === ' ') { e.preventDefault(); toggleAutoplay(); }
    }
});

// Auto-correct peg state for learning mode when solution is generated
// Each solution step already has correct disk size from recursive generator

// ============== BOOT ==============
initLanguage();