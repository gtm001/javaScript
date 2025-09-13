import java.util.Scanner;

public class abc {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        
        System.out.println("Enter your birth month (1-12): ");
        int month = scanner.nextInt();
        
        System.out.println("Enter your birth day: ");
        int day = scanner.nextInt();
        
        String zodiacSign = determineZodiacSign(month, day);
        
        System.out.println("Your zodiac sign is: " + zodiacSign);
        
        scanner.close();
    }
    
    public static String determineZodiacSign(int month, int day) {
        switch (month) {
            case 1: // January
                if (day >= 22) return "Aquarius";
                else return "Capricorn";
            case 2: // February
                if (day >= 20) return "Pisces";
                else return "Aquarius";
            case 3: // March
                if (day >= 21) return "Aries";
                else return "Pisces";
            case 4: // April
                if (day >= 20) return "Taurus";
                else return "Aries";
            case 5: // May
                if (day >= 21) return "Gemini";
                else return "Taurus";
            case 6: // June
                if (day >= 21) return "Cancer";
                else return "Gemini";
            case 7: // July
                if (day >= 23) return "Leo";
                else return "Cancer";
            case 8: // August
                if (day >= 23) return "Virgo";
                else return "Leo";
            case 9: // September
                if (day >= 23) return "Libra";
                else return "Virgo";
            case 10: // October
                if (day >= 23) return "Scorpio";
                else return "Libra";
            case 11: // November
                if (day >= 22) return "Sagittarius";
                else return "Scorpio";
            case 12: // December
                if (day >= 22) return "Capricorn";
                else return "Sagittarius";
            default:
                return "Invalid month";
        }
    }
}
