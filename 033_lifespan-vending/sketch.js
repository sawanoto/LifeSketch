function setup() {
  createCanvas(62, 52).parent('mark');
  noLoop();
  const mascot = new Marpan25D({id: 'vending', autoBlink: false});
  mascot.drawAt(31, 27, {bodyWidth: 40, bodyHeight: 37});
}

const products = document.querySelector('#products');
const money = document.querySelector('#money');
const refund = document.querySelector('#refund');
const message = document.querySelector('#status');
const yen = amount => amount.toLocaleString('ja-JP') + '円';
let balance = 0;
let days = 0;

const choices = [1, 3, 7, 10, 30, 365].map(count => {
  const price = count * 100;
  const button = document.createElement('button');
  button.innerHTML = `<span>${count}<small>日</small></span><b>${yen(price)}</b>`;
  button.onclick = () => {
    if (balance < price) return;
    balance -= price;
    days += count;
    update(`${count}日分を購入しました`);
  };
  products.append(button);
  return {button, price};
});

for (const amount of [100, 500, 1000, 10000]) {
  const button = document.createElement('button');
  button.textContent = yen(amount);
  button.onclick = () => {
    balance += amount;
    update('');
  };
  money.append(button);
}

refund.onclick = () => {
  const returned = balance;
  balance = 0;
  update(yen(returned) + 'を返却しました');
};

document.querySelector('#reset').onclick = () => {
  balance = days = 0;
  update('');
};

function update(text) {
  document.querySelector('#balance').value = yen(balance);
  document.querySelector('#days').value = days.toLocaleString('ja-JP') + '日';
  for (const {button, price} of choices) button.disabled = balance < price;
  refund.disabled = balance === 0;
  message.textContent = text;
}
update('');
