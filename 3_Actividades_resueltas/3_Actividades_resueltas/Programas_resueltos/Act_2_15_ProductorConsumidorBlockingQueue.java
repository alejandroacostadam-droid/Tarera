import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.atomic.AtomicInteger;
/** Actividad 2.15: varios productores y consumidores con una BlockingQueue; los consumidores terminan con un valor "centinela". */
public class Act_2_15_ProductorConsumidorBlockingQueue {
    static final int FIN = -1;                      // centinela: ningún productor genera valores negativos
    public static void main(String[] args) throws InterruptedException {
        BlockingQueue<Integer> cola = new ArrayBlockingQueue<>(5);
        AtomicInteger sumaProducida = new AtomicInteger(), sumaConsumida = new AtomicInteger(), numConsumidos = new AtomicInteger();
        Thread[] prod = new Thread[3], cons = new Thread[2];
        for (int p = 0; p < prod.length; p++) {
            prod[p] = new Thread(() -> {
                try { for (int i = 1; i <= 20; i++) { cola.put(i); sumaProducida.addAndGet(i); } }
                catch (InterruptedException e) { }
            }, "P" + p);
            prod[p].start();
        }
        for (int c = 0; c < cons.length; c++) {
            cons[c] = new Thread(() -> {
                try {
                    int v;
                    while ((v = cola.take()) != FIN) { sumaConsumida.addAndGet(v); numConsumidos.incrementAndGet(); }
                } catch (InterruptedException e) { }
            }, "C" + c);
            cons[c].start();
        }
        for (Thread p : prod) p.join();
        for (int i = 0; i < cons.length; i++) cola.put(FIN);     // un centinela por consumidor
        for (Thread c : cons) c.join();
        System.out.printf("Producidos: 60 valores, suma %d. Consumidos: %d valores, suma %d.%n",
                sumaProducida.get(), numConsumidos.get(), sumaConsumida.get());
    }
}
