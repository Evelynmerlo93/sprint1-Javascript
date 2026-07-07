test("02_arrow-1: pot substituir funcions tradicionals", () => {
  let fnMultiply, arrowMultiply;

  fnMultiply = function (a, b) {
    return a * b;
  };

  arrowMultiply = (a, b) => {
    return a * b;
  };

  expect(fnMultiply(5, 5)).toBe(arrowMultiply(5, 5));
});

test("02_arrow-2: pot substituir funcions tradicionals #2", () => {
  const nums = [2, 5, 10];

  // El siguiente código ya funciona correctamente.
  // Refactorízalo usando una función flecha.
  // Pista: una función flecha con una sola expresión
  // puede omitir las llaves y el return.

  const squares = nums.map((numero) => numero * numero);

  expect(squares.shift()).toBe(4);
  expect(squares.shift()).toBe(25);
  expect(squares.shift()).toBe(100);
});

test("02_arrow-3: lliga `this` a l'àmbit d'avaluació, no a l'àmbit d'execució", () => {
  // Modifica el objeto person.
  // Una de las funciones debe convertirse en  una función flecha para que this mantenga correctamente el contexto.

  const person = {
    name: "Aaron",
    greetFriends: function (friends) {
      return friends.map(friend => { /*detecte la funcion que contiene this, y le quite el function indicando el parametro con funcion flecha*/
        return this.name + " saluda a " + friend;
      });
    },
  };

  const friendsArray = ["Naomi", "Jojo", "Ryan", "Owen"];
  expect(() => person.greetFriends(friendsArray)).not.toThrow();
});

test("02_arrow-4: pot fer que les cadenes de filtres d'arrays siguin més manejables", () => {
  const data = [
    { type: "Widget", name: "Sprocket", price: 10.0, qty: 3 },
    { type: "Widget", name: "Bracket", price: 1.0, qty: 5 },
    { type: "Widget", name: "Brace", price: 2.5, qty: 1 },
    { type: "Widget", name: "Sprocket", price: 4.0, qty: 2 },
    { type: "Food", name: "Gouda", price: 8.75, qty: 4 },
    { type: "Food", name: "Bacon", price: 3.5, qty: 3 },
    { type: "CD", name: "Queen Best Hits", price: 5.5, qty: 5 },
    { type: "CD", name: "Brittney Best Hits", price: 6.25, qty: 3 },
    { type: "CD", name: "JT Best Hits", price: 2.25, qty: 6 },
  ];

  // El siguiente código funciona.
  // Refactoriza todas las funciones usando
  // funciones flecha para que sea más
  // conciso y legible.

  const shoppingList = data
    .filter(d => {
      return d.type != "Widget";
    }) // Elimina els Widgets
    .filter(d => {
      return d.price < 5;
    }) // Troba només els elements restants amb preu < 5
    .sort((a, b) => {
      return a.qty - b.qty;
    }) // Ordena per quantitat, descendent
    .map(d => {
      return d.name;
    }); // Extreu només el nom de cada element

  expect(shoppingList.shift()).toBe("Bacon");
  expect(shoppingList.shift()).toBe("JT Best Hits");
});
