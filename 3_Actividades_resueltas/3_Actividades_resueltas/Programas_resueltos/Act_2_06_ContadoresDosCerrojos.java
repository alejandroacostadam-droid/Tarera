/** Actividad 2.6: dos contadores con cerrojos independientes frente a un único cerrojo. Uso: java Act_2_06_ContadoresDosCerrojos [total]. */
public class Act_2_06_ContadoresDosCerrojos {
    static class Contadores {                               // clase del libro (apartado 2.4.2)
        private long cont1 = 0, cont2 = 0;
        private final Object lock1 = new Object(), lock2 = new Object();
        void incrementar1() { synchronized (lock1) { cont1++; } }
        long getContador1() { synchronized (lock1) { return cont1; } }
        void incrementar2() { synchronized (lock2) { cont2++; } }
        long getContador2() { synchronized (lock2) { return cont2; } }
    }
    static class ContadoresUnCerrojo {                      // comparación: ambos métodos usan this
        private long cont1 = 0, cont2 = 0;
        synchronized void incrementar1() { cont1++; }
        synchronized long getContador1() { return cont1; }
        synchronized void incrementar2() { cont2++; }
        synchronized long getContador2() { return cont2; }
    }
    static final int HILOS = 10;

    static long ejecutar(Runnable[] tareas) throws InterruptedException {
        Thread[] hs = new Thread[tareas.length];
        long t0 = System.nanoTime();
        for (int i = 0; i < hs.length; i++) { hs[i] = new Thread(tareas[i]); hs[i].start(); }
        for (Thread h : hs) h.join();
        return (System.nanoTime() - t0) / 1_000_000;
    }
    public static void main(String[] args) throws InterruptedException {
        long total = args.length > 0 ? Long.parseLong(args[0]) : 10_000_000L;   // el libro propone 100.000.000
        long parte = total / HILOS;

        Contadores c = new Contadores();
        Runnable[] t1 = new Runnable[HILOS];
        for (int i = 0; i < HILOS; i++) t1[i] = () -> {
            for (long k = 0; k < parte; k++) c.incrementar1();       // primero todas las del contador 1...
            for (long k = 0; k < parte; k++) c.incrementar2();       // ...y después las del 2
        };
        long ms1 = ejecutar(t1);
        System.out.printf("Dos cerrojos: cont1=%d cont2=%d (esperado %d cada uno) en %d ms%n", c.getContador1(), c.getContador2(), total, ms1);

        ContadoresUnCerrojo u = new ContadoresUnCerrojo();
        Runnable[] t2 = new Runnable[HILOS];
        for (int i = 0; i < HILOS; i++) t2[i] = () -> {
            for (long k = 0; k < parte; k++) u.incrementar1();
            for (long k = 0; k < parte; k++) u.incrementar2();
        };
        long ms2 = ejecutar(t2);
        System.out.printf("Un cerrojo:   cont1=%d cont2=%d (esperado %d cada uno) en %d ms%n", u.getContador1(), u.getContador2(), total, ms2);
        System.out.println("Con dos cerrojos pueden estar incrementando como mucho dos hilos a la vez, uno en cada contador. Con un solo cerrojo, solo uno.");
        System.out.println("La diferencia de tiempo solo se nota con varios núcleos; este equipo tiene " + Runtime.getRuntime().availableProcessors() + ".");
    }
}
