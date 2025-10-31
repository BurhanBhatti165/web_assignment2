
function moveZeroes(nums) {
    let write_pos = 0;
    
    // First pass: move all non-zero elements to the front
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== 0) {
            nums[write_pos] = nums[i];
            write_pos++;
        }
    }    
    // Second pass: fill the remaining positions with zeros
    for (let i = write_pos; i < nums.length; i++) {
        nums[i] = 0;
    }
    
    return nums;
}
   
    let nums1 = [0, 1, 0, 3, 12];
    console.log(`Input: ${JSON.stringify(nums1)}`);
    moveZeroes(nums1);
    console.log(`Output: ${JSON.stringify(nums1)}`);
    console.log();
    
    let nums2 = [0];
    console.log(`Input: ${JSON.stringify(nums2)}`);
    moveZeroes(nums2);
    console.log(`Output: ${JSON.stringify(nums2)}`);
    console.log();
    
    let nums3 = [0, 0, 1, 0];
    console.log(`Input: ${JSON.stringify(nums3)}`);
    moveZeroes(nums3);
    console.log(`Output: ${JSON.stringify(nums3)}`);



