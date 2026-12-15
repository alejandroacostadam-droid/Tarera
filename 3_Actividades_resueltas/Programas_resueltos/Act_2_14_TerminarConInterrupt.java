/** Actividad 2.14: terminar hilos que se ejecutan sin fin, tanto si están bloqueados en wait() como si trabajan sin bloquearse. */
public class Act_2_14_TerminarConInterrupt {
    static class Contador {
        private int cuenta = 0;
        synchronized void incrementa() { cuenta++; notifyAll(); }
        synchronized void decrementa() throws InterruptedException { while (cuenta < 1) wait(); cuenta--; }
        synchronized int get() { return cuenta; }
    }
    public static void main(String[] args) throws InterruptedException {
        Contador c = new Contador();
        Thread decr = new Thread(() -> {                 // se bloquea en wait(): termina por InterruptedException
            try { while (true) c.decrementa(); }
            catch (InterruptedException ex) { System.out.println("[DECR] interrumpido mientras esperaba en wait()"); }
        }, "DECR");
        Thread incr = new Thread(() -> {                 // no usa métodos bloqueantes: debe comprobar isInterrupted()
            long vueltas = 0;
            while (!Thread.currentThread().isInterrupted()) { if (vueltas % 1000 == 0) c.incrementa(); vueltas++; }
            System.out.println("[INCR] detectó isInterrupted() == true y termina");
        }, "INCR");
        Thread dormilon = new Thread(() -> {             // sleep lanza InterruptedException
            try { while (true) Thread.sleep(100); }
            catch (InterruptedException ex) { System.out.println("[DORMILON] interrumpido durante sleep()"); }
        }, "DORMILON");
        Thread[] hs = { decr, incr, dormilon };
        for (Thread h : hs) h.start();
        Thread.sleep(1000);
        System.out.println("main interrumpe a todos los hilos tras 1 s");
        for (Thread h : hs) h.interrupt();
        for (Thread h : hs) h.join();
        System.out.println("Todos terminaron. Valor final del contador: " + c.get());
    }
}
