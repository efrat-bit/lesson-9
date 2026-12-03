const book = {
  title: "מבוך הבדולח",
  author: "מיה קינן",
  pages: 320,
  price: 65
};

console.log(`${book.title} - ${book.pages}`);
book.inStock = true;
book.price = 55;


function bookCard(b) {
  return `<div style="border:2px solid #333;border-radius:10px;padding
  :10px 14px;width:200px;background:#fff;font-family:Arial,sans-serif">
    📘 <b>${b.title}</b><br>
    ${b.author}<br>
    ${b.pages} עמודים<br>
    💰 ${b.price} ש"ח
  </div>`;
}


function createBook(title, author, pages, price = 50) {
  return { title, author, pages, price };
}

const book2 = createBook("היא תשוב לנגן ", " רותי טננולד", 100);

function renderBooks() {
  document.body.innerHTML = `
    <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:12px">
      ${bookCard(book)}
      ${bookCard(book2)}
    </div>
    <button onclick="giveDiscount()">הנחה של 20%</button>
  `;
}

renderBooks();


function discount(b, percent) {
  b.price = Math.round(b.price * (1 - percent / 100));
}

function giveDiscount() {
  discount(book, 20);
  renderBooks();
}

function addOne(n) {
  n = n + 1;
  return n;
}

let x = 5;
addOne(x);
console.log("x אחרי addOne:", x);