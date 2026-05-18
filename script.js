document.addEventListener('DOMContentLoaded', () => {
    const categorySelect = document.getElementById('category');
    const difficultySelect = document.getElementById('difficulty');
    const generateBtn = document.getElementById('generate-btn');
    const problemText = document.getElementById('problem-text');
    const answerInput = document.getElementById('answer-input');
    const hintBtn = document.getElementById('hint-btn');
    const checkBtn = document.getElementById('check-btn');
    const hintArea = document.getElementById('hint-area');
    const hintList = document.getElementById('hint-list');
    const resultArea = document.getElementById('result-area');

    let currentAnswer = null;
    let currentHints = [];

    // 乱数生成ユーティリティ
    const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    const getNonZeroEndInt = (min, max) => {
        let num;
        do {
            num = getRandomInt(min, max);
        } while (num % 10 === 0); // 1の位が0にならないようにする
        return num;
    };

    // 出題ロジック
    const generateProblem = () => {
        const category = categorySelect.value;
        const difficulty = difficultySelect.value;
        
        let num1, num2, problemStr, answer, hints;

        switch (category) {
            case 'addition':
                if (difficulty === 'easy') {
                    // 簡単: 2桁 + 2桁
                    num1 = getNonZeroEndInt(11, 49);
                    num2 = getNonZeroEndInt(11, 49);
                } else if (difficulty === 'normal') {
                    // 普通: 3桁 + 2桁
                    num1 = getNonZeroEndInt(101, 499);
                    num2 = getNonZeroEndInt(11, 99);
                } else {
                    // 難しい: 4桁 + 3桁
                    num1 = getNonZeroEndInt(1001, 4999);
                    num2 = getNonZeroEndInt(101, 999);
                }
                problemStr = `${num1} + ${num2} = ?`;
                answer = num1 + num2;
                hints = [
                    `ステップ1: ${num1} と ${num2} の各位の数を合わせる`,
                    `ステップ2: 繰り上がりに注意して足し合わせる`
                ];
                break;
                
            case 'subtraction':
                if (difficulty === 'easy') {
                    // 簡単: 2桁 - 2桁
                    num1 = getNonZeroEndInt(51, 99);
                    num2 = getNonZeroEndInt(11, 49);
                } else if (difficulty === 'normal') {
                    // 普通: 3桁 - 2桁
                    num1 = getNonZeroEndInt(101, 499);
                    num2 = getNonZeroEndInt(11, 99);
                } else {
                    // 難しい: 4桁 - 3桁
                    num1 = getNonZeroEndInt(1001, 4999);
                    num2 = getNonZeroEndInt(101, 999);
                }
                if (num1 < num2) [num1, num2] = [num2, num1];
                problemStr = `${num1} - ${num2} = ?`;
                answer = num1 - num2;
                hints = [
                    `ステップ1: ${num1} から ${num2} の大きい位から順番に引く`,
                    `ステップ2: 繰り下がりに気をつける`
                ];
                break;
                
            case 'multiplication':
                if (difficulty === 'easy') {
                    // 簡単: 2桁 × 1桁 (小さめ)
                    num1 = getNonZeroEndInt(11, 19);
                    num2 = getRandomInt(2, 9);
                } else if (difficulty === 'normal') {
                    // 普通: 2桁 × 1桁 (大きめ)
                    num1 = getNonZeroEndInt(21, 99);
                    num2 = getRandomInt(2, 9);
                } else {
                    // 難しい: 2桁 × 2桁
                    num1 = getNonZeroEndInt(11, 49);
                    num2 = getNonZeroEndInt(11, 29);
                }
                problemStr = `${num1} × ${num2} = ?`;
                answer = num1 * num2;
                if(num2 < 10) {
                    hints = [
                        `ステップ1: ${num1} を ${Math.floor(num1/10)*10} と ${num1%10} に分ける`,
                        `ステップ2: それぞれに ${num2} を掛ける (${Math.floor(num1/10)*10 * num2} と ${num1%10 * num2})`,
                        `ステップ3: 2つの結果を足し合わせる`
                    ];
                } else {
                     hints = [
                        `ステップ1: ${num2} を ${Math.floor(num2/10)*10} と ${num2%10} に分ける`,
                        `ステップ2: ${num1} にそれぞれを掛ける`,
                        `ステップ3: 2つの結果を足し合わせる`
                    ];
                }
                break;
                
            case 'division':
                let divisor, quotient;
                if (difficulty === 'easy') {
                    // 簡単: 答えが1〜2桁 (割る数1桁)
                    divisor = getRandomInt(2, 5);
                    quotient = getNonZeroEndInt(11, 19);
                } else if (difficulty === 'normal') {
                    // 普通: 答えが2桁 (割る数1桁)
                    divisor = getRandomInt(3, 9);
                    quotient = getNonZeroEndInt(21, 99);
                } else {
                    // 難しい: 答えが2桁 (割る数2桁)
                    divisor = getNonZeroEndInt(11, 19);
                    quotient = getNonZeroEndInt(11, 49);
                }
                num1 = divisor * quotient;
                num2 = divisor;
                problemStr = `${num1} ÷ ${num2} = ?`;
                answer = quotient;
                hints = [
                    `ステップ1: ${num1} の中に ${num2} がいくつ入るか、大きい位から考える`,
                    `ステップ2: 逆算して ${num2} × ? = ${num1} になるか考える`
                ];
                break;
                
            case 'discount':
                let price, discountRate;
                if (difficulty === 'easy') {
                    // 簡単: 小さい金額
                    price = getNonZeroEndInt(111, 999);
                    discountRate = 10;
                } else if (difficulty === 'normal') {
                    // 普通: 1000円台
                    price = getNonZeroEndInt(1001, 4999);
                    discountRate = getRandomInt(1, 3) * 10; // 10, 20, 30
                } else {
                    // 難しい: 1000円台〜で割引率も半端
                    price = getNonZeroEndInt(1001, 9999);
                    discountRate = getNonZeroEndInt(11, 45); // 15%, 25% etc
                }
                
                problemStr = `${price}円 の ${discountRate}% オフは？(小数切捨)`;
                const discountAmount = Math.floor(price * (discountRate / 100));
                answer = price - discountAmount;
                hints = [
                    `ステップ1: 1%の金額を出す (${price} ÷ 100 = ${price/100})`,
                    `ステップ2: それを${discountRate}倍する (約 ${Math.floor((price/100) * discountRate)}円引く)`,
                    `ステップ3: 元の金額から引く (${price} - ${discountAmount})`
                ];
                break;
                
            case 'tax':
                let basePrice;
                const taxRate = 10; // 消費税は基本10%とする
                if (difficulty === 'easy') {
                    basePrice = getNonZeroEndInt(111, 999);
                } else if (difficulty === 'normal') {
                    basePrice = getNonZeroEndInt(1001, 4999);
                } else {
                    basePrice = getNonZeroEndInt(5001, 19999);
                }
                
                problemStr = `${basePrice}円 の税込価格（税率${taxRate}%）は？(小数切捨)`;
                const taxAmount = Math.floor(basePrice * (taxRate / 100));
                answer = basePrice + taxAmount;
                hints = [
                    `ステップ1: 10%の金額を出す (${basePrice} ÷ 10 = ${basePrice/10})`,
                    `ステップ2: 元の金額に足す (${basePrice} + ${taxAmount})`
                ];
                break;
        }

        return { problemStr, answer, hints };
    };

    // 初期化とUI更新
    const resetUI = () => {
        answerInput.value = '';
        answerInput.disabled = false;
        hintBtn.disabled = false;
        checkBtn.disabled = false;
        hintArea.classList.add('hidden');
        resultArea.classList.add('hidden');
        resultArea.className = 'result-message hidden';
        hintList.innerHTML = '';
        answerInput.focus();
    };

    // イベントリスナー
    generateBtn.addEventListener('click', () => {
        const problem = generateProblem();
        problemText.textContent = problem.problemStr;
        currentAnswer = problem.answer;
        currentHints = problem.hints;
        resetUI();
    });

    hintBtn.addEventListener('click', () => {
        hintList.innerHTML = '';
        currentHints.forEach(hint => {
            const li = document.createElement('li');
            li.textContent = hint;
            hintList.appendChild(li);
        });
        hintArea.classList.remove('hidden');
        hintBtn.disabled = true; // 一度見たら無効化
    });

    checkBtn.addEventListener('click', () => {
        const userAnswer = parseInt(answerInput.value, 10);
        
        resultArea.classList.remove('hidden', 'result-success', 'result-error');
        
        if (isNaN(userAnswer)) {
            resultArea.textContent = '数値を入力してください';
            resultArea.classList.add('result-error');
            return;
        }

        if (userAnswer === currentAnswer) {
            resultArea.textContent = '正解！ 🎉';
            resultArea.classList.add('result-success');
        } else {
            resultArea.textContent = `不正解... (正解は ${currentAnswer})`;
            resultArea.classList.add('result-error');
        }
    });

    // Enterキーで答え合わせ
    answerInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkBtn.click();
        }
    });
});
