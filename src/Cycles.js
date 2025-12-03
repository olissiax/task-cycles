/*
  В функцию rangeSum() приходят два целых неотрицательных числа.
  Используя цикл for, просуммируйте все четные числа в диапазоне между этими значениями (включительно)
  и верните итоговый результат.
*/
export function rangeSum(start, end) {
    let sum = 0;

    // Определяем границы диапазона
    const x = Math.min(start, end);
    const y = Math.max(start, end);

    // Используем цикл for как требуется
    for (let i = x; i <= y; i++) {
        if (i % 2 === 0) {
            // Проверяем четность
            sum += i;
        }
    }

    return sum;
}

/*
  В функцию iterationCount() приходит неотрицательное число.
  Используя цикл while, выполняйте деление этого числа на два до тех пор, пока результат деления больше 0.1
  и верните количество потребовавшихся итераций (т.е. сколько раз пришлось выполнить деление).
*/
export function iterationCount(a) {
    let count = 0;
    let current = a;

    // Используем цикл while как требуется
    while (current > 0.1) {
        current = current / 2;
        count++;
    }

    return count;
}

/*
  В функцию symbolsReplace() приходит строка текста.
  Используя цикл do while, замените в тексте каждый третий символ на символ нижнего подчеркивания
  и верните итоговый результат.
*/
export function symbolsReplace(message) {
    if (!message) return ''; // Обработка пустой строки

    let result = '';
    let i = 0;

    // Используем цикл do while как требуется
    do {
        // Индексация с 0, поэтому каждый третий: (i+1) % 3 === 0
        if ((i + 1) % 3 === 0) {
            result += '_';
        } else {
            result += message[i];
        }
        i++;
    } while (i < message.length);

    return result;
}
