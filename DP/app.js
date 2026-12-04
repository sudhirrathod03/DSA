function fib(n) {
  if (n == 0 || n == 1) {
    return n;
  }

  return fib(n - 1) + fib(n - 2);
}

// console.log(fib(127));

//dp
let n = 127;
let dp = Array.from({ length: n + 1 }).fill(0);

function fibonacci(n, dp) {
  if (n == 0 || n == 1) {
    return n;
  }

  if (dp[n] !== 0) {
    return dp[n];
  }

  dp[n] = fibonacci(n - 1, dp) + fibonacci(n - 2, dp);
  return dp[n];
}

function tribonaccitri(n, dp) {
  if (n == 0) {
    return 0;
  }
  if (n <= 2) {
    return 1;
  }

  if (dp[n] !== 0) {
    return dp[n];
  }
  dp[n] = tribonaccitri(n - 1, dp) + tribonaccitri(n - 2, dp) + tribonaccitri(n - 3, dp);
  return dp[n];
}

function tribonacciTabulation(n){

  let dp = Array.from({length:n+1})
  dp[0] = 0;
  dp[1] = 1;
  dp[2] = 1;

  for(let i=3;i<=n;i++){
    dp[i] = dp[i-1] + dp[i-2] + dp[i-3];
  }
  console.log(dp[n]);
  


}

tribonacciTabulation(5)

var minCostClimbingStairs = function(cost) {
    cost.push(0);

    for (let i = cost.length - 4; i >= 0; i--) {
        cost[i] += Math.min(cost[i + 1], cost[i + 2]);
    }

    return Math.min(cost[0], cost[1]);    
};
function maxMoney(nums, idx, dp) {
    if (idx >= nums.length) {
        return 0;
    }
    if (dp[idx] !== -1) {
        return dp[idx];
    }
    
    const rob = nums[idx] + maxMoney(nums, idx + 2, dp);
    const skip = maxMoney(nums, idx + 1, dp);
    
    return dp[idx] = Math.max(rob, skip);
}

function rob(nums) {
  const n = nums.length;
  if (n === 0) return 0; 
  if (n === 1) return nums[0];

  const dp = new Array(n);
  dp[0] = nums[0];
  dp[1] = Math.max(nums[0], nums[1]);

  for (let i = 2; i < n; i++) {
    dp[i] = Math.max(dp[i - 2] + nums[i], dp[i - 1]);
  }

  return dp[n - 1];
}

