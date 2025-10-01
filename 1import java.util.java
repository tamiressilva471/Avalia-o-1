import java.util.Scanner;

public class SistemaEscolar {

    public static void main(String[] args) {
        // Cria um objeto Scanner para ler a entrada do usuário
        Scanner scanner = new Scanner(System.in);

        // Array para armazenar as 8 notas anuais
        double[] notas = new double[8];

        System.out.println("Sistema de Cálculo de Médias Escolares");
        System.out.println("-------------------------------------");

        // Loop para receber as 8 notas do aluno
        for (int i = 0; i < 8; i++) {
            System.out.printf("Digite a %dª nota anual (0.0 a 10.0): ", (i + 1));
            // Validação simples para garantir que a entrada é um número double e está no intervalo
            while (!scanner.hasNextDouble()) {
                System.out.println("Entrada inválida. Por favor, digite um número.");
                scanner.next(); // Limpa a entrada inválida
                System.out.printf("Digite a %dª nota anual (0.0 a 10.0): ", (i + 1));
            }
            notas[i] = scanner.nextDouble();
            // Validação de intervalo (simples, pode ser mais robusta)
            if (notas[i] < 0.0 || notas[i] > 10.0) {
                 System.out.println("Nota fora do intervalo válido (0.0 a 10.0). Digite novamente.");
                 i--; // Decrementa 'i' para repetir a leitura desta nota
            }
        }

        scanner.close(); // Fecha o Scanner

        // Chamada do método para calcular e exibir os resultados
        calcularEExibirMedias(notas);
    }

    /**
     * Calcula as médias bimestrais, semestrais e a média final e exibe os resultados.
     * @param notas Um array de 8 notas anuais.
     */
    public static void calcularEExibirMedias(double[] notas) {
        // As notas são distribuídas da seguinte forma no array 'notas':
        // notas[0] e notas[1] = Notas do 1º Bimestre
        // notas[2] e notas[3] = Notas do 2º Bimestre
        // notas[4] e notas[5] = Notas do 3º Bimestre
        // notas[6] e notas[7] = Notas do 4º Bimestre

        // 1. Médias Bimestrais
        double mediaBim1 = (notas[0] + notas[1]) / 2.0;
        double mediaBim2 = (notas[2] + notas[3]) / 2.0;
        double mediaBim3 = (notas[4] + notas[5]) / 2.0;
        double mediaBim4 = (notas[6] + notas[7]) / 2.0;

        // 2. Médias Semestrais
        // Média do 1º Semestre: Média das médias do 1º e 2º Bimestres
        double mediaSem1 = (mediaBim1 + mediaBim2) / 2.0;

        // Média do 2º Semestre: Média das médias do 3º e 4º Bimestres
        double mediaSem2 = (mediaBim3 + mediaBim4) / 2.0;

        // 3. Média Final
        // Média Final: Média das médias do 1º e 2º Semestres
        double mediaFinal = (mediaSem1 + mediaSem2) / 2.0;

        // --- Apresentação dos Resultados ---
        System.out.println("\n--- Resultados de Médias ---");
        System.out.printf("1º Bimestre: %.1f\n", mediaBim1);
        System.out.printf("2º Bimestre: %.1f\n", mediaBim2);
        System.out.printf("1º Semestre: %.1f\n", mediaSem1);
        System.out.println("---------------------------");

        System.out.printf("3º Bimestre: %.1f\n", mediaBim3);
        System.out.printf("4º Bimestre: %.1f\n", mediaBim4);
        System.out.printf("2º Semestre: %.1f\n", mediaSem2);
        System.out.println("---------------------------");

        System.out.printf("Média Final: %.1f\n", mediaFinal);
        System.out.println("---------------------------");
    }
}