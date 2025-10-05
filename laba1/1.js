function sumArray(nums) {
  let sum = 0;
  for(const num of nums) {
    sum += num;
  }
  return sum;
}

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
console.log(sumArray(numbers));