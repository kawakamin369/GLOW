// ゲーミフィケーションシステム - レベル・経験値・達成率管理

// レベル定義データ(Lv.1~100)
const LEVEL_DEFINITIONS = [
    { level: 1, requiredExp: 12, requiredRate: 50 },
    { level: 2, requiredExp: 25, requiredRate: 50 },
    { level: 3, requiredExp: 39, requiredRate: 50 },
    { level: 4, requiredExp: 54, requiredRate: 51 },
    { level: 5, requiredExp: 70, requiredRate: 51 },
    { level: 6, requiredExp: 87, requiredRate: 51 },
    { level: 7, requiredExp: 105, requiredRate: 52 },
    { level: 8, requiredExp: 124, requiredRate: 52 },
    { level: 9, requiredExp: 144, requiredRate: 52 },
    { level: 10, requiredExp: 166, requiredRate: 53 },
    { level: 11, requiredExp: 190, requiredRate: 53 },
    { level: 12, requiredExp: 216, requiredRate: 53 },
    { level: 13, requiredExp: 244, requiredRate: 54 },
    { level: 14, requiredExp: 274, requiredRate: 54 },
    { level: 15, requiredExp: 306, requiredRate: 54 },
    { level: 16, requiredExp: 340, requiredRate: 55 },
    { level: 17, requiredExp: 376, requiredRate: 55 },
    { level: 18, requiredExp: 414, requiredRate: 55 },
    { level: 19, requiredExp: 454, requiredRate: 56 },
    { level: 20, requiredExp: 497, requiredRate: 56 },
    { level: 21, requiredExp: 543, requiredRate: 56 },
    { level: 22, requiredExp: 592, requiredRate: 57 },
    { level: 23, requiredExp: 644, requiredRate: 57 },
    { level: 24, requiredExp: 699, requiredRate: 57 },
    { level: 25, requiredExp: 757, requiredRate: 58 },
    { level: 26, requiredExp: 818, requiredRate: 58 },
    { level: 27, requiredExp: 882, requiredRate: 58 },
    { level: 28, requiredExp: 949, requiredRate: 59 },
    { level: 29, requiredExp: 1019, requiredRate: 59 },
    { level: 30, requiredExp: 1093, requiredRate: 59 },
    { level: 31, requiredExp: 1171, requiredRate: 60 },
    { level: 32, requiredExp: 1253, requiredRate: 60 },
    { level: 33, requiredExp: 1339, requiredRate: 61 },
    { level: 34, requiredExp: 1429, requiredRate: 61 },
    { level: 35, requiredExp: 1523, requiredRate: 62 },
    { level: 36, requiredExp: 1621, requiredRate: 62 },
    { level: 37, requiredExp: 1723, requiredRate: 63 },
    { level: 38, requiredExp: 1829, requiredRate: 63 },
    { level: 39, requiredExp: 1939, requiredRate: 64 },
    { level: 40, requiredExp: 2053, requiredRate: 64 },
    { level: 41, requiredExp: 2171, requiredRate: 65 },
    { level: 42, requiredExp: 2293, requiredRate: 65 },
    { level: 43, requiredExp: 2419, requiredRate: 66 },
    { level: 44, requiredExp: 2549, requiredRate: 66 },
    { level: 45, requiredExp: 2683, requiredRate: 67 },
    { level: 46, requiredExp: 2821, requiredRate: 67 },
    { level: 47, requiredExp: 2963, requiredRate: 68 },
    { level: 48, requiredExp: 3109, requiredRate: 68 },
    { level: 49, requiredExp: 3259, requiredRate: 69 },
    { level: 50, requiredExp: 3414, requiredRate: 69 },
    { level: 51, requiredExp: 3574, requiredRate: 70 },
    { level: 52, requiredExp: 3739, requiredRate: 70 },
    { level: 53, requiredExp: 3909, requiredRate: 71 },
    { level: 54, requiredExp: 4084, requiredRate: 71 },
    { level: 55, requiredExp: 4264, requiredRate: 72 },
    { level: 56, requiredExp: 4449, requiredRate: 72 },
    { level: 57, requiredExp: 4639, requiredRate: 73 },
    { level: 58, requiredExp: 4834, requiredRate: 73 },
    { level: 59, requiredExp: 5034, requiredRate: 74 },
    { level: 60, requiredExp: 5240, requiredRate: 74 },
    { level: 61, requiredExp: 5452, requiredRate: 75 },
    { level: 62, requiredExp: 5670, requiredRate: 75 },
    { level: 63, requiredExp: 5894, requiredRate: 76 },
    { level: 64, requiredExp: 6124, requiredRate: 76 },
    { level: 65, requiredExp: 6360, requiredRate: 77 },
    { level: 66, requiredExp: 6602, requiredRate: 77 },
    { level: 67, requiredExp: 6850, requiredRate: 78 },
    { level: 68, requiredExp: 7104, requiredRate: 78 },
    { level: 69, requiredExp: 7364, requiredRate: 79 },
    { level: 70, requiredExp: 7631, requiredRate: 79 },
    { level: 71, requiredExp: 7905, requiredRate: 80 },
    { level: 72, requiredExp: 8186, requiredRate: 80 },
    { level: 73, requiredExp: 8474, requiredRate: 81 },
    { level: 74, requiredExp: 8769, requiredRate: 81 },
    { level: 75, requiredExp: 9071, requiredRate: 82 },
    { level: 76, requiredExp: 9380, requiredRate: 82 },
    { level: 77, requiredExp: 9696, requiredRate: 83 },
    { level: 78, requiredExp: 10019, requiredRate: 83 },
    { level: 79, requiredExp: 10349, requiredRate: 84 },
    { level: 80, requiredExp: 10687, requiredRate: 84 },
    { level: 81, requiredExp: 11033, requiredRate: 85 },
    { level: 82, requiredExp: 11387, requiredRate: 85 },
    { level: 83, requiredExp: 11749, requiredRate: 86 },
    { level: 84, requiredExp: 12119, requiredRate: 86 },
    { level: 85, requiredExp: 12497, requiredRate: 87 },
    { level: 86, requiredExp: 12883, requiredRate: 87 },
    { level: 87, requiredExp: 13277, requiredRate: 88 },
    { level: 88, requiredExp: 13679, requiredRate: 88 },
    { level: 89, requiredExp: 14089, requiredRate: 89 },
    { level: 90, requiredExp: 14508, requiredRate: 89 },
    { level: 91, requiredExp: 14936, requiredRate: 90 },
    { level: 92, requiredExp: 15373, requiredRate: 90 },
    { level: 93, requiredExp: 15819, requiredRate: 91 },
    { level: 94, requiredExp: 16274, requiredRate: 91 },
    { level: 95, requiredExp: 16738, requiredRate: 92 },
    { level: 96, requiredExp: 17211, requiredRate: 92 },
    { level: 97, requiredExp: 17693, requiredRate: 93 },
    { level: 98, requiredExp: 18184, requiredRate: 93 },
    { level: 99, requiredExp: 18684, requiredRate: 94 },
    { level: 100, requiredExp: 19284, requiredRate: 95 }
];

