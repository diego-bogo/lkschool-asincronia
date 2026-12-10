/*
EJERCICIO 1

Pasa el siguiente código a async/await con un solo try/catch.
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

describe("Ejercicio 1: Usando async/await", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(console, "log");
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("cargarDatos debería ser una función async", () => {
    expect(cargarDatos.toString()).toMatch(/^async\b/);
    expect(cargarDatos.toString()).toMatch(/\bawait\b/);
  });

  it("cargarDatos debería tener un solo try/catch", () => {
    expect(cargarDatos.toString().match(/\btry\s*\{/g) ?? []).toHaveLength(1);
  });

  it("cargarDatos no debería anidar callbacks", () => {
    expect(cargarDatos.toString()).not.toMatch(/getOrders\([^)]*,\s*\(/);
    expect(cargarDatos.toString()).not.toMatch(/getPrefs\([^)]*,\s*\(/);
  });

  it("debería pintar 'Ana pedidos modoOscuro' a los 3 segundos, como el original", async () => {
    cargarDatos();
    await vi.advanceTimersByTimeAsync(2999);
    expect(console.log).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);
    expect(console.log).toHaveBeenCalledWith("Ana", "pedidos", "modoOscuro");
  });
});
