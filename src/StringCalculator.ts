export class StringCalculator {
    add(numbers: string): number {
        if (!numbers || numbers.length === 0) {
            return 0;
        }

        let delimiter = ',';
        let expression = numbers;

        if (numbers.startsWith('//')) {
            const newlineIndex = numbers.indexOf('\n');
            delimiter = numbers.substring(2, newlineIndex);
            expression = numbers.substring(newlineIndex + 1);
        }

        const parts = expression.split(delimiter);
        let sum = 0;
        const negatives: string[] = [];

        for (let i = 0; i < parts.length; i++) {
            const part = parts[i].trim();
            if (part === '') {
                continue;
            }
            const value = parseInt(part, 10);
            if (value < 0) {
                negatives.push(part);
                continue;
            }
            sum += value;
        }

        if (negatives.length > 0) {
            throw new Error(`Nombres negatifs interdits : ${negatives.join(', ')}`);
        }

        return sum;
    }
}
