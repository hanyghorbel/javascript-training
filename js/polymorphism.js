
class PaymentStrategy {
  pay(){
    throw new Error("pay should be redefined")
  }
}
class CardPayment extends PaymentStrategy{
  constructor() {
    super();
  }

  pay(amount){
    return amount * 0.01
  }
}
class PayPalPayment extends PaymentStrategy{
  constructor() {
    super();
  }
  pay(amount){
    return amount * 0.03
  }
}
class CryptoPayment extends PaymentStrategy{
  constructor() {
    super();
  }
  pay(amount){
    return amount * 0.05
  }
}
class PaymentProcessor{
  constructor(paymentStrategy) {
    this.paymentStrategy=paymentStrategy;
  }
  pay(amount){
    return this.paymentStrategy.pay(amount);
  }
}
console.log(new PaymentProcessor(new CryptoPayment()).pay(500))
