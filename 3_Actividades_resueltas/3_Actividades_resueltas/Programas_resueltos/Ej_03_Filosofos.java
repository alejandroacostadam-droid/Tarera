import java.util.concurrent.ThreadLocalRandom;
/**
 * Ejercicio 3: cinco filósofos. El filósofo i usa los palillos i (izquierda) e (i+1)%5 (derecha).
 * Para evitar el interbloqueo, todos cogen primero el de número menor y después el de número mayor
 * (el filósofo 4 coge antes el 0 que el 4): se rompe el ciclo de espera.
 */
public class Ej_03_Filosofos {
    static final Object[] PALILLO = new Object[5];
    static final int[] comidas = new int[5];

    public static void main(String[] args) throws InterruptedException {
        int seg = args.length > 0 ? Integer.parseInt(args[0]) : 2;
        for (int i = 0; i < 5; i++) PALILLO[i] = new Object();
        Thread[] hs = new Thread[5];
        for (int i = 0; i < 5; i++) {
            final int f = i, izq = i, der = (i + 1) % 5;
            final int primero = Math.min(izq, der), segundo = Math.max(izq, der);
            hs[i] = new Thread(() -> {
                ThreadLocalRandom r = ThreadLocalRandom.current();
                try {
                    while (!Thread.currentThread().isInterrupted()) {
                        System.out.printf("Filósofo %d piensa%n", f);
                        Thread.sleep(5 + r.nextInt(30));
                        synchronized (PALILLO[primero]) {
                            synchronized (PALILLO[segundo]) {
                                comidas[f]++;
                                System.out.printf("Filósofo %d come con los palillos %d y %d%n", f, izq, der);
                                Thread.sleep(5 + r.nextInt(30));
                            }
                        }
                    }
                } catch (InterruptedException e) { }
            });
            hs[i].start();
        }
        Thread.sleep(1000L * seg);
        for (Thread h : hs) h.interrupt();
        for (Thread h : hs) h.join();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 5; i++) sb.append("F").append(i).append("=").append(comidas[i]).append(' ');
        System.out.println("Comidas por filósofo en " + seg + " s: " + sb);
    }
}
