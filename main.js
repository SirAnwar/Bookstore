let Library = [
  ["1", "Start with why", "Simon Sinek", 88.0, 13],
  ["2", "But how do it know", "J.Clark Scott", 59.9, 22],
  ["3", "Clean Code", "Robert Cecil Martin", 50.0, 5],
  ["4", "Zero to One", "Peter Thiel", 45.0, 12],
  ["5", "You don't know JS", "Kely Simpson", 39.9, 9]
];
Library.push(["6", "Grokking Algorithms", "Aditya Bhargava", 40.0, 10]);


Library.splice(1,1);

function sellBook(title, quantity, balance) {
  for(let i = 0; i < Library.length; i++) {
    if(Library[i][1] === title) {
      let totalPrice = quantity * Library[i][3]; 
      if(Library[i][4] >= quantity && balance >= totalPrice) {
        Library[i][4] -= quantity;
        console.log("Book: " + title + "total: " + totalPrice);
        return;
      }
    }
  }
}

sellBook("Zero to One", 4, 200);

console.log(Library);

