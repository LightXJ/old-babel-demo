// 这个文件演示了老版本Babel不支持新语法的编译错误
// 使用Babel 6.x不支持的语法，编译时就会报错

console.log('演示老版本Babel编译错误...\n');

// ES2016的指数运算符，babel6.x起支持，编译时不报错
// console.log( 3 ** 4);

// ES2017的async/await，babel7.x起才支持，babel6.x不支持，编译时会报错
// async function test() {
//   return 'async/await';
// }
// console.log(await test());

// ES2018的Rest/Spread属性，babel6.x不支持，编译时会报错
// const { a, b, ...c } = { a: 1, b: 2, c: 3, d: 4 };
// console.log(a, b, c);

// ES2019的flat，babel6.x虽然不支持，但是因为它是新增方法，所以编译时不报错，但是缺少对应的polyfill，到不支持的浏览器里会报错
const arr = [1, 2, [3, 4]];
console.log(arr.flat());

// ES2020的可选链操作符，Babel 6.x 不支持这个语法，编译时会报错
const obj = { user: { name: 'John' } };
const userName = obj?.user?.name;
console.log('用户名:', userName);

// 2. 使用空值合并操作符 (?? - ES2020)  
// Babel 6.x 不支持这个语法，编译时会报错
const defaultValue = null ?? '默认值';
console.log('默认值:', defaultValue);

// 3. 使用BigInt (ES2020)
// Babel 6.x 不支持这个语法，编译时会报错
const bigNumber = 123n;
console.log('大数:', bigNumber);
