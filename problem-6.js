
var experience = 30;
var startingSalary = 45000;

for (var year = 1; year <= experience; year++) {
  var increase = startingSalary * 0.05;
  startingSalary = startingSalary + increase;
}
console.log(startingSalary.toFixed(2));
