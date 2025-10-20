import DataInput from "./DataInput";
import DataSelect from "./DataSelect";
class Resourse{
    constructor(quest = 1, theme = 0){
        this.quest  = quest;
        this.theme = theme;
        this.value = [];


        this.THEMES = {
            0: {
                "label":`Умовні оператори`,
                "tasks":{
                    1:{
                        "desc": `Написати програму, яка запитує вік користувача і виводить повідомлення: "Доступ дозволено", якщо користувачу 18 років і більше; "Доступ заборонено", якщо менше.`,
                        "onCalc": ()=>{return`${parseInt(this.value[0]) >= 18 ? "Доступ дозволено" : "Доступ заборонено"}`},
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Input value", "onChange":(v) => this.setValue(0,v)}),
                        ]
                    },
                    2:{
                        "desc": `Програма запитує у користувача ціле число і виводить повідомлення, чи є воно парним або непарним`,
                        "onCalc": ()=>{return`${parseInt(this.value[0]) % 2 == 0 ? "Число парне" : "Число не парне"}`},
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Input value", "onChange":(v) => this.setValue(0,v)}),
                        ]
                    },
                    3:{
                        "desc": `Вартість поїздки складається з 40 грн посадки + 10 грн за кожен кілометр. Якщо відстань більша за 20 км – нараховується знижка 20%. Програма повинна порахувати і вивести вартість поїздки.`,
                        "onCalc": ()=>{return`${this.value[0] > 20 ? (this.value[0]  * 10 + 40) - (this.value[0]  * 10 + 40) * 0.2 : (this.value[0] * 10 + 40)} грн`},
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Input value", "onChange":(v) => this.setValue(0,v)}),
                        ]
                    },
                    4:{
                        "desc": `Користувач вводить температуру в градусах Цельсія. Якщо вона нижче 0 – програма виводить "Мороз", від 0 до 20 – "Прохолодно", більше 20 – "Тепло".`,
                        "onCalc": ()=>{return`${this.value[0] < 0 ? "Мороз" : this.value[0] >= 0 && this.value[0] <= 20 ? "Прохолодно" : "Тепло"}`},
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Введіть температуру", "onChange":(v) => this.setValue(0,v)}),
                        ]
                    },
                    5:{
                        "desc": `Користувач вводить число від 0 до 100 (результат тесту). Програма виводить оцінку: 90-100 → "Відмінно"; 75-89 → "Добре"; 60-74 → "Задовільно"; 0-59 → "Незадовільно".`,
                        "onCalc": ()=>{return`${this.value[0] >= 90 && this.value[0] <= 100 ? "Відмінно" : this.value[0] >= 75 && this.value[0] <= 89 ? "Добре" : this.value[0] >= 60 && this.value[0] <= 74 ? "Задовільно" : this.value[0] >= 0 && this.value[0] <= 59 ? "Незадовільно" : "Num must be in range 0-100"}`},
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Введіть число", "min":0, "max":100, "onChange":(v) => this.setValue(0,v)}),
                        ]
                    },
                    6:{
                        "desc": `Програма запитує у користувача логін і пароль. Якщо логін = "admin" і пароль = "1234", то виводиться "Вхід дозволено", інакше – "Невірний логін або пароль".`,
                        "onCalc": ()=>{return`${this.value[0] == "admin" && this.value[1] == "1234" ? "Вхід дозволено" : "Невірний логін або пароль"}`},
                        "inputs": [
                            this.getDataInput("input",{"type":"text", "placeholder":"Введіть логін", "onChange":(v) => this.setValue(0,v)}),
                            this.getDataInput("input",{"type":"password", "placeholder":"Введіть пароль", "onChange":(v) => this.setValue(1,v)}),
                        ]
                    },
                    7:{
                        "desc": `Програма запитує швидкість авто. Якщо швидкість ≤ 50 – "Штрафу немає". Якщо швидкість від 51 до 70 – "Попередження". Якщо більше 70 – "Штраф".`,
                        "onCalc": ()=>{return`${this.value[0] >= 0 && this.value[0] <= 50 ? "Штрафу немає" : this.value[0] >= 51 && this.value[0] <= 70 ? "Попередження" : this.value[0] > 70 ? "Штраф" : "Num must be in from 0 to infinity"}`},
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Введіть швидкість", "onChange":(v) => this.setValue(0,v)}),
                        ]
                    },
                    8:{
                        "desc": `Користувач вводить число. Програма визначає: чи є воно додатнім, від'ємним або нулем`,
                        "onCalc": ()=>{return`${this.value[0] == 0 ? "Дорівнює нулю" : this.value[0] > 0 ? "Більше нуля" : "Менше нуля"}`},
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Введіть число", "onChange":(v) => this.setValue(0,v)}),
                        ]
                    },
                    9:{
                        "desc": `Базова ціна квитка – 150 грн. Якщо вік користувача < 12 років – знижка 50%. Якщо вік > 60 років – знижка 30%. В інших випадках – повна вартість.`,
                        "onCalc": ()=>{return`${this.value[0] < 12 ? 150 - 150 * 0.5 : this.value[0] > 60 ? 150 - 150 * 0.3 : 150} грн`},
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Введіть вік", "onChange":(v) => this.setValue(0,v)}),
                        ]
                    },
                    10:{
                        "desc": `Програма запитує назву фрукта ("яблуко", "банан", "груша"). У відповідь виводить ціну за 1 кг (наприклад: яблуко – 30 грн, банан – 50 грн, груша – 40 грн). Якщо введено інший фрукт – вивести "Такого товару немає".`,
                        "onCalc": ()=>{
                            const price = {"apple": 30, "banan": 50, "pear": 40}[this.value[0]];
                            return price ? `${price} грн за кг` : "Такого товару немає";
                        },
                        "inputs": [
                            this.getDataInput("dropdown",{"options":[{"value": "apple", "label": "яблуко"}, {"value": "banan", "label": "банан"}, {"value": "pear", "label": "груша"}, {"value": "melon", "label": "диня"}], "onChange":(v) => this.setValue(0,v)}),
                        ]
                    },
                    11:{
                        "desc": `Програма повинна перевіряти правильність вихідних даних і в випадку, якщо коефіцієнт при другому ступені невідомого дорівнює нулю, виводити відповідне повідомлення`,
                        "onCalc": ()=>{
                            const coefA = parseFloat(this.value[0]);
                            const coefB = parseFloat(this.value[1]);
                            const coefC = parseFloat(this.value[2]);
                            if (isNaN(coefA) || isNaN(coefB) || isNaN(coefC)) return "Введіть усі числа.";
                            if (coefA === 0) return "Коефіцієнт при другому ступені не може дорівнювати нулю.";
                            const D = coefB * coefB - 4 * coefA * coefC;
                            if (D < 0) return "Коренів немає в дійсних числах.";
                            else if (D === 0) {
                                const x = -coefB / (2 * coefA);
                                return `Рівняння має один корінь: x = ${x}`;
                            } else {
                                const x1 = (-coefB + Math.sqrt(D)) / (2 * coefA);
                                const x2 = (-coefB - Math.sqrt(D)) / (2 * coefA);
                                return `Рівняння має два корені: x1 = ${x1}, x2 = ${x2}`;
                            }
                        },
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Введіть a", "onChange":(v) => this.setValue(0,v)}),
                            this.getDataInput("input",{"type":"number", "placeholder":"Введіть b", "onChange":(v) => this.setValue(1,v)}),
                            this.getDataInput("input",{"type":"number", "placeholder":"Введіть c", "onChange":(v) => this.setValue(2,v)}),
                        ]
                    },
                    12:{
                        "desc": `Програма повинна вивести питання і три варіанти відповіді. Користувач повинен вибрати правильну відповідь і ввести його номер.
                        
<h4 style={{marginTop:0, marginBottom:5}}>2 + 4 = ?</h4>
        <h4 style={{marginTop:5, marginBottom:5}}>1. 5</h4>
        <h4 style={{marginTop:5, marginBottom:5}}>2. 6</h4>
        <h4 style={{marginTop:5, marginBottom:10}}>3. 8</h4>`,
                        "onCalc": ()=>{return`${this.value[0] == 2 ? "Правильно" : "Неправильно"}`},
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Введіть варіант", "onChange":(v) => this.setValue(0,v)}),
                        ]
                    }
                }
            },
            1: {
                "label":`Цикли`,
                "tasks":{
                    1:{
                        "desc": `Напишіть програму, яка виводить на екран квадрат Піфагора - таблицю множення.`,
                        "onCalc": ()=>{
                            let result = [];
                            for (let row = 1; row <= 10; row++) {
                                let line = [];
                                for (let col = 1; col <= 10; col++) {
                                    line.push(`${col} * ${row} = ${col * row}`);
                                }
                                result.push(line.join(' | '));
                            }
                            return result.join('\n');
                        },
                        "inputs": []
                    },
                    2:{
                        "desc": `Написати програму, яка перетворює введене користувачем десяткове число в двійкове.`,
                        "onCalc": ()=>{return`${parseInt(this.value[0]).toString(2)}`},
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Впишіть число", "onChange":(v) => this.setValue(0,v)}),
                        ]
                    },
                    3:{
                        "desc": `Написати програму, яка обчислює факторіал введеного з клавіатури числа.`,
                        "onCalc": ()=>{
                            const factorial = (n) => {
                                if (n < 0) return "Num must be in from 0 to infinity";
                                let result = 1;
                                for (let i = 2; i <= n; i++) {
                                    result *= i;
                                }
                                return result;
                            }
                            return `${factorial(this.value[0])}`;
                        },
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Впишіть число", "onChange":(v) => this.setValue(0,v)}),
                        ]
                    },
                    4:{
                        "desc": `Напишіть програму, яка перевіряє, чи є введене користувачем ціле число простим.`,
                        "onCalc": ()=>{
                            const isPrime = (n) => {
                                n = Number(n);
                                if (n <= 1) return false;
                                if (n === 2) return true;
                                if (n % 2 === 0) return false;
                                for (let i = 3; i <= Math.sqrt(n); i += 2) {
                                    if (n % i === 0) return false;
                                }
                                return true;
                            }
                            return `${isPrime(this.value[0])}`;
                        },
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Впишіть число", "onChange":(v) => this.setValue(0,v)}),
                        ]
                    },
                    5:{
                        "desc": `Написати програму, яка обчислює суму цифр цілого числа, введеного користувачем.`,
                        "onCalc": ()=>{
                            let result = 0;
                            this.value[0].split("").forEach(num => {
                                result += parseInt(num);
                            });
                            return `${result}`;
                        },
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Впишіть число", "onChange":(v) => this.setValue(0,v)}),
                        ]
                    },
                    6:{
                        "desc": `Користувач вводить ціле число. Програма повинна вивести число, записане у зворотному порядку (наприклад, 1234 → 4321).`,
                        "onCalc": ()=>{return`${this.value[0].split("").reverse().join("")}`},
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Впишіть число", "onChange":(v) => this.setValue(0,v)}),
                        ]
                    },
                    7:{
                        "desc": `Користувач вводить числа. Програма повинна знайти найбільше серед них.`,
                        "onCalc": ()=>{return`${Math.max(...this.value[0].split(" ").map(Number))}`},
                        "inputs": [
                            this.getDataInput("input",{"type":"text", "placeholder":"Впишіть числа", "onChange":(v) => this.setValue(0,v)}),
                        ]
                    },
                    8:{
                        "desc": `Програма обчислює суму парних і суму непарних чисел від 1 до n (n вводиться користувачем).`,
                        "onCalc": ()=>{
                            const calculate = (n) => {
                                if (isNaN(n) || n < 1) {
                                    return "Num must be in from 0 to infinity";
                                }
                                let sumEven = 0;
                                let sumOdd = 0;
                                for (let i = 1; i <= n; i++) {
                                    if (i % 2 === 0) {
                                        sumEven += i;
                                    } else {
                                        sumOdd += i;
                                    }
                                }
                                return `Сумма парних: ${sumEven}, Сумма непарних: ${sumOdd}`;
                            }
                            return `${calculate(this.value[0])}`;
                        },
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Впишіть число", "onChange":(v) => this.setValue(0,v)}),
                        ]
                    },
                    9:{
                        "desc": `Написати програму, яка обчислює число a у степені n (a і n вводяться користувачем, n ≥ 0)`,
                        "onCalc": ()=>{return`${this.value[1] >= 0 ? this.value[0] ** this.value[1] : "Num must be in from 0 to infinity"}`},
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Впишіть число a", "onChange":(v) => this.setValue(0,v)}),
                            this.getDataInput("input",{"type":"number", "min":0, "placeholder":"Впишіть число n", "onChange":(v) => this.setValue(1,v)}),
                        ]
                    },
                    10:{
                        "desc": `Користувач вводить два числа. Програма повинна знайти їхній найменший спільний кратне.`,
                        "onCalc": ()=>{
                            const gcd = (a, b) => {
                                while (b !== 0) {
                                    const temp = b;
                                    b = a % b;
                                    a = temp;
                                }
                                return a;
                            }
                            return `${(this.value[0] === 0 || this.value[1] === 0) ? "НСК для 0 не визначене" : Math.abs(this.value[0] * this.value[1]) / gcd(this.value[0], this.value[1])}`;
                        },
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Впишіть число", "onChange":(v) => this.setValue(0,v)}),
                            this.getDataInput("input",{"type":"number", "min":0, "placeholder":"Впишіть число", "onChange":(v) => this.setValue(1,v)}),
                        ]
                    },
                    11:{
                        "desc": `Програма виводить на екран прямокутний трикутник із символів *, кількість рядків вводиться користувачем.`,
                        "onCalc": ()=>{
                            let result = "";
                            for (let i = 1; i <= this.value[0]; i++) {
                                result += '*'.repeat(i) + '\n';
                            }
                            return result;
                        },
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Впишіть кількість рядків", "onChange":(v) => this.setValue(0,v)}),
                        ]
                    },
                    12:{
                        "desc": `Користувач вводить ціле число. Програма повинна знайти і вивести всі його дільники.`,
                        "onCalc": ()=>{
                            const find = (n) => {
                                const divisors = [];
                                for (let i = 1; i <= Math.abs(n); i++) {
                                    if (n % i === 0) {
                                        divisors.push(i);
                                    }
                                }
                                return divisors;
                            }
                            return `${this.value[0] != 0 ? find(this.value[0]).join(', ') : "infinity"}`;
                        },
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Впишіть число", "onChange":(v) => this.setValue(0,v)}),
                        ]
                    }
                }
            },
            2: {
                "label":`Функції`,
                "tasks":{
                    1:{
                        "desc": `Написати функцію “Procent”, яка повертає відсоток від отриманого в якості аргументу числа.`,
                        "onCalc": ()=>{
                            return `${this.value[1]}% від ${this.value[0]} = ${this.value[0] * this.value[1] / 100}`;
                        },
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Впишіть число", "onChange":(v) => this.setValue(0,v)}),
                            this.getDataInput("input",{"type":"number", "placeholder":"Впишіть відсоток", "onChange":(v) => this.setValue(1,v)})
                        ]
                    },
                    2: {
                        "desc": `Напишіть програму, яка виводить таблицю факторіалів чисел від 1 до 10.`,
                        "onCalc": () => {
                            const factorial = (n) => {
                                if (n < 0) return "Число повинно бути невід’ємним";
                                let result = 1;
                                for (let i = 2; i <= n; i++) {
                                    result *= i;
                                }
                                return result;
                            };

                            let result = [];
                            for (let i = 1; i <= 10; i++) {
                                result.push(`${i}! = ${factorial(i)}`);
                            }

                            return result.join('\n');
                        },
                        "inputs": []
                    },
                    3: {
                        "desc": `Напишіть програму, яка приймає текстовий рядок і виводить: кількість символів, слів та голосних літер.`,
                        "onCalc": () => {
                            const analyzeText = (text) => {
                                const charCount = text.length;
                                const words = text.trim().split(/\s+/).filter(word => word.length > 0);
                                const wordCount = words.length;
                                const vowels = text.match(/[aeiouаеєиіїоуюяAEIOUАЕЄИІЇОУЮЯ]/g);
                                const vowelCount = vowels ? vowels.length : 0;
                                return { characters: charCount, words: wordCount, vowels: vowelCount };
                            };

                            const result = analyzeText(this.value[0] || "");
                            return `Кількість символів: ${result.characters}\nКількість слів: ${result.words}\nКількість голосних: ${result.vowels}`;
                        },
                        "inputs": [
                            this.getDataInput("input", {
                                "type": "text",
                                "placeholder": "Введіть текст",
                                "onChange": (v) => this.setValue(0, v)
                            })
                        ]
                    },
                    4: {
                        "desc": `Напишіть програму, яка перетворює температуру між Цельсієм і Фаренгейтом. Якщо scale = "C", то з Цельсія у Фаренгейти, якщо "F" — з Фаренгейта у Цельсії.`,
                        "onCalc": () => {
                            return `${this.value[1] === 'C'? (this.value[0] * 9/5 + 32).toFixed(2) : ((this.value[0] - 32) * 5/9).toFixed(2)} ${this.value[1] === "C" ? "F" : "C"}`
                        },
                        "inputs": [
                            this.getDataInput("input", {"type": "number","placeholder": "Введіть температуру","onChange": (v) => this.setValue(0, parseFloat(v))}),
                            this.getDataInput("dropdown",{"options":[{"value": "F", "label": "Фаренгейт"}, {"value": "C", "label": "Цельсія"}], "onChange":(v) => this.setValue(1,v)}),
                        ]
                    },
                    5:{
                        "desc": `Користувач вводить число від 0 до 100 (результат тесту). Програма виводить оцінку: 90-100 → "Відмінно"; 75-89 → "Добре"; 60-74 → "Задовільно"; 0-59 → "Незадовільно".`,
                        "onCalc": ()=>{return`${this.value[0] >= 90 && this.value[0] <= 100 ? "Відмінно" : this.value[0] >= 75 && this.value[0] <= 89 ? "Добре" : this.value[0] >= 60 && this.value[0] <= 74 ? "Задовільно" : this.value[0] >= 0 && this.value[0] <= 59 ? "Незадовільно" : "Num must be in range 0-100"}`},
                        "inputs": [
                            this.getDataInput("input",{"type":"number", "placeholder":"Введіть число", "min":0, "max":100, "onChange":(v) => this.setValue(0,v)}),
                        ]
                    },
                    6: {
                        "desc": `Напишіть програму, яка генерує випадковий пароль заданої довжини з цифр, великих і малих літер.`,
                        "onCalc": () => {
                            const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
                            let password = "";

                            for (let i = 0; i < this.value[0]; i++) {
                                const randomIndex = Math.floor(Math.random() * chars.length);
                                password += chars[randomIndex];
                            }

                            return `${password}`;
                        },
                        "inputs": [
                            this.getDataInput("input", {"type": "number","placeholder": "Введіть довжину пароля","onChange": (v) => this.setValue(0, parseInt(v))})
                        ]
                    },
                    7: {
                        "desc": `Напишіть програму, яка приймає три числа і повертає найбільше з них.`,
                        "onCalc": () => {
                            const [a, b, c] = this.value;
                            return a > b ? (a > c ? a : c) : (b > c ? b : c);
                        },
                        "inputs": [
                            this.getDataInput("input", { "type": "number", "placeholder": "Перше число", "onChange": (v) => this.setValue(0, parseFloat(v)) }),
                            this.getDataInput("input", { "type": "number", "placeholder": "Друге число", "onChange": (v) => this.setValue(1, parseFloat(v)) }),
                            this.getDataInput("input", { "type": "number", "placeholder": "Третє число", "onChange": (v) => this.setValue(2, parseFloat(v)) })
                        ]
                    },
                    8: {
                        "desc": `Напишіть програму, яка повертає кількість цифр у заданому числі.`,
                        "onCalc": () => {
                            const n = Math.abs(this.value[0]);
                            return n === 0 ? 1 : n.toString().length;
                        },
                        "inputs": [
                            this.getDataInput("input", {"type": "number","placeholder": "Введіть число","onChange": (v) => this.setValue(0, parseFloat(v))})
                        ]
                    },
                    9: {
                        "desc": `Напишіть програму, яка обчислює суму всіх чисел у діапазоні від a до b (включно).`,
                        "onCalc": () => {
                            let s = 0;
                            for (let i = this.value[0]; i <= this.value[1]; i++) s += i;
                            return s;
                        },
                        "inputs": [
                            this.getDataInput("input", { "type": "number", "placeholder": "a", "onChange": (v) => this.setValue(0, parseFloat(v)) }),
                            this.getDataInput("input", { "type": "number", "placeholder": "b", "onChange": (v) => this.setValue(1, parseFloat(v)) })
                        ]
                    },
                    10: {
                        "desc": `Напишіть програму, яка перевіряє, чи є рядок паліндромом.`,
                        "onCalc": () => {
                            const str = this.value[0].toString().toLowerCase();
                            return `${str === str.split('').reverse().join('')}`;
                        },
                        "inputs": [
                            this.getDataInput("input", {"type": "text","placeholder": "Введіть рядок","onChange": (v) => this.setValue(0, v)})
                        ]
                    },
                    11: {
                        "desc": `Напишіть функцію "Dohid", яка обчислює дохід за вкладом.`,
                        "onCalc": () => {
                            return this.value[0] * (this.value[1] / 100) * (this.value[2] / 365);
                        },
                        "inputs": [
                            this.getDataInput("input", { "type": "number", "placeholder": "Величина вкладу", "onChange": (v) => this.setValue(0, parseFloat(v)) }),
                            this.getDataInput("input", { "type": "number", "placeholder": "Річна ставка (%)", "onChange": (v) => this.setValue(1, parseFloat(v)) }),
                            this.getDataInput("input", { "type": "number", "placeholder": "Термін (дні)", "onChange": (v) => this.setValue(2, parseFloat(v)) })
                        ]
                    },
                    12: {
                        "desc": `Написати функцію “Frame”, яка виводить на екран рамку. Як параметри функції повинні передаватися координати лівого верхнього кута і розмір рамки.`,
                        "onCalc": () => {},
                        "inputs": []
                    },
                    13: {
                        "desc": `Напишіть функцію, яка обчислює значення a^b.`,
                        "onCalc": () => {
                            return Math.pow(this.value[0], this.value[1]);
                        },
                        "inputs": [
                            this.getDataInput("input", { "type": "number", "placeholder": "a", "onChange": (v) => this.setValue(0, parseFloat(v)) }),
                            this.getDataInput("input", { "type": "number", "placeholder": "b", "onChange": (v) => this.setValue(1, parseFloat(v)) })
                        ]
                    },
                    14: {
                        "desc": `Напишіть функцію, що розв’язує квадратне рівняння ax^2 + bx + c = 0.`,
                        "onCalc": () => {
                            const [a, b, c] = this.value;
                            if (a === 0) return b === 0 ? [] : [-c / b];

                            const D = b*b - 4*a*c;

                            if (D < 0) return `D < 0`; 
                            if (D === 0) return `${[-b / (2*a)]}`; 
                            return `${[
                                (-b + Math.sqrt(D)) / (2*a),
                                (-b - Math.sqrt(D)) / (2*a)
                            ]}`;
                        },
                        "inputs": [
                            this.getDataInput("input", { "type": "number", "placeholder": "a", "onChange": (v) => this.setValue(0, parseFloat(v)) }),
                            this.getDataInput("input", { "type": "number", "placeholder": "b", "onChange": (v) => this.setValue(1, parseFloat(v)) }),
                            this.getDataInput("input", { "type": "number", "placeholder": "c", "onChange": (v) => this.setValue(2, parseFloat(v)) })
                        ]
                    },
                    15: {
                        "desc": `Напишіть функцію, яка обчислює об’єм і площу поверхні паралелепіпеда.`,
                        "onCalc": () => {
                            const [a, b, c] = this.value;
                            const volume = a * b * c;
                            const surface = 2 * (a*b + a*c + b*c);
                            return `Об'єм: ${volume}, Площа: ${surface}`;
                        },
                        "inputs": [
                            this.getDataInput("input", { "type": "number", "placeholder": "a", "onChange": (v) => this.setValue(0, parseFloat(v)) }),
                            this.getDataInput("input", { "type": "number", "placeholder": "b", "onChange": (v) => this.setValue(1, parseFloat(v)) }),
                            this.getDataInput("input", { "type": "number", "placeholder": "c", "onChange": (v) => this.setValue(2, parseFloat(v)) })
                        ]
                    }
                }
            }
        };
        
    }

    setValue = (num, newValue) => {
        this.value[num] = newValue
    }

    getDataInput = (type,props) => {
        let result;
        if (type == "input"){
            result = (<><DataInput props={{type: props["type"], placeholder: props["placeholder"]}} onChange={props["onChange"]}/><br/></>)
        }else if (type == "dropdown"){
            result = (<><DataSelect options={props["options"]} onChange={props["onChange"]}/><br/></>)
        }
        return result
        
    }

    
     
}

export default Resourse