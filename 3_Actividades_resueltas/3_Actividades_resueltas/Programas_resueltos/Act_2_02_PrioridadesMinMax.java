/** Actividad 2.2: prioridades mínima, normal y máxima, y herencia de la prioridad. */
public class Act_2_02_PrioridadesMinMax {
    public static void main(String[] args) throws InterruptedException {
        System.out.println("MIN_PRIORITY  = " + Thread.MIN_PRIORITY);
        System.out.println("NORM_PRIORITY = " + Thread.NORM_PRIORITY);
        System.out.println("MAX_PRIORITY  = " + Thread.MAX_PRIORITY);
        Thread t = new Thread(() -> { });
        System.out.println("Prioridad de un hilo nuevo creado desde main: " + t.getPriority());
        try {
            t.setPriority(Thread.MAX_PRIORITY + 1);
        } catch (IllegalArgumentException e) {
            System.out.println("setPriority(11) lanza IllegalArgumentException");
        }
        Thread padre = new Thread(() -> {
            Thread hijo = new Thread(() -> { });
            System.out.println("Un hilo creado por otro de prioridad 8 hereda la prioridad " + hijo.getPriority());
        });
        padre.setPriority(8);
        padre.start();
        padre.join();
    }
}
