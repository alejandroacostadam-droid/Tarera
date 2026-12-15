/** Actividad 2.1: información del hilo actual (main), sin crear ningún hilo. */
public class Act_2_01_InfoHiloActual {
    public static void main(String[] args) {
        Thread t = Thread.currentThread();
        System.out.println("Hilo actual ....... " + t);
        System.out.println("Nombre ............ " + t.getName());
        System.out.println("Identificador ..... " + t.threadId());   // getId() está obsoleto desde Java 19
        System.out.println("Prioridad ......... " + t.getPriority());
        System.out.println("Estado ............ " + t.getState());
        System.out.println("¿Está vivo? ....... " + t.isAlive());
        System.out.println("¿Es daemon? ....... " + t.isDaemon());
        System.out.println("¿Interrumpido? .... " + t.isInterrupted());
        System.out.println("Grupo ............. " + t.getThreadGroup().getName());
    }
}
