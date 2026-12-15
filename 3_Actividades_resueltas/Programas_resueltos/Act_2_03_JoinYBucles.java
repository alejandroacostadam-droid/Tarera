import java.util.concurrent.atomic.AtomicInteger;
/** Actividad 2.3: ¿qué pasa sin join? ¿y si join está en el mismo bucle que start? */
public class Act_2_03_JoinYBucles {
    static final AtomicInteger terminados = new AtomicInteger();

    static Thread nuevo() {
        return new Thread(() -> {
            try { Thread.sleep(200); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
            terminados.incrementAndGet();
        });
    }
    public static void main(String[] args) throws InterruptedException {
        // Caso 1: sin join. main lee el resultado antes de que los hilos acaben.
        Thread[] hs = { nuevo(), nuevo(), nuevo() };
        for (Thread h : hs) h.start();
        System.out.println("1) Sin join: hilos terminados al leer = " + terminados.get() + " (esperado 3)");
        for (Thread h : hs) h.join();                 // solo para no mezclar con el caso siguiente

        // Caso 2: join dentro del mismo bucle que start. Cada hilo se espera antes de lanzar el siguiente.
        terminados.set(0);
        long t0 = System.nanoTime();
        for (int i = 0; i < 3; i++) { Thread h = nuevo(); h.start(); h.join(); }
        System.out.printf("2) join en el mismo bucle: %d ms (cada hilo espera al anterior, así que no hay concurrencia)%n",
                (System.nanoTime() - t0) / 1_000_000);

        // Caso 3: start en un bucle y join en otro. Los tres hilos trabajan a la vez.
        terminados.set(0);
        t0 = System.nanoTime();
        Thread[] hs3 = { nuevo(), nuevo(), nuevo() };
        for (Thread h : hs3) h.start();
        for (Thread h : hs3) h.join();
        System.out.printf("3) start en un bucle y join en otro: %d ms, terminados = %d%n",
                (System.nanoTime() - t0) / 1_000_000, terminados.get());
    }
}
