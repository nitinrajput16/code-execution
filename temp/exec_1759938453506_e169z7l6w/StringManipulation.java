public class StringManipulation {
    public static void main(String[] args) {
        long start = System.currentTimeMillis();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 50000; i++) {
            sb.append("String" + i);
            sb.reverse();
            sb.reverse();
        }
        double time = (System.currentTimeMillis() - start) / 1000.0;
        System.out.println("String operations: " + sb.length() + " chars");
        System.out.println("Time: " + time + "s");
    }
}