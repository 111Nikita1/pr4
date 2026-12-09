class Shape {
  getArea() {
    throw new Error('getArea() должен быть переопределен');
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  getArea() {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }

  getArea() {
    return this.width * this.height;
  }
}

class Triangle extends Shape {
  constructor(base, height) {
    super();
    this.base = base;
    this.height = height;
  }

  getArea() {
    return 0.5 * this.base * this.height;
  }
}

function getTotalArea(shapes) {
  let total = 0;
  for (const shape of shapes) {
    total += shape.getArea();
  }
  return total;
}

const shapes = [
  new Circle(8),
  new Rectangle(3, 8),
  new Triangle(9, 2),
];

console.log('Суммарная площадь', getTotalArea(shapes));

class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  calculateBonus() {
    return 0;
  }
}

class Developer extends Employee {
  calculateBonus() {
    return this.salary * 0.1;
  }
}

class Designer extends Employee {
  constructor(name, salary, creativeBonus) {
    super(name, salary);
    this.creativeBonus = creativeBonus;
  }

  calculateBonus() {
    return this.creativeBonus;
  }
}

class Manager extends Employee {
  constructor(name, salary, teamSales) {
    super(name, salary);
    this.teamSales = teamSales;
  }

  calculateBonus() {
    return this.salary * 0.2 + this.teamSales * 0.05;
  }
}

function getTotalBonuses(employees) {
  let total = 0;
  for (const employee of employees) {
    total += employee.calculateBonus();
  }
  return total;
}

const employees = [
  new Developer('Леха', 153000),
  new Designer('Влад', 112300, 64440),
  new Manager('Ваня', 123200, 523400),
];

console.log('Все бонусы', getTotalBonuses(employees));

class NotificationSender {
  send(message) {
    throw new Error('Метод send(message) должен быть переопределен');
  }
}

class EmailSender extends NotificationSender {
  constructor(email) {
    super();
    this.email = email;
  }

  send(message) {
    console.log(`Отправлено на ${this.email}: "${message}"`);
  }
}

class SmsSender extends NotificationSender {
  constructor(phoneNumber) {
    super();
    this.phoneNumber = phoneNumber;
  }

  send(message) {
    console.log(`Отправлено на номер ${this.phoneNumber}: "${message}"`);
  }
}

class PushSender extends NotificationSender {
  constructor(userId) {
    super();
    this.userId = userId;
  }

  send(message) {
    console.log(`Отправлено пользователю ${this.userId}: "${message}"`);
  }
}

function notifyAll(senders, message) {
  for (const sender of senders) {
    sender.send(message);
  }
}

const senders = [
  new EmailSender('asdas@gmail.com'),
  new SmsSender('+7965545334'),
  new PushSender('12232123'),
];

notifyAll(senders);