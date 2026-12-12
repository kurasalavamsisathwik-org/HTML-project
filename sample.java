class Animal{
 void sound(){
    System.out.println("ANIMAL MAKE A SOUND");
 }
 }
 class Dog extends Animal{
    void language(){
        System.out.println("dog barks");
    }
 }
 class Main {
     public static void main(String a[]){
        Dog d = new Dog();
        d.language();
        d.sound();
    }
}