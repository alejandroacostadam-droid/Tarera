import java.util.concurrent.ThreadLocalRandom;
/** Actividad 2.4: diez hilos intentan adivinar el número que genera el hilo principal. */
public class Act_2_04_AdivinaNumero {
    static class NumeroOculto {
        private final int oculto;
        private boolean terminado = false;
        NumeroOculto(int oculto) { this.oculto = oculto; }
        /** -1: el juego ya terminó; 1: acierto; 0: fallo. */
        synchronized int propuestaNumero(int num) {
            if (terminado) return -1;
            if (num == oculto) { terminado = true; return 1; }
            return 0;
        }
    }
    public static void main(String[] args) throws InterruptedException {
        int oculto = ThreadLocalRandom.current().nextInt(0, 101);      // hilo principal: número entre 0 y 100
        NumeroOculto juego = new NumeroOculto(oculto);
        System.out.println("(El número oculto es " + oculto + ")");
        Thread[] hilos = new Thread[10];
        for (int i = 0; i < hilos.length; i++) {
            final int id = i;
            hilos[i] = new Thread(() -> {
                int intentos = 0;
                while (true) {
                    int n = ThreadLocalRandom.current().nextInt(0, 101);
                    intentos++;
                    int r = juego.propuestaNumero(n);
                    if (r == 1) { System.out.printf("Hilo %d ACIERTA con %d tras %d intentos%n", id, n, intentos); return; }
                    if (r == -1) { System.out.printf("Hilo %d termina: otro hilo ya acertó (%d intentos)%n", id, intentos); return; }
                }
            });
            hilos[i].start();
        }
        for (Thread h : hilos) h.join();
        System.out.println("Fin del juego.");
    }
}
