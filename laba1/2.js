function findMax(nums) {

    let max = nums[0];
    for (const num of nums) {
        if (num > max) {
            max = num;
        }
    }
    return max;
}

console.log(findMax([-5, -2, -10]));   