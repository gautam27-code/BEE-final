import java.util.*;

public class delete {
    public static void main(String[] args) {
        int n = 36; // You can change this to any number
        printDivisors(n);
    }

    static void printDivisors(int n) {
        for (int i = 1; i <= Math.sqrt(n); i++) {
            if (n % i == 0) {
                System.out.print(i + " "); // print the divisor
                if (n / i != i) {
                    System.out.print((n / i) + " "); // print the pair divisor if not same
                }
            }
        }
    }
}
