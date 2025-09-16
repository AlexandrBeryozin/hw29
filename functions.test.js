
const { ageClassification, weekFn } = require('./functions')

describe('ageClassification', () => {
    test('Повертає null для від’ємних чисел', () => {
        expect(ageClassification(-1)).toBeNull()
    })

    test('Дитинство (0–24)', () => {
        expect(ageClassification(0)).toBe('Дитинство')
        expect(ageClassification(1)).toBe('Дитинство')
        expect(ageClassification(24)).toBe('Дитинство')
    })

    test('Молодість (24.01–44)', () => {
        expect(ageClassification(24.01)).toBe('Молодість')
        expect(ageClassification(44)).toBe('Молодість')
    })

    test('Зрілість (44.01–65)', () => {
        expect(ageClassification(44.01)).toBe('Зрілість')
        expect(ageClassification(65)).toBe('Зрілість')
    })

    test('Старість (65.1–75)', () => {
        expect(ageClassification(65.1)).toBe('Старість')
        expect(ageClassification(75)).toBe('Старість')
    })

    test('Довголіття (75.01–90)', () => {
        expect(ageClassification(75.01)).toBe('Довголіття')
        expect(ageClassification(90)).toBe('Довголіття')
    })

    test('Рекорд (90.01–122)', () => {
        expect(ageClassification(90.01)).toBe('Рекорд')
        expect(ageClassification(122)).toBe('Рекорд')
    })

    test('null для значень >122', () => {
        expect(ageClassification(122.01)).toBeNull()
        expect(ageClassification(150)).toBeNull()
    })
})
// console.log('    -1 :', ageClassification(-1)) // -1 : null
// console.log('     0 :', ageClassification(0)) // 0 : null
// console.log('     1 :', ageClassification(1)) // 1 : Дитинство
// console.log('    24 :', ageClassification(24)) // 24 : Дитинство
// console.log(' 24.01 :', ageClassification(24.01)) // 24.01 : Молодість
// console.log('    44 :', ageClassification(44)) // 44 : Молодість
// console.log(' 44.01 :', ageClassification(44.01)) // 44.01 : Зрілість
// console.log('    65 :', ageClassification(65)) // 65 : Зрілість
// console.log('  65.1 :', ageClassification(65.1)) // 65.1 : Старість
// console.log('    75 :', ageClassification(75)) // 75 : Старість
// console.log(' 75.01 :', ageClassification(75.01)) // 75.01 : Довголіття
// console.log('    90 :', ageClassification(90)) // 90 : Довголіття
// console.log(' 90.01 :', ageClassification(90.01)) // 90.01 : Рекорд
// console.log('   122 :', ageClassification(122)) // 122 : Рекорд
// console.log('122.01 :', ageClassification(122.01)) // 122.01 : null
// console.log('   150 :', ageClassification(150)) // 150 : null


/**3. Тестування функції weekFn(cond): Напишіть тести для функції weekFn(cond), що повертає назву дня тижня за заданим числом.
    Тест повинен переконатися, що функція коректно повертає назви для чисел від 1 до 7, та повертає null для невідповідних значень (наприклад, 9, 1.5, '2').**/

describe('weekFn', () => {
    test('Повертає правильний день для чисел 1–7', () => {
        expect(weekFn(1)).toBe('Понеділок')
        expect(weekFn(2)).toBe('Вівторок')
        expect(weekFn(3)).toBe('Середа')
        expect(weekFn(4)).toBe('Четвер')
        expect(weekFn(5)).toBe('П\'ятниця')
        expect(weekFn(6)).toBe('Субота')
        expect(weekFn(7)).toBe('Неділя')
    })

    test('Повертає null для некоректних значень', () => {
        expect(weekFn(9)).toBeNull()
        expect(weekFn(1.5)).toBeNull()
        expect(weekFn('2')).toBeNull()
        expect(weekFn(0)).toBeNull()
        expect(weekFn(-3)).toBeNull()
    })
})


//console.log(weekFn(1))   // 'Понеділок'
//console.log(weekFn(3))   // 'Середа'
//console.log(weekFn(7))   // 'Неділя'
//console.log(weekFn(9))   // null
//console.log(weekFn(1.5)) // null
//console.log(weekFn('2')) // null

