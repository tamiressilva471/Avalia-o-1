import java.util.Scanner;

public class ConversorTemperatura {

    public static void main(String[] args) {
        // Cria um objeto Scanner para receber a entrada do usuário
        Scanner scanner = new Scanner(System.in);

        // --- 1. Entrada de Dados ---
        System.out.println("--- Conversor de Temperaturas ---");
        System.out.print("Digite a temperatura em graus Celsius (°C): ");

        // Validação básica para garantir que o usuário digitou um número
        double celsius;
        while (!scanner.hasNextDouble()) {
            System.out.println("Entrada inválida. Por favor, digite um número.");
            scanner.next(); // Limpa a entrada inválida
            System.out.print("Digite a temperatura em graus Celsius (°C): ");
        }
        celsius = scanner.nextDouble();

        scanner.close(); // Fecha o Scanner

        // --- 2. Cálculos de Conversão ---

        // Fórmula para Fahrenheit: F = (C * 9/5) + 32
        // Usamos 9.0/5.0 para garantir que a divisão seja tratada como double (ponto flutuante)
        double fahrenheit = (celsius * 9.0/5.0) + 32;

        // Fórmula para Kelvin: K = C + 273.15
        double kelvin = celsius + 273.15;

        // --- 3. Exibição dos Resultados ---
        System.out.println("\n--- Resultados da Conversão ---");
        // Utilizamos printf para formatar a saída com duas casas decimais, garantindo clareza.
        System.out.printf("Temperatura em Celsius:    %.2f °C\n", celsius);
        System.out.printf("Temperatura em Fahrenheit: %.2f °F\n", fahrenheit);
        System.out.printf("Temperatura em Kelvin:     %.2f K\n", kelvin);
        System.out.println("-----------------------------");
    }
}