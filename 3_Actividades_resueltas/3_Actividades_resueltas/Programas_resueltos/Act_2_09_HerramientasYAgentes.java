import java.util.concurrent.ThreadLocalRandom;
import java.util.concurrent.atomic.AtomicIntegerArray;
/**
 * Actividad 2.9: tres herramientas y cuatro agentes. Las herramientas se piden siempre en el mismo orden
 * (taladro, destornillador, alicates). Cada agente hace 10 actividades para que el programa termine.
 */
public class Act_2_09_HerramientasYAgentes {
    static final Object TALADRO = new Object(), DESTORNILLADOR = new Object(), ALICATES = new Object();
    static final Object[] ORDEN = { TALADRO, DESTORNILLADOR, ALICATES };
    static final String[] NOMBRES = { "taladro", "destornillador", "alicates" };
    static final AtomicIntegerArray enUso = new AtomicIntegerArray(3);      // comprobación: nunca >1 usuario por herramienta
    static volatile boolean violacion = false;

    static void usar(int[] herramientas, int idx, String agente) {
        if (idx == herramientas.length) {
            for (int h : herramientas) if (enUso.incrementAndGet(h) != 1) violacion = true;
            try { Thread.sleep(5 + ThreadLocalRandom.current().nextInt(16)); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
            for (int h : herramientas) enUso.decrementAndGet(h);
            return;
        }
        synchronized (ORDEN[herramientas[idx]]) { usar(herramientas, idx + 1, agente); }
    }
    static Thread agente(String nombre, int... herramientasOrdenadas) {   // los índices ya vienen ordenados de menor a mayor
        return new Thread(() -> {
            for (int i = 0; i < 10; i++) usar(herramientasOrdenadas, 0, nombre);
            StringBuilder sb = new StringBuilder();
            for (int h : herramientasOrdenadas) sb.append(NOMBRES[h]).append(' ');
            System.out.printf("%s terminó 10 actividades con: %s%n", nombre, sb.toString().trim());
        }, nombre);
    }
    public static void main(String[] args) throws InterruptedException {
        Thread[] agentes = {
            agente("A1-a", 0, 1),        // taladro + destornillador
            agente("A1-b", 0, 1),
            agente("A2", 1, 2),          // destornillador + alicates
            agente("A3", 0, 1, 2)        // las tres
        };
        for (Thread t : agentes) t.start();
        for (Thread t : agentes) t.join();
        System.out.println(violacion ? "ERROR: una herramienta fue usada por dos agentes a la vez" : "Correcto: ninguna herramienta se usó a la vez por dos agentes y no hubo interbloqueo.");
    }
}
