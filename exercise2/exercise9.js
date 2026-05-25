// function calculateMatrixSum(matrix) {
//   var sum = 0;
//   for (var i = 0; i < matrix.length; i++)
//     for (var j = 0; j < matrix[i].length; j++)
//       sum += matrix[i][j];
//   return sum;
// }

function calculateMatrixSum(matrix) {
  let sum = 0;

  matrix.forEach((nestedMatrix) => {
    nestedMatrix.forEach((element) => {
      sum += element;
    });
  });

  return sum;
}

// console.log(
//   calculateMatrixSum([
//     [3, 4, 5],
//     [3, 5, 6],
//   ]),
// );
