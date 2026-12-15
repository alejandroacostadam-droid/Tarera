/**
 * Actividad 2.13: productor-consumidor con varios hilos y notifyAll. Se provocan los dos casos:
 * esperan los productores (hay más/más rápidos productores que consumidores) o esperan los consumidores (al revés).
 */
public class Act_2_13_ProductorConsumidorEscenarios {
    static class Contenedor<T> {
        private T dato;
        private int esperasProductores = 0, esperasConsumidores = 0, consumidos = 0;
        synchronized void put(T v) throws InterruptedException {
            while (dato != null) { esperasProductores++; wait(); }
            dato = v; notifyAll();
        }
        synchronized T get() throws InterruptedException {
            while (dato == null) { esperasConsumidores++; wait(); }
            T r = dato; dato = null; consumidos++; notifyAll();
            return r;
        }
        synchronized String resumen() {
            return String.format("consumidos=%d, esperas de productores=%d, esperas de consumidores=%d", consumidos, esperasProductores, esperasConsumidores);
        }
    }
    static void escenario(String titulo, int nProd, int nCons, int msProd, int msCons) throws InterruptedException {
        Contenedor<Integer> c = new Contenedor<>();
        Thread[] hs = new Thread[nProd + nCons];
        for (int i = 0; i < hs.length; i++) {
            final boolean prod = i < nProd;
            hs[i] = new Thread(() -> {
                try {
                    for (int k = 0; !Thread.currentThread().isInterrupted(); k++) {
                        Thread.sleep(prod ? msProd : msCons);
                        if (prod) c.put(k); else c.get();
                    }
                } catch (InterruptedException e) { }
            });
            hs[i].start();
        }
        Thread.sleep(1000);
        for (Thread h : hs) h.interrupt();
        for (Thread h : hs) h.join();
        System.out.printf("%s%n   %d productores (%d ms) y %d consumidores (%d ms): %s%n", titulo, nProd, msProd, nCons, msCons, c.resumen());
    }
    public static void main(String[] args) throws InterruptedException {
        // Para que esperen los PRODUCTORES: producir más deprisa de lo que se consume (más productores, o consumidores más lentos).
        escenario("Esperan los productores:", 4, 1, 5, 20);
        // Para que esperen los CONSUMIDORES: consumir más deprisa de lo que se produce (más consumidores, o productores más lentos).
        escenario("Esperan los consumidores:", 1, 4, 20, 5);
        escenario("Equilibrado:", 2, 2, 10, 10);
    }
}