// ポイント設定
const POINT_VALUES = {
    daily: 1,
    weekly: 7,
    monthly: 30,
    yearly: 365
};

// ボーナス経験値設定(7日連続達成率100%)
const BONUS_EXP_BY_LEVEL = {
    1: 5, 11: 10, 21: 15, 31: 20, 41: 25,
    51: 30, 61: 35, 71: 40, 81: 45, 91: 50
};

/**
 * 現在のレベルを計算
 * @param {number} totalExp - 累積経験値
 * @param {number} achievementRate - 累計達成率(%)
 * @returns {number} - 現在のレベル
 */
function calculateLevel(totalExp, achievementRate) {
    let currentLevel = 0;
    
    for (let i = 0; i < LEVEL_DEFINITIONS.length; i++) {
        const def = LEVEL_DEFINITIONS[i];
        if (totalExp >= def.requiredExp && achievementRate >= def.requiredRate) {
            currentLevel = def.level;
        } else {
            break;
        }
    }
    
    return currentLevel;
}

/**
 * 次のレベルまでに必要な経験値と達成率を取得
 * @param {number} currentLevel - 現在のレベル
 * @returns {object} - { requiredExp, requiredRate, nextLevel }
 */
function getNextLevelRequirements(currentLevel) {
    if (currentLevel >= 100) {
        return { 
            requiredExp: LEVEL_DEFINITIONS[99].requiredExp, 
            requiredRate: LEVEL_DEFINITIONS[99].requiredRate, 
            nextLevel: 100 
        };
    }
    
    const nextLevelDef = LEVEL_DEFINITIONS[currentLevel];
    return {
        requiredExp: nextLevelDef.requiredExp,
        requiredRate: nextLevelDef.requiredRate,
        nextLevel: nextLevelDef.level
    };
}

// ========================================
// 達成率計算（日間タスクのみを対象）
// ========================================

/**
 * 累計達成率を計算する（日間タスクのみ）
 * @param {string} userId - ユーザーID
 * @returns {Promise<number>} - 達成率（0-100）
 */
