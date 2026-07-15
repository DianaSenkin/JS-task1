function bubbleSort(arr) {
    let sortedArr = [...arr]; 
    let n = sortedArr.length;
    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - 1 - i; j++) {
            if (sortedArr[j] > sortedArr[j + 1]) {
                let temp = sortedArr[j];
                sortedArr[j] = sortedArr[j + 1];
                sortedArr[j + 1] = temp;
                swapped = true;
            }
        }
        if (!swapped) break;
    }
    return sortedArr;
}

function selectionSort(arr) {
    let sortedArr = [...arr];
    let n = sortedArr.length;
    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;
        for (let j = i + 1; j < n; j++) {
            if (sortedArr[j] < sortedArr[minIndex]) {
                minIndex = j;
            }
        }
        if (minIndex !== i) {
            let temp = sortedArr[i];
            sortedArr[i] = sortedArr[minIndex];
            sortedArr[minIndex] = temp;
        }
    }
    return sortedArr;
}

function insertionSort(arr) {
    let sortedArr = [...arr];
    let n = sortedArr.length;
    for (let i = 1; i < n; i++) {
        let current = sortedArr[i];
        let j = i - 1;
        while (j >= 0 && sortedArr[j] > current) {
            sortedArr[j + 1] = sortedArr[j];
            j--;
        }
        sortedArr[j + 1] = current;
    }
    return sortedArr;
}

function processSort(algorithmType) {
    const inputElement = document.getElementById('numberInput');
    const resultBox = document.getElementById('resultBox');
    const timeBadge = document.getElementById('timeBadge');

    let rawInput = inputElement.value.trim();

    if (!rawInput) {
        resultBox.innerHTML = `<span class="error-text">Помилка: рядок порожній!</span>`;
        timeBadge.classList.add('hidden');
        return;
    }

    let numberArray = rawInput.split(',')
        .map(item => item.trim())
        .filter(item => item !== '' && !isNaN(item))
        .map(Number);

    if (numberArray.length === 0) {
        resultBox.innerHTML = `<span class="error-text">Помилка: введіть коректні числа через кому!</span>`;
        timeBadge.classList.add('hidden');
        return;
    }

    let sortedArray = [];
    let algoName = "";

    const startTime = performance.now();

    if (algorithmType === 'bubble') {
        sortedArray = bubbleSort(numberArray);
        algoName = "Bubble Sort";
    } else if (algorithmType === 'selection') {
        sortedArray = selectionSort(numberArray);
        algoName = "Selection Sort";
    } else if (algorithmType === 'insertion') {
        sortedArray = insertionSort(numberArray);
        algoName = "Insertion Sort";
    }

    const endTime = performance.now();
    const duration = (endTime - startTime).toFixed(4);

    resultBox.innerHTML = `
        <div style="color: #94a3b8; font-size: 14px; margin-bottom: 8px;">
            Оброблено методом <b>${algoName}</b>:
        </div>
        <div class="num-wrapper">
            ${sortedArray.map(num => `<span class="num-badge">${num}</span>`).join('')}
        </div>
    `;

    timeBadge.textContent = `Час: ${duration} ms`;
    timeBadge.classList.remove('hidden');
}

function generateRandomNumbers() {
    const inputElement = document.getElementById('numberInput');
    const randomArray = [];
    
    for (let i = 0; i < 10; i++) {
        const randomNumber = Math.floor(Math.random() * 101) - 50;
        randomArray.push(randomNumber);
    }
    
    inputElement.value = randomArray.join(', ');
}
