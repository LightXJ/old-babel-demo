// 这个文件演示了老版本Babel不支持Promise.try的情况
// Promise.try 是ES2018引入的，但老版本Babel不会转换它

console.log('演示老版本Babel不支持Promise.try...\n');

// 直接使用Promise.try，这会在运行时报错
// 因为老版本Babel不会转换这个语法，而Node.js也不支持Promise.try
Promise.try(function () {
  console.log('在Promise.try中执行同步代码');
  return '同步结果';
}).then(function (result) {
  console.log('Promise.try结果:', result);
}).catch(function (error) {
  console.log('Promise.try错误:', error);
});