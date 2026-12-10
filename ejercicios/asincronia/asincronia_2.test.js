/*
EJERCICIO 2

¿Cuánto tarda? ¿Podría ser más rápido?
Hazlo de la forma más rápida que se te ocurra aplicando lo que hemos visto.
*/

function getUser(id, onSuccess, onError) {
  return new Promise((resolve) =>
    setTimeout(() => {
      onSuccess?.("Ana");
      resolve("Ana");
    }, 1000)
  );
}
function getOrders(user, onSuccess, onError) {
  return new Promise((resolve) =>
    setTimeout(() => {
      const data = user === "Ana" ? "pedidos" : undefined;
      onSuccess?.(data);
      resolve(data);
    }, 1000)
  );
}
function getPrefs(user, onSuccess, onError) {
  return new Promise((resolve) =>
    setTimeout(() => {
      const data = user === "Ana" ? "modoOscuro" : undefined;
      onSuccess?.(data);
      resolve(data);
    }, 1000)
  );
}
const failureCallback = (error) => {
  console.error(error);
};

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
function cargarDatos() {
  getUser(1, (user) => {
    getOrders(user, (orders) => {
      getPrefs(user, (prefs) => {
        console.log(user, orders, prefs);
      }, failureCallback);
    }, failureCallback);
  }, failureCallback);
}
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe("Ejercicio 2: La versión más rápida", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(console, "log");
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("debería tardar menos que el original (3 segundos)", async () => {
    cargarDatos();
    await vi.advanceTimersByTimeAsync(2999);
    expect(console.log).toHaveBeenCalledWith("Ana", "pedidos", "modoOscuro");
  });

  it("debería pintar 'Ana pedidos modoOscuro' en el mínimo tiempo posible", async () => {
    cargarDatos();
    await vi.advanceTimersByTimeAsync(1999);
    expect(console.log).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    expect(console.log).toHaveBeenCalledWith("Ana", "pedidos", "modoOscuro");
  });
});
