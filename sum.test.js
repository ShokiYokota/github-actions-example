const sum = require("./sum");

test ("1 + 2 = 3 の 足し算テスト", () =>{
  expect(sum(1,2)).toBe(3);
})