async function calculateAchievementRate(userId) {
    try {
        // 全期間の日間タスクを取得
        const response = await fetch(`tables/tasks?limit=10000`);
        const data = await response.json();
        
        // ユーザーの日間タスクのみをフィルタリング
        const userTasks = data.data.filter(task => task.user_id === userId);
        
        if (userTasks.length === 0) {
            return 0; // タスクが1つもない場合は0%
        }
        
        // 期限切れチェック
        const now = Date.now();
        let totalTasks = 0;
        let completedTasks = 0;
        
        userTasks.forEach(task => {
            // タスクの期限を計算（タスク日付の翌日10:00まで）
            const taskDate = new Date(task.date);
            const deadline = new Date(taskDate);
            deadline.setDate(deadline.getDate() + 1);
            deadline.setHours(10, 0, 0, 0);
            
            totalTasks++;
            
            // 完了済み、または期限内なら達成扱い
            if (task.is_completed) {
                completedTasks++;
            } else if (now > deadline.getTime()) {
                // 期限切れで未完了の場合は未達成扱い（カウントしない）
            }
        });
        
        if (totalTasks === 0) {
            return 0;
        }
        
        // 達成率を計算（小数点第1位まで）
        const rate = (completedTasks / totalTasks) * 100;
        return Math.round(rate * 10) / 10;
        
    } catch (error) {
        console.error('達成率計算エラー:', error);
        return 0;
    }
}

/**
 * ボーナス経験値を計算(7日連続達成率100%)
 * @param {number} currentLevel - 現在のレベル
 * @param {number} consecutiveDays - 連続達成日数
 * @returns {number} - ボーナス経験値
 */
function calculateBonusExp(currentLevel, consecutiveDays) {
    if (consecutiveDays < 7) return 0;
    
    // レベル帯を判定
    let levelTier = Math.floor((currentLevel - 1) / 10) * 10 + 1;
    if (levelTier > 91) levelTier = 91;
    
    return BONUS_EXP_BY_LEVEL[levelTier] || 0;
}

/**
 * レベルアップ判定と更新
 * @param {object} user - ユーザーオブジェクト
 * @returns {object} - { leveledUp: boolean, newLevel: number, oldLevel: number }
 */
function checkLevelUp(user) {
    const currentLevel = user.level || 0;
    const newLevel = calculateLevel(user.total_exp, user.total_achievement_rate);
    
    return {
        leveledUp: newLevel > currentLevel,
        newLevel: newLevel,
        oldLevel: currentLevel
    };
}

/**
 * タスクが編集可能か判定
 * @param {string} taskDate - タスクの実施日(YYYY-MM-DD)
 * @returns {boolean} - 編集可能ならtrue
 */
function isTaskEditable(taskDate) {
    const now = new Date();
    const currentHour = now.getHours();
    const currentDate = now.toISOString().split('T')[0];
    
    // タスク日付をDateオブジェクトに変換
    const taskDateObj = new Date(taskDate);
    const taskDateStr = taskDateObj.toISOString().split('T')[0];
    
    // 当日のタスクの場合、10:00以降は編集不可
    if (taskDateStr === currentDate) {
        return currentHour < 10;
    }
    
    // 翌日のタスクの場合、前日19:00以降は編集可能
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    
    if (taskDateStr === tomorrowStr) {
        return currentHour >= 19;
    }
    
    // それ以外は編集不可
    return false;
}

/**
 * 経験値バーのパーセンテージを計算
 * @param {number} currentExp - 現在の累積経験値
 * @param {number} currentLevel - 現在のレベル
 * @returns {object} - { percentage, currentLevelExp, nextLevelExp }
 */
function calculateExpBarPercentage(currentExp, currentLevel) {
    if (currentLevel >= 100) {
        return { percentage: 100, currentLevelExp: currentExp, nextLevelExp: currentExp };
    }
    
    const currentLevelDef = currentLevel > 0 ? LEVEL_DEFINITIONS[currentLevel - 1] : { requiredExp: 0 };
    const nextLevelDef = LEVEL_DEFINITIONS[currentLevel];
    
    const expForCurrentLevel = currentLevelDef.requiredExp || 0;
    const expForNextLevel = nextLevelDef.requiredExp;
    const expInCurrentLevel = currentExp - expForCurrentLevel;
    const expNeededForNextLevel = expForNextLevel - expForCurrentLevel;
    
    const percentage = Math.min(100, Math.round((expInCurrentLevel / expNeededForNextLevel) * 100));
    
    return {
        percentage: percentage,
        currentLevelExp: expInCurrentLevel,
        nextLevelExp: expNeededForNextLevel
    };
}

// エクスポート(モジュール形式でない場合はグローバルに公開)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        LEVEL_DEFINITIONS,
        POINT_VALUES,
        BONUS_EXP_BY_LEVEL,
        calculateLevel,
        getNextLevelRequirements,
        calculateAchievementRate,
        calculateBonusExp,
        checkLevelUp,
        isTaskEditable,
        calculateExpBarPercentage
    };
}