function printSquare(n) {
  let result = "";
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n; j++) {
      row += "*";
    }
    result += row;
    if (i < n) {
      result += "\n";
    }
  }
  console.log(result);
  return result;
}

function printTriangle(n) {
  let result = "";
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
      row += "*";
    }
    result += row;
    if (i < n) {
      result += "\n";
    }
  }
  console.log(result);
  return result;
}

function printInvertedTriangle(n) {
  let result = "";
  for (let i = n; i >= 1; i--) {
    let row = "";
    for (let j = 1; j <= i; j++) {
      row += "*";
    }
    result += row;
    if (i > 1) {
      result += "\n";
    }
  }
  console.log(result);
  return result;
}

function printPyramid(n) {
  let result = "";
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let s = 1; s <= n - i; s++) {
      row += " ";
    }
    for (let j = 1; j <= 2 * i - 1; j++) {
      row += "*";
    }
    result += row;
    if (i < n) {
      result += "\n";
    }
  }
  console.log(result);
  return result;
}

function printDiamond(n) {
  let result = "";
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let s = 1; s <= n - i; s++) {
      row += " ";
    }
    for (let j = 1; j <= 2 * i - 1; j++) {
      row += "*";
    }
    result += row + "\n";
  }
  for (let i = n - 1; i >= 1; i--) {
    let row = "";
    for (let s = 1; s <= n - i; s++) {
      row += " ";
    }
    for (let j = 1; j <= 2 * i - 1; j++) {
      row += "*";
    }
    result += row;
    if (i > 1) {
      result += "\n";
    }
  }
  console.log(result);
  return result;
}

function printNumberPyramid(n) {
  let result = "";
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let s = 1; s <= n - i; s++) {
      row += " ";
    }
    for (let j = 1; j <= 2 * i - 1; j++) {
      row += i;
    }
    result += row;
    if (i < n) {
      result += "\n";
    }
  }
  console.log(result);
  return result;
}

function printPascalsTriangle(n) {
  let result = "";
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let s = 0; s < n - 1 - i; s++) {
      row += " ";
    }
    let val = 1;
    for (let j = 0; j <= i; j++) {
      row += val;
      if (j < i) {
        row += " ";
      }
      val = (val * (i - j)) / (j + 1);
    }
    result += row;
    if (i < n - 1) {
      result += "\n";
    }
  }
  console.log(result);
  return result;
}

function printHollowSquare(n) {
  let result = "";
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n; j++) {
      if (i === 1 || i === n || j === 1 || j === n) {
        row += "*";
      } else {
        row += " ";
      }
    }
    result += row;
    if (i < n) {
      result += "\n";
    }
  }
  console.log(result);
  return result;
}

function printHourglass(n) {
  let result = "";
  for (let i = n; i >= 1; i--) {
    let row = "";
    for (let s = 1; s <= n - i; s++) {
      row += " ";
    }
    for (let j = 1; j <= 2 * i - 1; j++) {
      row += "*";
    }
    result += row + "\n";
  }
  for (let i = 2; i <= n; i++) {
    let row = "";
    for (let s = 1; s <= n - i; s++) {
      row += " ";
    }
    for (let j = 1; j <= 2 * i - 1; j++) {
      row += "*";
    }
    result += row;
    if (i < n) {
      result += "\n";
    }
  }
  console.log(result);
  return result;
}

function printZigZag(n) {
  let result = "";
  for (let i = 1; i <= 3; i++) {
    let row = "";
    for (let j = 1; j <= n; j++) {
      if ((i + j) % 4 === 0 || (i === 2 && j % 4 === 0)) {
        row += "*";
      } else {
        row += " ";
      }
    }
    result += row;
    if (i < 3) {
      result += "\n";
    }
  }
  console.log(result);
  return result;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    printSquare,
    printTriangle,
    printInvertedTriangle,
    printPyramid,
    printDiamond,
    printNumberPyramid,
    printPascalsTriangle,
    printHollowSquare,
    printHourglass,
    printZigZag
  };
}
